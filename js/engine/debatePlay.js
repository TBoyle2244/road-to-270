// Playable debates: each question is a back-and-forth. You answer, a rival on stage fires back,
// and you choose how to respond. Some questions go to the rival first, and they may take a shot at you.
import { getElection } from '../data/index.js';
import { clone, log } from './util.js';
import { gauss } from './rng.js';
import { runDebateInPlace, debateField, PREP_WEIGHT } from './debates.js';
import { optionFor } from './issues.js';
import { roleFactor } from './staff.js';

export const DEBATE_ROUNDS = 4;

// How good your team's debate advice is: prep plus the right staff.
export const ADVICE_STAFF = { pollster: 15, press: 10, manager: 5 };
export function advice(state) {
  const me = state.candidates[state.playerId];
  let insight = me.prep;
  for (const [role, pts] of Object.entries(ADVICE_STAFF)) insight += pts * roleFactor(state, me.id, role);
  const chance = Math.max(0.1, Math.min(0.95, 0.1 + insight / 60));
  const quality = chance >= 0.75 ? 'strong' : chance >= 0.45 ? 'mixed' : 'shaky';
  return { insight, chance, quality };
}

const debateOf = state => getElection(state.year).debates[state.pendingDebate];
const issueName = (e, id) => (e.issues || []).find(i => i.id === id)?.name || id;

export const playerInDebate = (state, d) => debateField(state, d).some(c => c.id === state.playerId);

// Rivals you spar with, strongest first; in a crowded primary forum it rotates among the top three.
function rivals(state, d) {
  const me = state.candidates[state.playerId];
  const poll = id => state.polls?.[me.party]?.national?.[id] || 0;
  return debateField(state, d).filter(c => c.id !== me.id).sort((a, b) => poll(b.id) - poll(a.id)).slice(0, 3);
}
export function rivalFor(state, round) {
  const live = state.liveDebate;
  const d = getElection(state.year).debates[live.idx];
  const list = rivals(state, d);
  return list.length ? list[round % list.length] : null;
}
// The rival answers first on every other question.
export const rivalFirst = round => round % 2 === 1;

// How an audience likes a position: your party's voters in a primary, everyone in the general.
function appeal(state, d, c, opt, issueId) {
  if (!opt) return 0;
  let v = d.phase === 'primary' ? opt.appeal[c.party] : opt.appeal.general;
  if (c.emphasis?.[issueId]) v *= 1.5;
  v *= 1 + 0.25 * roleFactor(state, c.id, 'pollster');
  return v;
}

export function simulateDebate(input, rand) {
  const state = clone(input);
  const d = debateOf(state);
  if (!d) return state;
  runDebateInPlace(state, d, rand);
  state.pendingDebate = null;
  return state;
}

export function startDebate(input, rand) {
  const state = clone(input);
  const d = debateOf(state);
  const e = getElection(state.year);
  let topics = [...(d.topics || e.issues.map(i => i.id))];
  while (topics.length < DEBATE_ROUNDS) topics = topics.concat(e.issues.map(i => i.id));
  const qs = topics.slice(0, DEBATE_ROUNDS).sort(() => rand() - 0.5);
  // Rolls are drawn up front so the same choices always play out the same way.
  state.liveDebate = { idx: state.pendingDebate, round: 0, stage: 'answer', questions: qs, points: 0, rivals: {}, sparred: {},
    last: null, exchange: null, result: null,
    adviceRolls: qs.map(() => rand()), comebackRolls: qs.map(() => rand()), openRolls: qs.map(() => gauss(rand)),
    adviceChance: advice(state).chance };
  return state;
}

