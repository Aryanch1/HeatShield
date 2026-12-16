import Constants from 'expo-constants';

export type ItemCategory = 'Morning' | 'Midday' | 'Afternoon' | 'Evening';
export interface Item {
  id: string; name: string; category: ItemCategory; owner: string; distance: string;
  available: boolean; note: string; loanDays: string; isDemo: boolean;
}
export const CATEGORIES: ItemCategory[] = ['Morning', 'Midday', 'Afternoon', 'Evening'];
export type HistoryKind = 'item' | 'loan' | 'message';
export interface HistoryEntry {
  id: string; at: number; title: string; kind: HistoryKind;
  refId: string | null; detail: string | null; items: string[] | null;
}
export type MessageKind = 'plan' | 'shade' | 'crew';
export interface MessageResult { message: string; tips: string[]; source: 'live' | 'demo'; }

export const DISCLAIMER = 'HeatShield gives general heat safety guidance only and is not medical advice. Heat illness can become an emergency fast: if someone is confused, faint, vomiting, or stops sweating in the heat, move them to shade, cool them, and call emergency services. Always follow your workplace heat rules and your doctor or pharmacist for personal advice.';
export const DEMO_NOTE = 'The hourly windows below are a demo day, labelled DEMO, so you can see how HeatShield plans breaks and water. Enter your real temperature and humidity above for a plan shaped to your day.';
export const MESSAGE_KINDS: { id: MessageKind; label: string }[] = [
  { id: 'plan', label: 'My heat plan' },
  { id: 'shade', label: 'Shade and breaks' },
  { id: 'crew', label: 'Message my crew' },
];
export function timeLabel(at: number): string {
  const d = new Date(at); const h24 = d.getHours(); const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const m = String(d.getMinutes()).padStart(2, '0');
  return h + ':' + m + ' ' + (h24 >= 12 ? 'PM' : 'AM');
}
export function dateLabel(at: number): string {
  return new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
export const appVersionLabel: string = Constants.expoConfig?.version ?? '1.0.0';
