"""HeatShield coach endpoint (Vercel serverless, Python).

POST /api/coach {kind, tempF, humidity, activity, note, name}
Calls Gemini server side when GEMINI_API_KEY is set; otherwise returns
the same honest rule based demo plan the app builds on device, labelled
demo. The key never leaves the server.
"""
import json
import os
import urllib.request
from http.server import BaseHTTPRequestHandler

MODEL = "gemini-3.5-flash-lite"
ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions"


def heat_index_f(temp_f, humidity):
    t, r = float(temp_f), max(0.0, min(100.0, float(humidity)))
    hi = (-42.379 + 2.04901523 * t + 10.14333127 * r - 0.22475541 * t * r
          - 0.00683783 * t * t - 0.05481717 * r * r + 0.00122874 * t * t * r
          + 0.00085282 * t * r * r - 0.00000199 * t * t * r * r)
    return round(max(t, hi))


def plan_for(temp_f, humidity, activity):
    feels = heat_index_f(temp_f, humidity)
    load = {"Heavy": 6, "Moderate": 3}.get(activity, 0)
    score = feels + load
    if score >= 105:
        return feels, "Extreme", 20, 4
    if score >= 95:
        return feels, "High", 15, 3
    if score >= 85:
        return feels, "Moderate", 10, 2
    return feels, "Low", 5, 1


def demo_result(body):
    kind = body.get("kind", "plan")
    feels, risk, breaks, cups = plan_for(body.get("tempF", 92), body.get("humidity", 55), body.get("activity", "Moderate"))
    note = str(body.get("note", "")).strip()
    name = str(body.get("name", "")).strip()
    if kind == "crew":
        message = (f"Team, today feels like {feels} F, so we are on the {risk.lower()} heat risk plan. "
                   f"Shade break {breaks} minutes every hour, about {cups} cups of water per hour, and we check on each other. "
                   "If you feel dizzy, sick or confused, stop and tell me straight away, no exceptions.")
        if name:
            message += "\n\n" + name
    elif kind == "shade":
        message = (f"Shade and break plan for a feels like {feels} F day ({risk.lower()} risk): "
                   f"{breaks} minutes in real shade every hour, about {cups} cups of water per hour, "
                   "and the heaviest work moved to the coolest hours.")
    else:
        message = (f"Feels like {feels} F, {risk.lower()} heat risk. Take {breaks} minutes of shade break every hour, "
                   f"drink about {cups} cups of water per hour, and watch for headache, dizziness or nausea.")
    if note:
        message += "\n\n" + note
    tips = ["Start hydrated, do not wait until you are thirsty.",
            "Real shade beats a hat alone, use both.",
            "Confusion, fainting or vomiting in the heat is an emergency."]
    return {"message": message, "tips": tips, "source": "demo"}


def live_result(body, key):
    feels, risk, breaks, cups = plan_for(body.get("tempF", 92), body.get("humidity", 55), body.get("activity", "Moderate"))
    prompt = (
        "You are a heat safety coach. Write a short plain words plan (under 160 words) for kind="
        + str(body.get("kind", "plan")) + f", feels like {feels} F, {risk} risk, shade break {breaks} minutes per hour, "
        f"about {cups} cups of water per hour, activity {body.get('activity', 'Moderate')}. "
        "General guidance only, not medical advice. Note: " + str(body.get("note", ""))[:300]
    )
    payload = json.dumps({"model": MODEL, "messages": [{"role": "user", "content": prompt}]}).encode()
    req = urllib.request.Request(ENDPOINT, data=payload, headers={
        "Content-Type": "application/json", "Authorization": "Bearer " + key})
    with urllib.request.urlopen(req, timeout=20) as res:
        data = json.loads(res.read().decode())
    text = data["choices"][0]["message"]["content"].strip()
    if not text:
        raise ValueError("empty model output")
    return {"message": text, "tips": demo_result(body)["tips"], "source": "live"}


class handler(BaseHTTPRequestHandler):
    def _send(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        self._send(405, {"error": "POST only"})

    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
            body = json.loads(self.rfile.read(length).decode() or "{}")
            if not isinstance(body, dict):
                raise ValueError("object expected")
        except Exception:
            self._send(400, {"error": "bad input"})
            return
        key = os.environ.get("GEMINI_API_KEY", "").strip()
        if key:
            try:
                self._send(200, live_result(body, key))
                return
            except Exception:
                pass
        self._send(200, demo_result(body))