// The rival's opening answer on questions they take first (indirect speech; the exchanges are game inventions).
export function rivalOpening(state) {
  const live = state.liveDebate;
  if (!live || live.stage !== 'answer' || !rivalFirst(live.round)) return null;
  const e = getElection(state.year);
  const d = e.debates[live.idx];
  const me = state.candidates[state.playerId];
  const opp = rivalFor(state, live.round);
  if (!opp) return null;
  const issueId = live.questions[live.round];
  const mine = optionFor(e, me, issueId), theirs = optionFor(e, opp, issueId);
  const differ = mine && theirs && mine.id !== theirs.id;
  const pts = 2 + appeal(state, d, opp, theirs, issueId) * 1.2 + (opp.ratings.debate - 50) / 12 + (live.openRolls?.[live.round] || 0) * 1.5;
  const text = `${opp.name} answers first and backs "${theirs?.label || 'his own plan'}".`
    + (differ ? ` Then he turns to you and says your position, "${mine.label}," is wrong for the country.` : ' On this one, the two of you actually agree.');
  return { id: opp.id, name: opp.name, pts, text, attacked: differ };
}

function answerOptions(state) {
  const live = state.liveDebate;
  const e = getElection(state.year);
  const d = e.debates[live.idx];
  const me = state.candidates[state.playerId];
  const opp = rivalFor(state, live.round);
  const issueId = live.questions[live.round];
  const mine = optionFor(e, me, issueId);
  const theirs = opp && optionFor(e, opp, issueId);
  const opening = rivalOpening(state);
  const pZing = 0.25 + me.ratings.charisma / 200;
  const opts = [
    opening?.attacked && { kind: 'rebut', label: `Answer ${opp.name}'s attack head-on`, hint: 'Strong if your position is popular; shows you can take a punch', expected: 2.5 + appeal(state, d, me, mine, issueId) * 2 + (me.ratings.debate - 50) / 15 },
    { kind: 'stance', label: `Defend your position: ${mine.label}`, hint: 'Plays well if voters like your position', expected: 3 + appeal(state, d, me, mine, issueId) * 2.5 },
    opp && (theirs.id === mine.id
      ? { kind: 'attack', label: `Go after ${opp.name}'s record instead`, hint: 'You agree on this one, so it is a personal attack', expected: 2 + (me.ratings.charisma - 50) / 15 }
      : { kind: 'attack', label: `Go after ${opp.name}: "${theirs.label}"`, hint: 'Plays well if their position is unpopular', expected: 3 - appeal(state, d, opp, theirs, issueId) * 2 + (me.ratings.charisma - 50) / 15 }),
    { kind: 'pivot', label: 'Pivot to your core message', hint: 'Safe, but your rival can say you ducked it', expected: 3 + me.ratings.debate / 30 },
    { kind: 'zinger', label: 'Go for a memorable one-liner', hint: 'Risky: big win or a flop', expected: pZing * 12 + (1 - pZing) * -5, p: pZing },
  ].filter(Boolean);
  const trap = (d.traps || (d.trap ? [d.trap] : [])).find(t => t.issue === issueId && t.who === me.id);
  if (trap) opts.push({ kind: 'trap', label: trap.label, hint: 'What really happened', expected: trap.points, feedback: trap.feedback });
  return opts;
}

function comebackOptions(state) {
  const live = state.liveDebate;
  const me = state.candidates[state.playerId];
  const x = live.exchange || { pts: 0 };
  const d = getElection(state.year).debates[live.idx];
  const pHumor = 0.2 + me.ratings.charisma / 250;
  return [
    { kind: 'hitback', label: 'Hit back hard', hint: 'Wins the exchange if their shot landed; can come off angry', expected: 0.5 + (me.ratings.charisma - 50) / 12 + (x.pts >= 3 ? 1.5 : 0) },
    { kind: 'calm', label: 'Stay calm and presidential', hint: 'Safe; voters like a steady hand', expected: 1 + (me.ratings.debate - 50) / 20 + (d.phase === 'primary' ? 0 : 0.5) },
    { kind: 'humor', label: 'Laugh it off', hint: 'Defuses the attack if the line works', expected: pHumor * 5 + (1 - pHumor) * -3, p: pHumor },
    { kind: 'letgo', label: 'Let it go and wait for the next question', hint: 'No risk, but you give up the exchange', expected: -0.5 },
  ];
}

