// Road to 270's music and sound effects. Tunes are original except "America the Beautiful" (Samuel Ward, 1882, public domain).
import { vamp } from './kit.js';

const TRAIL = 'C C F G | C Am Dm G | F G Em Am | F G C C';
const SWING = 'F Dm Gm C7 | F Dm Gm C7 | Bb Bb F D7 | Gm C7 F C7';
const OFFICE = 'C Am F G | Em Am Dm G';
const NIGHT = 'Am Am F F | Dm Dm E E';
const march = 'snare:1 snare:.5 snare:.5 snare:1 snare:.5 snare:.5';

export const SONGS = {
  // On the campaign trail: a bright small-town parade band
  trail: { bpm: 108, tracks: [
    { inst: 'brass', vol: 0.2, play: 'g4:1 c5:1 e5:1.5 d5:.5 | c5:1 g4:1 e4:2 | a4:1 c5:1 f5:1.5 e5:.5 | d5:3 -:1 | g4:1 c5:1 e5:1.5 f5:.5 | e5:1 c5:1 a4:2 | d5:1 e5:.5 d5:.5 c5:1 a4:1 | b4:3 -:1 | c5:1.5 a4:.5 c5:1 f5:1 | d5:1.5 b4:.5 d5:1 g5:1 | e5:1.5 b4:.5 e5:1 g5:1 | a5:3 -:1 | f5:1 e5:.5 d5:.5 c5:1 a4:1 | b4:1 c5:.5 d5:.5 g4:1 b4:1 | c5:4 | -:4' },
    { inst: 'bass', vol: 0.3, play: vamp(TRAIL, 'R:1 -:1 F:1 -:1') },
    { inst: 'piano', vol: 0.14, play: vamp(TRAIL, '-:1 C:1 -:1 C:1') },
    { inst: 'snare', vol: 0.09, play: march }] },
  // The 1940s and 50s: a dance band
  swing: { bpm: 126, tracks: [
    { inst: 'brass', vol: 0.18, play: '-:.67 c5:.33 a4:.67 c5:.33 d5:1 c5:1 | a4:3 -:1 | -:.67 d5:.33 a#4:.67 d5:.33 f5:1 d5:1 | c5:3 -:1 | -:.67 c5:.33 a4:.67 c5:.33 f5:1 e5:1 | d5:3 -:1 | d5:.67 c5:.33 a#4:1 g4:1 e4:1 | f4:3 -:1 | d5:1 f5:.67 d5:.33 a#4:2 | d5:.67 f5:.33 g5:1 f5:1 d5:1 | c5:1 a4:1 f4:1 a4:1 | f#4:3 -:1 | g4:.67 a4:.33 a#4:1 d5:1 g5:1 | e5:.67 d5:.33 c5:1 e4:1 g4:1 | f4:4 | -:4' },
    { inst: 'bass', vol: 0.34, play: vamp(SWING, 'R:1 1:1 F:1 1:1') },
    { inst: 'piano', vol: 0.11, play: vamp(SWING, '-:1.67 C:.33 -:1.67 C:.33') },
    { inst: 'hat', vol: 0.14, play: 'hat:1 hat:.67 hat:.33' }, { inst: 'brush', vol: 0.16, play: '-:1 brush:1' }] },
  // Planning the week: late night at headquarters
  office: { bpm: 84, tracks: [
    { inst: 'piano', vol: 0.2, play: 'e5:1.5 d5:.5 c5:2 | -:1 e5:.5 g5:.5 a5:2 | a5:1 g5:.5 f5:.5 c5:2 | d5:3 -:1 | g5:1.5 f5:.5 e5:2 | c5:1 b4:.5 a4:.5 e5:2 | f5:1 e5:.5 d5:.5 a4:2 | b4:2 d5:2' },
    { inst: 'guitar', vol: 0.13, play: vamp(OFFICE, '1:.5 5:.5 8:.5 5:.5 3:.5 5:.5 8:.5 5:.5') },
    { inst: 'bass', vol: 0.26, play: vamp(OFFICE, 'R:3 F:1') },
    { inst: 'brush', vol: 0.12, play: '-:1 brush:1' }] },
  // Election night: the clock is ticking
  night: { bpm: 120, tracks: [
    { inst: 'bass', vol: 0.34, play: vamp(NIGHT, 'R:.5 R:.5 -:.5 R:.5 R:.5 -:.5 F:.5 R:.5') },
    { inst: 'strings', vol: 0.2, play: vamp(NIGHT, 'C:4') },
    { inst: 'piano', vol: 0.12, play: vamp(NIGHT, '8:.5 5:.5 3:.5 5:.5 8:.5 5:.5 3:.5 5:.5') },
    { inst: 'hat', vol: 0.12, play: 'hat:.5' }, { inst: 'boom', vol: 0.3, play: 'boom:4' }] },
  win: { bpm: 88, tracks: [
    { inst: 'brass', vol: 0.24, play: 'g4:1 | g4:1.5 e4:.5 e4:1 g4:1 | g4:1.5 d4:.5 d4:1 e4:1 | f4:1 g4:1 a4:1 b4:1 | g4:3 g4:1 | g4:1.5 e4:.5 e4:1 g4:1 | g4:1.5 d4:.5 d4:1 d5:1 | c#5:1 d5:1 e5:1 a4:1 | d5:3 g4:1 | e5:1.5 e5:.5 d5:1 c5:1 | c5:1.5 b4:.5 b4:1 c5:1 | d5:1 b4:1 a4:1 g4:1 | c5:3 c5:1 | c5:1.5 a4:.5 a4:1 c5:1 | c5:1.5 g4:.5 g4:1 g4:1 | a4:1 c5:1 g4:1 d5:1 | c5:3' },
    { inst: 'strings', vol: 0.17, play: '-:1 ' + vamp('C G G C C G D G C G G C F C G', 'C:4') + ' ' + vamp('C', 'C:3') },
    { inst: 'bass', vol: 0.28, play: '-:1 ' + vamp('C G G C C G D G C G G C F C G', 'R:2 F:2') + ' ' + vamp('C', 'R:3') },
    { inst: 'boom', vol: 0.35, play: '-:1 boom:4 -:59' }] },
  lose: { bpm: 66, tracks: [
    { inst: 'piano', vol: 0.22, play: 'e5:2 d5:1 c5:1 | a4:4 | f5:2 e5:1 d5:1 | b4:4 | c5:2 b4:1 a4:1 | e4:3 a4:1 | b4:2 g#4:2 | a4:4' },
    { inst: 'strings', vol: 0.15, play: vamp('Am Am Dm E Am C E Am', 'C:4') },
    { inst: 'bass', vol: 0.22, play: vamp('Am Am Dm E Am C E Am', 'R:4') }] },
};

