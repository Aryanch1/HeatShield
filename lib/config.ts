import Constants from 'expo-constants';
/**
 * HeatShield runtime config. The Python backend (api/coach.py, Vercel
 * serverless) serves POST /api/coach and calls Gemini server side.
 * When the endpoint does not answer with live output, the app falls
 * back to its on-device demo coach and labels the result DEMO. The
 * Gemini key lives server-side only, never in app code.
 */
export const API_BASE = (process.env.EXPO_PUBLIC_API_URL ?? '').trim().replace(/\/$/, '');
export const API_BASE_DEFAULT = '';
export const backendUrl: string = API_BASE;
export const firebaseConfigured = false;
export const aiMode: 'live' | 'demo' = 'demo';
export const appName: string = Constants.expoConfig?.name ?? 'HeatShield';
export const appVersion: string = Constants.expoConfig?.version ?? '1.0.0';