function markAdvice(live, opts, rolls) {
  const byValue = [...opts].sort((a, b) => b.expected - a.expected);
  const good = (rolls?.[live.round] ?? 1) < (live.adviceChance ?? 0);
  (good ? byValue[0] : byValue[byValue.length - 1]).advised = true;
  return opts;
}

export function debateOptions(state) {
  const live = state.liveDebate;
  if (!live || live.result) return [];
  return live.stage === 'comeback'
    ? markAdvice(live, comebackOptions(state), live.comebackRolls)
    : markAdvice(live, answerOptions(state), live.adviceRolls);
}

const FEEDBACK = {
  stance: v => (v >= 5 ? 'The audience nods along. That position is a winner with this crowd.' : v >= 1 ? 'A solid, steady answer.' : 'A few groans. That position isn\'t popular in this room.'),
  rebut: v => (v >= 5 ? 'You take the punch and land one of your own. Strong moment.' : v >= 1 ? 'You hold your ground.' : 'You sound defensive.'),
  attack: v => (v >= 5 ? 'A direct hit. Your opponent looks rattled.' : v >= 1 ? 'The jab lands, but only just.' : 'It comes off as mean, and the attack backfires.'),
  pivot: () => 'You stay on message. Safe, if not memorable.',
  zinger: v => (v > 0 ? 'The hall erupts in laughter. That line will lead the evening news.' : 'The joke falls flat. Silence.'),
  hitback: v => (v >= 3 ? 'You fire right back and win the exchange.' : v >= 0 ? 'A sharp reply. The exchange is a draw.' : 'You look angry. The moment goes to your rival.'),
  calm: () => 'You answer calmly. It looks presidential.',
  humor: v => (v > 0 ? 'The line gets a big laugh and the attack falls apart.' : 'The joke doesn\'t land, and the attack sticks.'),
  letgo: () => 'You let it pass. Your rival gets the last word.',
};

// The rival's reply to your answer. Indirect speech: these exchanges are game inventions, not real quotes.
function rivalReply(state, o, pts, rand) {
  const live = state.liveDebate;
  const e = getElection(state.year);
  const d = e.debates[live.idx];
  const me = state.candidates[state.playerId];
  const opp = rivalFor(state, live.round);
  if (!opp) return null;
  const issueId = live.questions[live.round];
  const mine = optionFor(e, me, issueId), theirs = optionFor(e, opp, issueId);
  const skill = (opp.ratings.debate - 50) / 12 + opp.prep * PREP_WEIGHT / 20;
  let r, text;
  switch (o.kind) {
    case 'attack': r = 2 + skill - (pts >= 5 ? 1.5 : 0); text = pts >= 5 ? `${opp.name} is rattled and stumbles through a defense of his record.` : `${opp.name} brushes off the attack and says you are the one twisting the record.`; break;
    case 'pivot': r = 2.5 + (opp.ratings.charisma - 50) / 20 + skill; text = `${opp.name} points out that you never answered the question on ${issueName(e, issueId).toLowerCase()}.`; break;
    case 'zinger': r = pts > 0 ? 0.5 + skill / 2 : 3 + skill; text = pts > 0 ? `${opp.name} tries to laugh along, but the moment is yours.` : `${opp.name} piles on, joking that the line was the best thing you have said all night.`; break;
    case 'trap': r = 3 + skill; text = `${opp.name} pounces on your answer and won't let it go.`; break;
    default:
      if (theirs && mine && theirs.id !== mine.id) {
        r = 1.5 + appeal(state, d, opp, theirs, issueId) * 1.5 - appeal(state, d, me, mine, issueId) + skill;
        text = `${opp.name} fires back that "${mine.label}" is the wrong answer and argues for "${theirs.label}" instead.`;
      } else { r = 1 + skill; text = `${opp.name} says he agrees, then claims he got there first.`; }
  }
  r += gauss(rand) * 1.5;
  return { id: opp.id, name: opp.name, pts: r, text };
}

