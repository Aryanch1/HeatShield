# HeatShield

Beat the heat, on schedule. HeatShield is a heat safety companion for outdoor workers, farmers, delivery riders and anyone who works or lives in the sun. Enter the temperature, humidity and how hard you are working, and HeatShield estimates the feels like heat, names the risk level, and plans your shade breaks and water for the day.

General guidance only, not medical advice. If someone is confused, faint, vomiting, or stops sweating in the heat, move them to shade, cool them, and call emergency services.

## Who it helps

Construction and farm crews, delivery and gig riders, street vendors, athletes, and families planning a hot day outside. Heat illness is preventable when breaks and water are scheduled before the peak, not after someone feels sick.

## Features

- Sun arc dashboard: feels like temperature, heat risk level, shade minutes per hour and water cups per hour, updated live from your temperature, humidity and activity inputs.
- Hourly heat timeline: a demo day from the cool 7 AM start window to the 1 PM and 3 PM peaks, each window with break guidance and warning signs. Demo windows are labelled DEMO.
- My break plan: check off each window as you take your shade break, log water cups for the shift, and save the plan to history.
- Heat coach: a plain words plan, shade and break guidance, or a ready to send message for your crew, powered by Gemini AI through a Python serverless backend with an honest on-device demo mode when no key is configured. Results are labelled LIVE AI or DEMO.
- Accounts: welcome gate with Continue with Google, create account, log in with forgot password, or continue without an account (guest, per visit). Signed in users stay signed in, can edit their profile picture and display name, and see their email and sign in method in Settings.
- History of windows viewed, breaks checked and coach drafts, saved for one tap reuse, with clear history in Settings. Checklists start fresh every visit.
- Premium design: sun arc instrument panel identity, Space Grotesk display type, flat slate bottom dock, spring press effects, a sun climbing refresh motif, and responsive layouts from small phones to desktop.

## Tech stack

- React Native + Expo (SDK 58) + TypeScript, one codebase for Android, iOS and web
- Python serverless backend on Vercel (`api/coach.py`) calling Google Gemini (`gemini-3.5-flash-lite`) with the key held server side only
- Firebase Authentication and Firestore wiring for accounts and per user data (project setup pending, app runs fully in guest and local mode until then)
- react-native-reanimated, gesture handler, expo-blur glass, expo-haptics, react-native-svg

## Run it

```bash
npm install
npx expo start        # then press w for web, a for Android, i for iOS
npx expo export --platform web   # production web build into dist/
```

Set `GEMINI_API_KEY` in the Vercel project environment to enable live AI coach answers. Without it, the coach uses the on-device demo planner and labels results DEMO.

## Design

See [DESIGN.md](DESIGN.md) for the tokens, screen inventory, flow and animation plan. Figma design file pending approval; DESIGN.md is the source of truth until then.

## License

MIT License. Copyright (c) 2026 Aryanmouli Cherupalli. See [LICENSE](LICENSE).