const crowd = (k, t, size, dur) => {
  k.noise(t, dur, 0.1 + size * 0.22, 900, 'bandpass', { a: 0.25, f2: 1300, room: true }); k.noise(t + 0.1, dur * 0.9, 0.05 + size * 0.1, 2600, 'bandpass', { a: 0.3 });
  for (let i = 0; i < 8 + size * 26; i++) k.noise(t + 0.1 + Math.random() * dur * 0.8, 0.03, 0.05 + size * 0.07, 1400 + Math.random() * 900, 'bandpass', { q: 1.5 });
};
const gavel = (k, t) => { for (const d of [0, 0.32, 0.64]) { k.slide(t + d, 420, 180, 0.09, 0.5, 'triangle', true); k.noise(t + d, 0.05, 0.3, 1500, 'bandpass', { room: true }); } };
const either = (a, b) => (Math.random() < 0.5 ? a : b); // so a repeated sound is not identical every time
const cheer = (k, t) => { crowd(k, t, 0.9, 2.3); for (const d of [0.35, 1.1]) k.slide(t + d, 1700 + Math.random() * 200, 2400, 0.25, 0.04); };
const sigh = (k, t) => { k.noise(t, 1.1, 0.16, 520, 'bandpass', { f2: 300, a: 0.25, q: 1.4, room: true }); for (const f of [190, 241]) k.slide(t + 0.05, f, f * 0.75, 1, 0.04, 'sawtooth', true); };
const drumHit = (k, t) => { k.note('roll', 'c4', t, 0.6, 0.18); k.note('kick', 'c4', t + 0.64, 0.2, 0.35); for (const n of ['c4', 'g4', 'c5']) k.note('brass', n, t + 0.64, 0.18, 0.18); };
// A telephone ring is quieter when size is small (a second call right after the first)
const loud = size => 0.6 + 0.4 * (size ?? 1);

// Which sound each planned action makes
export const ACTION_SOUND = { fundraise: 'money', campaignState: 'rally', runAds: 'ad', attackAds: 'ad', nationalAd: 'ad' };
// Bell telephones until the early 1980s, electronic ones after
export const phoneFor = year => (year >= 1984 ? 'phoneNew' : 'phone');

// The one sound for a step of election night, compared with the step shown before it (null if none was).
// side = the player's side (D, R or I), evOf = state code to electoral votes, won = the player won the election.
export function nightCue(prev, cur, { side, toWin, evOf, won }) {
  const before = prev?.called || {};
  const reached = called => {
    const total = {};
    for (const [code, who] of Object.entries(called)) total[who] = (total[who] || 0) + evOf(code);
    return Object.values(total).some(n => n >= toWin);
  };
  const decided = !reached(before) && reached(cur.called);
  if (cur.final) return { name: decided ? (won ? 'rollCheer' : 'rollGroan') : won ? 'cheer' : 'softGroan' };
  if (decided) return { name: 'decided' };
  const fresh = Object.keys(cur.called).filter(code => !before[code]);
  const mine = fresh.filter(code => cur.called[code] === side).reduce((n, code) => n + evOf(code), 0);
  if (mine) return { name: 'calledUs', size: Math.min(1, mine / 60) };
  return { name: fresh.length ? 'calledThem' : 'tick' };
}