export function answerDebate(input, choice, rand) {
  const state = clone(input);
  const live = state.liveDebate;
  if (!live || live.result) return state;
  const e = getElection(state.year);
  const d = e.debates[live.idx];
  const opts = debateOptions(state);
  const o = opts[choice] || opts[0];
  let pts;
  if (o.kind === 'zinger') pts = rand() < o.p ? 12 : -5;
  else if (o.kind === 'humor') pts = rand() < o.p ? 5 : -3;
  else if (o.kind === 'trap' || o.kind === 'letgo' || o.kind === 'calm') pts = o.expected + (o.kind === 'calm' ? gauss(rand) * 0.7 : 0);
  else pts = o.expected + gauss(rand) * (o.kind === 'hitback' ? 3 : 2);
  live.points += pts;
  const credit = (id, v) => { live.rivals[id] = (live.rivals[id] || 0) + v; };

  if (live.stage === 'comeback') {
    const x = live.exchange;
    if (x && o.kind === 'letgo') credit(x.id, 0.5);
    if (x && o.kind === 'humor' && pts > 0) credit(x.id, -Math.min(x.pts, 2)); // the attack falls apart
    live.last = { kind: 'comeback', answer: o.label, points: pts, feedback: FEEDBACK[o.kind](pts) };
    live.exchange = null;
    live.stage = 'answer';
    live.round += 1;
    if (live.round >= DEBATE_ROUNDS) finish(state, d, rand);
    return state;
  }

  const opening = rivalOpening(state);
  if (opening) { credit(opening.id, opening.pts); live.sparred[opening.id] = (live.sparred[opening.id] || 0) + 1; }
  const reply = rivalReply(state, o, pts, rand);
  const issueId = live.questions[live.round];
  live.last = { kind: 'answer', question: e.debateQuestions?.[issueId] || issueId, answer: o.label, points: pts,
    feedback: o.feedback || FEEDBACK[o.kind](pts), opening: opening?.text || null };
  if (reply) {
    credit(reply.id, reply.pts);
    if (!opening) live.sparred[reply.id] = (live.sparred[reply.id] || 0) + 1;
    live.exchange = reply;
    live.stage = 'comeback';
  } else {
    live.round += 1;
    if (live.round >= DEBATE_ROUNDS) finish(state, d, rand);
  }
  return state;
}

// Audience meter, 5..95: how you are doing against the rivals you have faced so far.
export function debateMeter(live) {
  const theirs = Object.values(live.rivals || {}).reduce((a, b) => a + b, 0);
  const faced = Math.max(1, Object.values(live.sparred || {}).reduce((a, b) => a + b, 0));
  const done = Math.max(1, live.round + (live.stage === 'comeback' ? 1 : 0));
  return Math.max(5, Math.min(95, 50 + (live.points - theirs * (done / faced)) * 2));
}

function finish(state, d, rand) {
  const me = state.candidates[state.playerId];
  const live = state.liveDebate;
  const scores = { [me.id]: me.ratings.debate * 0.7 + me.prep * PREP_WEIGHT + live.points * 0.9 };
  // Rivals you sparred with are scored on how the exchanges went, scaled up to a full debate.
  for (const [id, pts] of Object.entries(live.rivals)) {
    const c = state.candidates[id]; if (!c) continue;
    const rounds = Math.max(1, live.sparred[id] || 1);
    scores[id] = c.ratings.debate * 0.7 + c.prep * PREP_WEIGHT + pts * (DEBATE_ROUNDS / rounds) * 0.9;
  }
  runDebateInPlace(state, d, rand, scores);
  live.result = { winner: state.lastDebate.winner, title: d.title };
  state.pendingDebate = null;
  log(state, `You played the ${d.title.replace(' (game)', '')} yourself.`);
}
