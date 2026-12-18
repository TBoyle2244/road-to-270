import { getElection } from '../data/index.js';

export const TOO_CLOSE = 2;

const hourLabel = h => {
  const hh = Math.floor(h) % 24, mm = h % 1 ? '30' : '00';
  const ampm = hh >= 12 ? 'PM' : 'AM';
  return `${((hh + 11) % 12) + 1}:${mm} ${ampm} ET`;
};

// Steps of election night: each poll-closing hour calls the clear states; close ones wait for the final step.
export function nightSteps(game) {
  const e = getElection(game.year);
  const close = e.pollClose || {};
  const res = game.results.results;
  const hours = [...new Set(e.states.map(s => close[s.code] ?? 20))].sort((a, b) => a - b);
  const steps = [];
  const called = {};
  for (const h of hours) {
    const closing = e.states.filter(s => (close[s.code] ?? 20) === h).map(s => s.code);
    for (const code of closing) if ((res[code].lead ?? Math.abs(res[code].margin)) >= TOO_CLOSE) called[code] = res[code].winner;
    steps.push({ hour: h, label: hourLabel(h), closing, called: { ...called } });
  }
  for (const s of e.states) called[s.code] = res[s.code].winner;
  steps.push({ hour: hours[hours.length - 1] + 1.5, label: 'Late night', closing: [], called: { ...called }, final: true });
  return steps;
}
