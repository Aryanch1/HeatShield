import { buildHeatPlan, type Activity } from './heat';
import type { MessageKind, MessageResult } from './types';
/**
 * HeatShield on-device demo coach. Mirrors the Python backend
 * (api/coach.py) so the app works fully offline. Plans are honest,
 * rule based and labelled DEMO.
 */
export interface MessageInput {
  kind: MessageKind; tempF?: number; humidity?: number; activity?: Activity;
  note?: string; name?: string;
}
export function buildDemoMessage(input: MessageInput): MessageResult {
  const plan = buildHeatPlan(input.tempF ?? 92, input.humidity ?? 55, input.activity ?? 'Moderate');
  const note = (input.note ?? '').trim();
  const name = (input.name ?? '').trim();
  let message: string; let tips: string[];
  if (input.kind === 'crew') {
    message = 'Team, today feels like ' + plan.feelsLikeF + ' F, so we are on the ' + plan.risk.toLowerCase() + ' heat risk plan. Shade break ' + plan.breakMinutes + ' minutes every hour, about ' + plan.waterCupsPerHour + ' cups of water per hour, and we check on each other. If you feel dizzy, sick or confused, stop and tell me straight away, no exceptions.' + (note ? '\n\n' + note : '') + (name ? '\n\n' + name : '');
    tips = ['Send it before the shift starts, not at the peak.', 'Name the shade spot so nobody has to guess.', 'Praise people who take their break on time.'];
  } else if (input.kind === 'shade') {
    message = 'Shade and break plan for a feels like ' + plan.feelsLikeF + ' F day (' + plan.risk.toLowerCase() + ' risk): ' + plan.breakMinutes + ' minutes in real shade every hour, about ' + plan.waterCupsPerHour + ' cups of water per hour, and the heaviest work moved to the coolest hours. ' + plan.steps.join(' ') + (note ? '\n\n' + note : '');
    tips = ['Real shade beats a hat alone, use both.', 'Set a repeating timer so breaks never drift.', 'Cool water and electrolytes beat energy drinks.'];
  } else {
    message = plan.headline + ' Feels like ' + plan.feelsLikeF + ' F, ' + plan.risk.toLowerCase() + ' risk. ' + plan.steps.join(' ') + (note ? '\n\n' + note : '');
    tips = ['Start hydrated, do not wait until you are thirsty.', 'Alcohol and poor sleep raise heat risk the next day.', 'New workers need a slower ramp up in the heat.'];
  }
  return { message, tips, source: 'demo' };
}
