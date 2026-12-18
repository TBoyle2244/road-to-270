// Validates one election data module. Returns a list of error strings (empty = valid).
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function validateElection(e) {
  const err = [];
  if (!e || typeof e !== 'object') return ['election missing'];
  if (!Number.isInteger(e.year)) err.push('year missing');
  for (const k of ['startDate', 'electionDay']) if (!DATE.test(e[k] || '')) err.push(`${k} bad`);
  if (!e.conventions || !DATE.test(e.conventions.D || '') || !DATE.test(e.conventions.R || '')) err.push('conventions bad');
  if (!['D', 'R'].includes(e.houseControl)) err.push('houseControl bad');
  if (!e.parties || !e.parties.D || !e.parties.R) err.push('parties missing');
  if (!e.delegatesToWin || !(e.delegatesToWin.D > 0) || !(e.delegatesToWin.R > 0)) err.push('delegatesToWin bad');

  const states = Array.isArray(e.states) ? e.states : [];
  if (!states.length) err.push('states missing');
  for (const s of states) {
    if (!/^[A-Z]{2}$/.test(s.code)) err.push(`state code ${s.code}`);
    if (!(s.ev >= 3)) err.push(`state ${s.code} ev`);
    if (!(s.lean >= -100 && s.lean <= 100)) err.push(`state ${s.code} lean`);
    if (!['NE', 'South', 'Midwest', 'West'].includes(s.region)) err.push(`state ${s.code} region`);
  }
  const codes = new Set(states.map(s => s.code));

  const cands = Array.isArray(e.candidates) ? e.candidates : [];
  if (!cands.some(c => c.party === 'D') || !cands.some(c => c.party === 'R')) err.push('need candidates in both parties');
  for (const c of cands) {
    if (!c.id || !c.name) err.push('candidate id/name missing');
    if (!['D', 'R'].includes(c.party)) err.push(`${c.id} party`);
    if (!codes.has(c.home)) err.push(`${c.id} home ${c.home}`);
    for (const r of ['money', 'charisma', 'organization', 'debate']) {
      const v = c.ratings && c.ratings[r];
      if (!(v >= 1 && v <= 100)) err.push(`${c.id} rating ${r}`);
    }
    if (!(c.ideology >= -100 && c.ideology <= 100)) err.push(`${c.id} ideology`);
    if (c.entryDate && !DATE.test(c.entryDate)) err.push(`${c.id} entryDate`);
  }

  const cal = Array.isArray(e.calendar) ? e.calendar : [];
  if (!cal.length) err.push('calendar missing');
  for (const c of cal) {
    if (!DATE.test(c.date)) err.push(`contest date ${c.state}`);
    if (!['D', 'R'].includes(c.party)) err.push(`contest party ${c.state}`);
    if (!(c.delegates > 0)) err.push(`contest delegates ${c.state}`);
    if (!['primary', 'caucus'].includes(c.type)) err.push(`contest type ${c.state}`);
    if (!['proportional', 'wta', 'district', 'uncommitted'].includes(c.rule)) err.push(`contest rule ${c.state}`);
  }

  for (const p of ['D', 'R']) {
    const vs = e.vpShortlist && e.vpShortlist[p];
    if (!Array.isArray(vs) || !vs.length) err.push(`vpShortlist ${p}`);
  }
  for (const i of e.issues || []) {
    if (!i.id || !i.name || !i.salience || !Array.isArray(i.options) || i.options.length < 2) err.push(`issue ${i.id}`);
    for (const o of i.options || []) if (!o.id || !o.label || !o.appeal || !o.regions || typeof o.lean !== 'number') err.push(`issue option ${i.id}/${o.id}`);
  }
  for (const c of cands) {
    for (const [k, v] of Object.entries(c.stances || {})) {
      const i = (e.issues || []).find(x => x.id === k);
      if (!i || !i.options.some(o => o.id === v)) err.push(`${c.id} stance ${k}`);
    }
  }
  const ids = new Set(cands.map(c => c.id));
  for (const p of e.staff || []) if (!p.id || !p.name || !p.role || (p.with && !ids.has(p.with)) || !(p.skill >= 1 && p.skill <= 5)) err.push(`staff ${p.id}`);
  for (const x of e.endorsers || []) if (!x.id || !['D', 'R'].includes(x.party) || !codes.has(x.home) || !(x.weight > 0)) err.push(`endorser ${x.id}`);
  for (const t of e.thirdParty || []) if (!t.id || !codes.has(t.home) || !(t.share > 0) || !t.draws) err.push(`thirdParty ${t.id}`);
  if (e.rules) {
    if (!(e.rules.moneyScale > 0)) err.push('rules moneyScale');
    if (!Array.isArray(e.rules.summary) || !e.rules.summary.length) err.push('rules summary');
  }
  const stateCodes = new Set((e.states || []).map(s => s.code));
  if (e.independent) {
    const ind = e.independent;
    if (!(ind.ballotDeadline < e.electionDay)) err.push('independent ballotDeadline');
    for (const c of ind.candidates || []) {
      if (!c.id || !c.name || !stateCodes.has(c.home) || !c.ratings || !/\((game|What-if|ran in \d{4})/.test(c.title || '')) err.push(`independent ${c.id}`);
    }
    for (const v of ind.vpShortlist || []) if (!v.id || !stateCodes.has(v.home) || !(v.real || /\(game\)/.test(v.name))) err.push(`independent vp ${v.id}`);
    if (!(ind.vpShortlist || []).length) err.push('independent vpShortlist');
  }
  const GUIDE_KEYS = ['delegateRules', 'matching', 'spendingReal', 'debatesIntro', 'eventsSpan', 'whoseEvents', 'historyExample', 'historyRepeat', 'whoFirst'];
  for (const k of GUIDE_KEYS) if (!e.guide?.[k]) err.push(`guide ${k}`);
  for (const ev of e.events || []) {
    if (!ev.id || !DATE.test(ev.date || '')) err.push(`event ${ev.id} date`);
    if (!Array.isArray(ev.choices) || !ev.choices.length) err.push(`event ${ev.id} choices`);
    if (!ev.game && !(Array.isArray(ev.real) && ev.real.length)) err.push(`event ${ev.id} real`);
    for (const r of ev.real || []) if (!r.who || !r.text || (r.choice != null && !ev.choices?.[r.choice])) err.push(`event ${ev.id} real row`);
    if (ev.after && !(e.events || []).some(x => x.id === ev.after.event && x.date <= ev.date)) err.push(`event ${ev.id} after`);
  }
  for (const d of e.debates || []) {
    for (const t of d.topics || []) if (!(e.issues || []).some(i => i.id === t)) err.push(`debate ${d.date} topic ${t}`);
    if (!DATE.test(d.date || '') || !['primary', 'general', 'vp'].includes(d.phase)) err.push(`debate ${d.date}`);
  }
  return err;
}
