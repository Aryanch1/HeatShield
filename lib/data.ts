import type { Item } from './types';
/** Seeded demo heat windows for one hot day, clearly labelled DEMO in the app. */
export function seedItems(): Item[] {
  return [
    { id: 'demo-w1', name: '7 AM start window', category: 'Morning', owner: 'Low risk', distance: 'Feels like 79 F', available: true, note: 'The coolest working hours of the day. Front load the heaviest tasks here and drink a full glass of water before you start.', loanDays: 'Break 5 min each hour', isDemo: true },
    { id: 'demo-w2', name: '10 AM warming window', category: 'Morning', owner: 'Moderate risk', distance: 'Feels like 88 F', available: true, note: 'Heat is building. Move into shade for breaks, loosen heavy clothing where safe, and keep water within reach at all times.', loanDays: 'Break 10 min each hour', isDemo: true },
    { id: 'demo-w3', name: '1 PM peak window', category: 'Midday', owner: 'High risk', distance: 'Feels like 101 F', available: false, note: 'Peak heat. Heavy work should pause or move to shade. Watch buddies for confusion, nausea, cramps or pale skin.', loanDays: 'Break 15 min each hour', isDemo: true },
    { id: 'demo-w4', name: '3 PM peak window', category: 'Afternoon', owner: 'High risk', distance: 'Feels like 103 F', available: false, note: 'Still peak heat even as the sun drops. Electrolytes help on long shifts. Never skip the shade break to finish faster.', loanDays: 'Break 15 min each hour', isDemo: true },
    { id: 'demo-w5', name: '5 PM cooling window', category: 'Afternoon', owner: 'Moderate risk', distance: 'Feels like 94 F', available: true, note: 'Cooling slowly. A good window to finish outdoor tasks, with water and shade breaks still on schedule.', loanDays: 'Break 10 min each hour', isDemo: true },
    { id: 'demo-w6', name: '7 PM evening window', category: 'Evening', owner: 'Low risk', distance: 'Feels like 84 F', available: true, note: 'Evening relief. Rehydrate, eat a salty meal, and check on anyone who felt unwell earlier in the day.', loanDays: 'Break 5 min each hour', isDemo: true },
  ];
}
