import { Platform } from 'react-native';
import { API_BASE } from './config';
import { buildDemoMessage, type MessageInput } from './demoCoach';
import type { MessageResult } from './types';
/**
 * HeatShield coach client. The Python backend serves POST /api/coach
 * and returns a source of live or demo. When it does not answer, the
 * call falls back to the on-device demo coach and is labelled DEMO.
 */
function baseUrl(): string { if (API_BASE) return API_BASE; if (Platform.OS === 'web') return ''; return ''; }
export function backendConfigured(): boolean { return baseUrl().length > 0 || Platform.OS === 'web'; }
async function postJson(path: string, body: unknown, timeoutMs = 12000): Promise<unknown | null> {
  const controller = new AbortController(); const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(baseUrl() + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: controller.signal });
    if (!res.ok) return null; return (await res.json()) as unknown;
  } catch { return null; } finally { clearTimeout(timer); }
}
export async function fetchMessage(input: MessageInput): Promise<MessageResult> {
  const data = (await postJson('/api/coach', { kind: input.kind, tempF: input.tempF ?? 92, humidity: input.humidity ?? 55, activity: input.activity ?? 'Moderate', note: input.note ?? '', name: input.name ?? '' })) as Partial<MessageResult> | null;
  if (data && typeof data.message === 'string' && data.message.trim().length > 0) {
    return { message: data.message, tips: Array.isArray(data.tips) ? (data.tips as string[]) : [], source: data.source === 'live' ? 'live' : 'demo' };
  }
  return buildDemoMessage(input);
}