// Each effect gets the instruments, the start time and sometimes a size from 0 to 1. It returns its length in seconds.
export const FX = {
  tap: (k, t) => { k.noise(t, 0.03, 0.1, 2200, 'bandpass'); },
  open: (k, t) => { k.noise(t, 0.13, 0.12, 1500, 'bandpass', { f2: 4000, a: 0.03 }); },
  plan: (k, t) => { k.note('piano', 'e5', t, 0.2, 0.2); k.note('piano', 'a5', t + 0.08, 0.3, 0.2); },
  undo: (k, t) => { k.note('piano', 'a4', t, 0.2, 0.16); k.note('piano', 'e4', t + 0.08, 0.3, 0.16); },
  money: (k, t) => { [0, 0.07, 0.14].forEach((d, i) => { k.slide(t + d, 2300 + i * 500, 2250 + i * 500, 0.22, 0.12, 'triangle'); }); k.noise(t + 0.2, 0.12, 0.12, 5000, 'highpass'); },
  rally: (k, t, size = 0.5) => { crowd(k, t, size, 1.5); return 1.6; },
  ad: (k, t) => { ['c5', 'e5', 'g5'].forEach((n, i) => k.note('organ', n, t + i * 0.12, 0.2, 0.22)); },
  phone: (k, t, size) => { for (const s of [0, 0.42]) for (let i = 0; i < 7; i++) k.slide(t + s + i * 0.045, i % 2 ? 1320 : 1060, i % 2 ? 1320 : 1060, 0.06, 0.13 * loud(size), 'triangle'); },
  phoneNew: (k, t, size) => { for (const s of [0, 0.4]) for (let i = 0; i < 8; i++) { const f = i % 2 ? 1180 : 940; k.slide(t + s + i * 0.032, f, f, 0.045, 0.09 * loud(size)); } },
  week: (k, t) => { for (let i = 0; i < 9; i++) k.noise(t + i * 0.055 + Math.random() * 0.02, 0.025, 0.16, 2600, 'bandpass', { q: 2 }); k.slide(t + 0.58, 2100, 2080, 0.5, 0.14, 'triangle'); k.noise(t + 0.7, 0.2, 0.12, 900, 'bandpass', { f2: 3000, a: 0.08 }); },
  gavel,
  convention: (k, t) => { gavel(k, t); crowd(k, t + 0.85, 0.45, 1.8); return 2.8; },
  applause: (k, t) => { crowd(k, t, 0.35, 1.3); return 1.4; },
  groan: (k, t) => { k.noise(t, 1.1, 0.24, 520, 'bandpass', { f2: 300, a: 0.2, q: 1.4, room: true }); for (const f of [190, 214, 241]) k.slide(t + 0.05, f, f * 0.72, 1, 0.06, 'sawtooth', true); return 1.2; },
  // Election night. The ordinary steps stay under a second: the next one is 1.3 seconds away.
  calledUs: (k, t, size = 0.3) => { const [a, b] = either(['g5', 'c6'], ['f5', 'a#5']); k.note('organ', a, t, 0.1, 0.2); k.note('organ', b, t + 0.11, 0.25, 0.22); crowd(k, t + 0.05, 0.05 + size * 0.3, 0.7); return 0.9; },
  calledThem: (k, t) => { const [a, b] = either(['e4', 'c4'], ['d4', 'b3']); k.note('organ', a, t, 0.1, 0.16); k.note('organ', b, t + 0.13, 0.22, 0.16); return 0.45; },
  tick: (k, t) => { k.noise(t, 0.03, 0.08, 1700 + Math.random() * 500, 'bandpass', { q: 2 }); k.slide(t, 120, 80, 0.22, 0.16); return 0.25; },
  decided: (k, t) => { drumHit(k, t); return 1.1; },
  cheer: (k, t) => { cheer(k, t); return 2.4; },
  softGroan: (k, t) => { sigh(k, t); return 1.2; },
  rollCheer: (k, t) => { drumHit(k, t); cheer(k, t + 0.68); return 3.1; },
  rollGroan: (k, t) => { drumHit(k, t); sigh(k, t + 0.85); return 2.1; },
  achieve: (k, t) => { ['c5', 'e5', 'g5', 'c6'].forEach((n, i) => k.note('brass', n, t + i * 0.11, i === 3 ? 0.6 : 0.12, 0.3)); return 1.1; },
};
