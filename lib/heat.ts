/**
 * HeatShield heat engine: a plain, honest approximation of the heat
 * index (feels like temperature) plus break and water guidance in the
 * spirit of public workplace heat guidance. General guidance only,
 * never medical advice.
 */
export type Activity = 'Light' | 'Moderate' | 'Heavy';
export interface HeatPlan {
  feelsLikeF: number; risk: 'Low' | 'Moderate' | 'High' | 'Extreme';
  breakMinutes: number; waterCupsPerHour: number; headline: string; steps: string[];
}
export function heatIndexF(tempF: number, humidity: number): number {
  const t = tempF; const r = Math.min(100, Math.max(0, humidity));
  const hi = -42.379 + 2.04901523 * t + 10.14333127 * r - 0.22475541 * t * r
    - 0.00683783 * t * t - 0.05481717 * r * r + 0.00122874 * t * t * r
    + 0.00085282 * t * r * r - 0.00000199 * t * t * r * r;
  return Math.round(Math.max(t, hi));
}
export function buildHeatPlan(tempF: number, humidity: number, activity: Activity): HeatPlan {
  const feels = heatIndexF(tempF, humidity);
  const load = activity === 'Heavy' ? 6 : activity === 'Moderate' ? 3 : 0;
  const score = feels + load;
  if (score >= 105) return { feelsLikeF: feels, risk: 'Extreme', breakMinutes: 20, waterCupsPerHour: 4,
    headline: 'Extreme heat. Heavy work should stop or move to shade.',
    steps: ['Take at least 20 minutes of shade break every hour.', 'Drink about 4 cups of water per hour, with electrolytes on long shifts.', 'Work in pairs and check each other for confusion, nausea or cramps.', 'If anyone feels faint, vomits or stops sweating, cool them and call emergency services.'] };
  if (score >= 95) return { feelsLikeF: feels, risk: 'High', breakMinutes: 15, waterCupsPerHour: 3,
    headline: 'High heat risk. Shade breaks are part of the job today.',
    steps: ['Take 15 minutes of shade break every hour, on schedule.', 'Drink about 3 cups of water per hour, small sips often.', 'Move the heaviest tasks to the coolest hours.', 'Watch buddies for headache, dizziness or pale, clammy skin.'] };
  if (score >= 85) return { feelsLikeF: feels, risk: 'Moderate', breakMinutes: 10, waterCupsPerHour: 2,
    headline: 'Moderate heat risk. Water and shade keep you ahead of it.',
    steps: ['Take 10 minutes of shade break every hour.', 'Drink about 2 cups of water per hour.', 'Wear a hat and light, loose clothing where safe.', 'Reapply sunscreen and keep water within reach.'] };
  return { feelsLikeF: feels, risk: 'Low', breakMinutes: 5, waterCupsPerHour: 1,
    headline: 'Low heat risk. A normal rhythm with water nearby works.',
    steps: ['Take a short 5 minute breather each hour.', 'Drink about 1 cup of water per hour, more if you sweat heavily.', 'Start the day hydrated and keep a bottle filled.', 'Check the forecast again before the afternoon peak.'] };
}
