// 1992 presidential election.
// Sources: Wikipedia "1992 Democratic Party presidential primaries" (calendar, pledged delegates, withdrawal dates),
// "1992 Republican Party presidential primaries" (calendar, delegates, results), "1992 United States presidential
// election" (state results, conventions, debates), "Ross Perot 1992 presidential campaign" (Perot's dates),
// "Bill Clinton 1992 presidential campaign" (staff, dates); FEC press release, August 21, 1992 ($55.24 million grant);
// FEC base primary spending limit for 1992 ($27.62 million: $10 million plus inflation since 1974);
// Voter Research & Surveys exit poll, November 3, 1992 (issues that mattered most). Electoral votes follow the 1990 census.
// One contest per state per party, dated at the first stage that chose national delegates. Democrats: delegates split
// by vote share above 15% everywhere (the party ended winner-take-all "loophole" primaries after 1988); superdelegates
// are the rest of the 4,288. Republicans: Bush took every delegate in several big states, modeled as winner-take-all;
// states the source table leaves out (marked in docs/1992-todo.md) use game dates and sizes.
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 1992
// Clinton-minus-Bush margin with the nominees' home-state pull removed, shifted 16 points toward Bush (the game
// already gives Clinton his charisma edge; Bush led in early polls).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1992,
  startDate: '1991-10-07',
  electionDay: '1992-11-03',
  conventions: { D: '1992-07-13', R: '1992-08-17' },
  houseControl: 'D',
  incumbentParty: 'R',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 2145, R: 1105 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are elected directly in each congressional district, so a strong statewide win brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },
  // Unpledged party leaders and elected officials: the rest of the 4,288 after the pledged delegates here.
  superdelegates: { D: { count: 758, date: '1992-06-10' } },

  realNominees: { D: { name: 'Bill Clinton', vp: 'Al Gore' }, R: { name: 'George H. W. Bush', vp: 'Dan Quayle' } },
  // Who carried each state in 1992.
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'D', CA: 'D', CO: 'D', CT: 'D', DE: 'D', DC: 'D', FL: 'R', GA: 'D', HI: 'D', ID: 'R', IL: 'D', IN: 'R', IA: 'D', KS: 'R', KY: 'D', LA: 'D', ME: 'D', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'R', MO: 'D', MT: 'D', NE: 'R', NV: 'D', NH: 'D', NJ: 'D', NM: 'D', NY: 'D', NC: 'R', ND: 'R', OH: 'D', OK: 'R', OR: 'D', PA: 'D', RI: 'D', SC: 'R', SD: 'R', TN: 'D', TX: 'R', UT: 'R', VT: 'D', VA: 'R', WA: 'D', WV: 'D', WI: 'D', WY: 'R' },
  historicalResult: 'In real life, Bill Clinton beat President George Bush 370 to 168 electoral votes, 43.0% to 37.4%. Ross Perot won 18.9% of the vote, the most for a candidate outside the two parties since 1912, but no states.',
  blurb: 'A year ago George Bush won the Gulf War and his approval hit 89%. Now the country is in a recession, he broke his "read my lips" pledge, and Pat Buchanan is challenging him from the right. The big-name Democrats stayed out, leaving Arkansas Governor Bill Clinton, Paul Tsongas, Jerry Brown, Tom Harkin and Bob Kerrey. And a Texas billionaire named Ross Perot is about to tell Larry King he\'ll run if ordinary people put him on the ballot.',

  // Issue weights: the issues voters said mattered most in the national exit poll of November 3, 1992 (Voter Research
  // & Surveys): economy and jobs 42%, the deficit 21%, health care 20%, family values 15%, taxes 14%, foreign policy 8%.
  // Taxes are folded into the deficit. Trade (NAFTA) was not on that list; its weight is a game estimate.
  // Appeal numbers and the regional numbers (salience) are game estimates.
  issueSource: 'national exit poll, November 1992',
  issues: [
    { id: 'economy', name: 'Jobs and the economy', weight: 1.6, salience: { NE: 1.2, South: 1, Midwest: 1.1, West: 1.2 }, options: [
      { id: 'change', label: 'Put people first: invest in jobs and a middle-class tax cut', lean: -30, appeal: { D: 2.5, R: -1.5, general: 1.5 }, regions: { NE: 1, Midwest: 1, West: 0.5 } },
      { id: 'recovery', label: 'The recovery is coming: cut the capital gains tax and stay the course', lean: 40, appeal: { D: -1.5, R: 2.5, general: -0.5 }, regions: { South: 0.5 } } ] },
    { id: 'deficit', name: 'The deficit and taxes', weight: 1.2, salience: { NE: 1, South: 1, Midwest: 1, West: 1.2 }, options: [
      { id: 'cutdeficit', label: 'Cut the deficit, even if it takes sacrifice', lean: 0, appeal: { D: 1, R: 0, general: 1 }, regions: { West: 1, Midwest: 0.5 } },
      { id: 'notaxes', label: 'No new taxes: cut spending instead', lean: 45, appeal: { D: -1.5, R: 2.5, general: 0.5 }, regions: { South: 1, West: 0.5 } } ] },
    { id: 'health', name: 'Health care', weight: 1.0, salience: { NE: 1.2, South: 0.9, Midwest: 1, West: 1 }, options: [
      { id: 'universal', label: 'Health care that can never be taken away, for every American', lean: -40, appeal: { D: 2.5, R: -1.5, general: 1.5 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'market', label: 'Tax credits and market reform, not government health care', lean: 40, appeal: { D: -1.5, R: 2.5, general: -0.5 }, regions: { South: 0.5, West: 0.5 } } ] },
    { id: 'values', name: 'Family values', weight: 0.8, salience: { NE: 0.8, South: 1.4, Midwest: 1, West: 0.9 }, options: [
      { id: 'family', label: 'Family values: traditional morality and limits on abortion', lean: 55, appeal: { D: -1, R: 2.5, general: -0.5 }, regions: { South: 1.5, Midwest: 0.5 } },
      { id: 'choice', label: 'Keep abortion legal and government out of private lives', lean: -35, appeal: { D: 2, R: -1, general: 1 }, regions: { NE: 1, West: 1 } } ] },
    { id: 'trade', name: 'Trade and NAFTA', weight: 0.6, salience: { NE: 0.9, South: 0.9, Midwest: 1.5, West: 0.8 }, options: [
      { id: 'americafirst', label: 'Protect American jobs: no free-trade deal with Mexico', lean: 0, appeal: { D: 1.5, R: 0.5, general: 1 }, regions: { Midwest: 1.5, South: 0.5 } },
      { id: 'nafta', label: 'Free trade with Mexico and Canada (NAFTA) means more exports', lean: 30, appeal: { D: -0.5, R: 1.5, general: 0 }, regions: { West: 1, South: 0.5 } } ] },
    { id: 'world', name: 'Foreign policy', weight: 0.5, salience: { NE: 1, South: 1.2, Midwest: 0.9, West: 1 }, options: [
      { id: 'leadership', label: 'Proven leadership: the Gulf War and a new world order', lean: 40, appeal: { D: -1, R: 2.5, general: 1 }, regions: { South: 1 } },
      { id: 'homefirst', label: 'The Cold War is over: bring the money home', lean: -20, appeal: { D: 1.5, R: -0.5, general: 0.5 }, regions: { Midwest: 0.5, NE: 0.5 } } ] },
  ],

  debateQuestions: {
    economy: 'Millions are out of work in a long recession. What will you do about jobs?',
    deficit: 'The deficit is about 300 billion dollars a year. Will you raise taxes to cut it?',
    health: 'Thirty-five million Americans have no health insurance. What would you do?',
    values: 'Should abortion stay legal, and what do you mean by family values?',
    trade: 'Should the United States sign a free-trade agreement with Mexico?',
    world: 'The Soviet Union is gone. How should America lead in the world now?',
  },

  candidates: [
    { id: 'clinton', stances: { economy: 'change', deficit: 'cutdeficit', health: 'universal', values: 'choice', trade: 'nafta', world: 'homefirst' }, name: 'Bill Clinton', party: 'D', home: 'AR', title: 'Governor of Arkansas', ideology: -10,
      ratings: { money: 70, charisma: 85, organization: 70, debate: 75 }, historicalExit: null },
    { id: 'tsongas', stances: { economy: 'change', deficit: 'cutdeficit', health: 'universal', values: 'choice', trade: 'nafta', world: 'homefirst' }, name: 'Paul Tsongas', party: 'D', home: 'MA', title: 'Former Senator from Massachusetts', ideology: -5,
      ratings: { money: 45, charisma: 35, organization: 45, debate: 55 }, historicalExit: '1992-03-19' },
    { id: 'brown92', stances: { economy: 'change', deficit: 'cutdeficit', health: 'universal', values: 'choice', trade: 'americafirst', world: 'homefirst' }, name: 'Jerry Brown', party: 'D', home: 'CA', title: 'Former Governor of California', ideology: -45, entryDate: '1991-10-21',
      ratings: { money: 25, charisma: 60, organization: 25, debate: 65 }, historicalExit: null },
    { id: 'harkin', stances: { economy: 'change', deficit: 'cutdeficit', health: 'universal', values: 'choice', trade: 'americafirst', world: 'homefirst' }, name: 'Tom Harkin', party: 'D', home: 'IA', title: 'U.S. Senator, Iowa', ideology: -55,
      ratings: { money: 40, charisma: 50, organization: 50, debate: 50 }, historicalExit: '1992-03-09' },
    { id: 'kerrey', stances: { economy: 'change', deficit: 'cutdeficit', health: 'universal', values: 'choice', trade: 'americafirst', world: 'homefirst' }, name: 'Bob Kerrey', party: 'D', home: 'NE', title: 'U.S. Senator, Nebraska', ideology: -20,
      ratings: { money: 45, charisma: 55, organization: 40, debate: 45 }, historicalExit: '1992-03-05' },
    { id: 'wilder', stances: { economy: 'change', deficit: 'cutdeficit', health: 'universal', values: 'choice', trade: 'nafta', world: 'homefirst' }, name: 'Douglas Wilder', party: 'D', home: 'VA', title: 'Governor of Virginia', ideology: -15,
      ratings: { money: 30, charisma: 45, organization: 30, debate: 45 }, historicalExit: '1992-01-08' },
    { id: 'bush92', stances: { economy: 'recovery', deficit: 'notaxes', health: 'market', values: 'family', trade: 'nafta', world: 'leadership' }, name: 'George H. W. Bush', party: 'R', home: 'TX', title: 'President of the United States', ideology: 30,
      ratings: { money: 90, charisma: 45, organization: 85, debate: 50 }, historicalExit: null },
    { id: 'buchanan', stances: { economy: 'recovery', deficit: 'notaxes', health: 'market', values: 'family', trade: 'americafirst', world: 'homefirst' }, name: 'Pat Buchanan', party: 'R', home: 'VA', title: 'Political commentator', ideology: 85, entryDate: '1991-12-10',
      ratings: { money: 40, charisma: 65, organization: 35, debate: 70 }, historicalExit: null },
  ],

  // Campaign staff. "with" = who they worked for in 1992; they start on that team.
  // Entries marked (game) are invented hires so every campaign has options. skill (1-5 stars) is a game estimate.
  staff: [
    { id: 'jcarville', skill: 5, name: 'James Carville', role: 'manager', with: 'clinton' },
    { id: 'sgreenberg', skill: 5, name: 'Stan Greenberg', role: 'pollster', with: 'clinton' },
    { id: 'mgrunwald', skill: 4, name: 'Mandy Grunwald', role: 'admaker', with: 'clinton' },
    { id: 'gsteph', skill: 4, name: 'George Stephanopoulos', role: 'press', with: 'clinton' },
    { id: 'remanuel', skill: 5, name: 'Rahm Emanuel', role: 'fundraiser', with: 'clinton' },
    { id: 'dwilhelm', skill: 4, name: 'David Wilhelm', role: 'organizer', with: 'clinton' },
    { id: 'fmalek', skill: 4, name: 'Fred Malek', role: 'manager', with: 'bush92' },
    { id: 'rteeter92', skill: 4, name: 'Robert Teeter', role: 'pollster', with: 'bush92' },
    { id: 'mmatalin', skill: 4, name: 'Mary Matalin', role: 'organizer', with: 'bush92' },
    { id: 'tclarke', skill: 3, name: 'Torie Clarke', role: 'press', with: 'bush92' },
    { id: 'rmosbacher92', skill: 5, name: 'Robert Mosbacher', role: 'fundraiser', with: 'bush92' },
    { id: 'bbuchanan', skill: 4, name: 'Bay Buchanan', role: 'manager', with: 'buchanan' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former network producer (game)', role: 'press' },
    { id: 'g-press2', skill: 2, name: 'A hometown newspaper editor (game)', role: 'press' },
    { id: 'g-pollster', skill: 2, name: 'A university pollster (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field organizer (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A church-network organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 2, name: 'A direct-mail fundraiser (game)', role: 'fundraiser' },
  ],

  // Endorsers. "real" says what they actually did in 1992; in the game anyone can win them.
  endorsers: [
    { id: 'cuomo92', name: 'Mario Cuomo', title: 'Governor of New York', party: 'D', home: 'NY', weight: 5, ideology: -40, real: 'Stayed out of the race, then nominated Clinton at the convention' },
    { id: 'richards', name: 'Ann Richards', title: 'Governor of Texas', party: 'D', home: 'TX', weight: 4, ideology: -20, real: 'Chaired the Democratic convention and backed Clinton' },
    { id: 'jackson92', name: 'Jesse Jackson', title: 'Civil rights leader', party: 'D', home: 'IL', weight: 5, ideology: -70, real: 'Backed Clinton in July, after their fight over Sister Souljah' },
    { id: 'kirkland92', name: 'Lane Kirkland', title: 'President of the AFL-CIO', party: 'D', home: 'NY', weight: 5, ideology: -40, real: 'The AFL-CIO stayed out of the primaries, then backed Clinton' },
    { id: 'reagan92', name: 'Ronald Reagan', title: 'Former President', party: 'R', home: 'CA', weight: 5, ideology: 55, real: 'Backed Bush and spoke on the first night of the convention' },
    { id: 'kemp92', name: 'Jack Kemp', title: 'Secretary of Housing and Urban Development', party: 'R', home: 'NY', weight: 3, ideology: 55, real: 'Backed Bush' },
    { id: 'dole92', name: 'Bob Dole', title: 'Senate Minority Leader', party: 'R', home: 'KS', weight: 4, ideology: 40, real: 'Backed Bush' },
    { id: 'robertson92', name: 'Pat Robertson', title: 'Founder of the Christian Coalition', party: 'R', home: 'VA', weight: 4, ideology: 85, real: 'Backed Bush and spoke at the convention' },
  ],

  // Ross Perot is in every 1992 game: a real independent who quit on July 16 and came back on October 1.
  // Play him yourself from the Independent button. byState is his real 1992 share in each state.
  thirdParty: [
    { id: 'perot-ind', from: 'perot-t', playable: 'perot92', name: 'Ross Perot', title: 'Texas businessman, running as an independent', home: 'TX', ideology: 10,
      share: 18.9, byState: { AL: 10.8, AK: 28.4, AZ: 23.8, AR: 10.4, CA: 20.6, CO: 23.3, CT: 21.6, DE: 20.4, DC: 4.2, FL: 19.8, GA: 13.3, HI: 14.2, ID: 27.0, IL: 16.6, IN: 19.8, IA: 18.7, KS: 27.0, KY: 13.7, LA: 11.8, ME: 30.4, MD: 14.2, MA: 22.7, MI: 19.3, MN: 24.0, MS: 8.7, MO: 21.7, MT: 26.1, NE: 23.6, NV: 26.2, NH: 22.6, NJ: 15.6, NM: 16.1, NY: 15.8, NC: 13.7, ND: 23.1, OH: 21.0, OK: 23.0, OR: 24.2, PA: 18.2, RI: 23.2, SC: 11.6, SD: 21.8, TN: 10.1, TX: 22.0, UT: 27.3, VT: 22.8, VA: 13.6, WA: 23.7, WV: 15.9, WI: 21.5, WY: 25.6 }, out: ['1992-07-16', '1992-10-01'], draws: { D: 0.5, R: 0.5 },
      debater: { stances: { economy: 'change', deficit: 'cutdeficit', health: 'market', values: 'choice', trade: 'americafirst', world: 'homefirst' }, ratings: { money: 99, charisma: 70, organization: 40, debate: 65 } },
      real: 'Won 18.9% of the national vote and no states',
      guide: 'A Texas billionaire who ran on cutting the deficit and stopping the free-trade deal with Mexico. He quit on July 16, came back on October 1, joined all three debates and won 18.9% of the vote, best in Maine and the West. He is out of the race between those dates here too.',
      guideHurts: 'He pulls about evenly from both sides.' },
  ],

  // Run as an independent: Ross Perot, who really did.
  independent: {
    ballotDeadline: '1992-08-31',
    candidates: [
      { id: 'perot92', name: 'Ross Perot', title: 'Texas billionaire, founder of EDS (ran in 1992)', home: 'TX', ideology: 10, baseShare: 21,
        stances: { economy: 'change', deficit: 'cutdeficit', health: 'market', values: 'choice', trade: 'americafirst', world: 'homefirst' },
        blurb: 'He built Electronic Data Systems into a fortune, paid to rescue his employees from Iran, and talks about the deficit with charts. On February 20 he tells Larry King he will run if volunteers get him on the ballot in all 50 states. By June he leads the polls.',
        strengths: 'Strengths: nearly unlimited money of his own, an army of volunteers, and a message about the deficit and jobs that both parties ignore. Weaknesses: no party, a thin skin, and in real life he quit in July.',
        realNote: 'He really ran: 18.9% of the vote and no states.',
        ratings: { money: 99, charisma: 70, organization: 40, debate: 60 } },
    ],
    vpShortlist: [
      { id: 'stockdale', debate: 20, name: 'James Stockdale', home: 'CA', ideology: 15, real: true },
      { id: 'ind-alvarez', debate: 55, name: 'Rep. Maria Alvarez (game)', home: 'NM', ideology: -10 },
      { id: 'ind-brandt', debate: 50, name: 'Carl Brandt, steel company chief (game)', home: 'OH', ideology: 15 },
    ],
  },

  // Year-specific text for the How to Play guide and FAQ.
  guide: {
    delegateRules: 'Democrats: delegates split by vote share everywhere, and you need at least 15% to win any. About 760 superdelegates, party leaders and elected officials, declare after the last primaries and lean hard toward whoever leads. Republicans: Bush took every delegate in several big states (modeled as winner-take-all); Illinois, New York and Pennsylvania elect delegates by district; elsewhere delegates split by vote share. Iowa Republicans canceled their caucus, so those delegates go to the convention uncommitted.',
    lateEntrants: 'Jerry Brown entered on October 21, 1991, and Pat Buchanan challenged Bush on December 10. Each gets six weeks to build support before low polls can push him out.',
    matching: 'Matching money started January 1, 1992. Every major candidate took it.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about 27.6 million',
    debatesIntro: 'two real Democratic debates (NBC in Washington in December 1991, and Chicago in March), a New Hampshire forum (game), no Republican debates (Bush never debated Buchanan), the three Bush–Clinton–Perot debates in St. Louis, Richmond and East Lansing, and the Gore–Quayle–Stockdale vice-presidential debate (Stockdale is not on stage in the game).',
    eventsSpan: '1991–92',
    whoseEvents: 'Play as Clinton and you face Gennifer Flowers, the draft letter and "I didn\'t inhale"; play as Bush and you face Tokyo, "Message: I care" and Hurricane Andrew; play as Perot and you decide whether to quit in July.',
    historyExample: 'Clinton finished second in New Hampshire and called himself "the Comeback Kid."',
    realMoment: 'Some debates include a choice that really happened. Play Bush in Richmond and you may be offered the moment he checked his watch.',
    realMomentHurts: 'History says keep your eyes on the voter.',
    historyRepeat: 'Tsongas or Brown can beat Clinton, Buchanan can embarrass or even beat Bush, and Perot can stay in all year.',
    whoFirst: 'Bill Clinton is the easiest start: charisma, money and a recession to run against. George Bush has the most money and organization but a bad economy. Ross Perot (Independent) has unlimited money. Paul Tsongas, Jerry Brown and Pat Buchanan are real challenges.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  // Real campaign-finance rules for 1992 (Federal Election Campaign Act as amended).
  // $27.62M primary limit: $10M plus inflation since 1974 (FEC). $55.24M general grant: FEC, August 21, 1992.
  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '1992-01-01', spendingLimit: 27620 },
    general: { publicGrant: 55240, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate at most $1,000 per election.',
      'In the primaries, the government matched individual contributions up to $250 each, up to about $13.8 million per candidate.',
      'Candidates taking matching funds could spend about $27.6 million in the primaries.',
      'Each major-party nominee received $55.24 million in public funds for the general election and could not raise private money for their campaign.',
      'Independents like Ross Perot got no public money and could spend as much of their own as they wanted. Perot spent about $60 million of his.',
      'About 760 Democratic superdelegates (party leaders and elected officials) went to the convention unpledged.',
    ],
  },

  // Democrats: Clinton's real finalists. Republicans: Bush kept Quayle; the others are for a Buchanan ticket (game).
  vpShortlist: {
    D: [
      { id: 'gore92', debate: 65, name: 'Al Gore', home: 'TN', ideology: -10 },
      { id: 'lhamilton92', debate: 55, name: 'Lee Hamilton', home: 'IN', ideology: -15 },
      { id: 'bgraham', debate: 50, name: 'Bob Graham', home: 'FL', ideology: -10 },
      { id: 'wofford', debate: 50, name: 'Harris Wofford', home: 'PA', ideology: -35 },
      { id: 'kerreyVp', debate: 45, name: 'Bob Kerrey', home: 'NE', ideology: -20 },
    ],
    R: [
      { id: 'quayle92', debate: 35, name: 'Dan Quayle', home: 'IN', ideology: 55, keepWith: 'bush92' },
      { id: 'kempVp92', debate: 55, name: 'Jack Kemp (game)', home: 'NY', ideology: 55 },
      { id: 'campbell', debate: 50, name: 'Carroll Campbell (game)', home: 'SC', ideology: 50 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -23, 'South'), S('AK', 'Alaska', 3, -25, 'West'), S('AZ', 'Arizona', 8, -18, 'West'),
    S('AR', 'Arkansas', 6, 0, 'South'), S('CA', 'California', 54, -3, 'West'), S('CO', 'Colorado', 8, -12, 'West'),
    S('CT', 'Connecticut', 8, -10, 'NE'), S('DE', 'Delaware', 3, -8, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 25, -18, 'South'), S('GA', 'Georgia', 13, -15, 'South'), S('HI', 'Hawaii', 4, -5, 'West'),
    S('ID', 'Idaho', 4, -30, 'West'), S('IL', 'Illinois', 22, -2, 'Midwest'), S('IN', 'Indiana', 12, -22, 'Midwest'),
    S('IA', 'Iowa', 7, -10, 'Midwest'), S('KS', 'Kansas', 6, -21, 'Midwest'), S('KY', 'Kentucky', 8, -13, 'South'),
    S('LA', 'Louisiana', 9, -11, 'South'), S('ME', 'Maine', 4, -8, 'NE'), S('MD', 'Maryland', 10, -2, 'NE'),
    S('MA', 'Massachusetts', 12, 3, 'NE'), S('MI', 'Michigan', 18, -9, 'Midwest'), S('MN', 'Minnesota', 10, -4, 'Midwest'),
    S('MS', 'Mississippi', 7, -25, 'South'), S('MO', 'Missouri', 11, -6, 'Midwest'), S('MT', 'Montana', 3, -13, 'West'),
    S('NE', 'Nebraska', 5, -33, 'Midwest'), S('NV', 'Nevada', 4, -13, 'West'), S('NH', 'New Hampshire', 4, -15, 'NE'),
    S('NJ', 'New Jersey', 15, -14, 'NE'), S('NM', 'New Mexico', 5, -7, 'West'), S('NY', 'New York', 33, 0, 'NE'),
    S('NC', 'North Carolina', 14, -17, 'South'), S('ND', 'North Dakota', 3, -28, 'Midwest'), S('OH', 'Ohio', 21, -14, 'Midwest'),
    S('OK', 'Oklahoma', 8, -25, 'South'), S('OR', 'Oregon', 7, -6, 'West'), S('PA', 'Pennsylvania', 23, -7, 'NE'),
    S('RI', 'Rhode Island', 4, 2, 'NE'), S('SC', 'South Carolina', 8, -24, 'South'), S('SD', 'South Dakota', 3, -20, 'Midwest'),
    S('TN', 'Tennessee', 11, -11, 'South'), S('TX', 'Texas', 32, -17, 'South'), S('UT', 'Utah', 5, -35, 'West'),
    S('VT', 'Vermont', 3, 0, 'NE'), S('VA', 'Virginia', 13, -20, 'South'), S('WA', 'Washington', 11, -5, 'West'),
    S('WV', 'West Virginia', 5, -3, 'South'), S('WI', 'Wisconsin', 11, -12, 'Midwest'), S('WY', 'Wyoming', 3, -22, 'West')
  ],

  calendar: [
    C('1992-02-10', 'IA', 'D', 49, 'caucus'), C('1992-02-18', 'NH', 'D', 18, 'primary'), C('1992-02-22', 'ME', 'D', 24, 'caucus'),
    C('1992-02-25', 'SD', 'D', 15, 'primary'), C('1992-03-03', 'CO', 'D', 47, 'primary'), C('1992-03-03', 'GA', 'D', 76, 'primary'),
    C('1992-03-03', 'ID', 'D', 18, 'caucus'), C('1992-03-03', 'MD', 'D', 67, 'primary'), C('1992-03-03', 'MN', 'D', 92, 'caucus'),
    C('1992-03-03', 'UT', 'D', 23, 'caucus'), C('1992-03-03', 'WA', 'D', 72, 'caucus'), C('1992-03-07', 'AZ', 'D', 41, 'caucus'),
    C('1992-03-07', 'SC', 'D', 43, 'primary'), C('1992-03-07', 'WY', 'D', 11, 'caucus'), C('1992-03-08', 'NV', 'D', 17, 'caucus'),
    C('1992-03-10', 'DE', 'D', 14, 'caucus'), C('1992-03-10', 'FL', 'D', 148, 'primary'), C('1992-03-10', 'HI', 'D', 20, 'caucus'),
    C('1992-03-10', 'LA', 'D', 60, 'primary'), C('1992-03-10', 'MA', 'D', 94, 'primary'), C('1992-03-10', 'MO', 'D', 92, 'caucus'),
    C('1992-03-10', 'MS', 'D', 39, 'primary'), C('1992-03-10', 'OK', 'D', 45, 'primary'), C('1992-03-10', 'RI', 'D', 22, 'primary'),
    C('1992-03-10', 'TN', 'D', 68, 'primary'), C('1992-03-10', 'TX', 'D', 196, 'primary'), C('1992-03-17', 'IL', 'D', 164, 'primary'),
    C('1992-03-17', 'MI', 'D', 131, 'primary'), C('1992-03-19', 'ND', 'D', 14, 'caucus'), C('1992-03-24', 'CT', 'D', 53, 'primary'),
    C('1992-03-31', 'VT', 'D', 15, 'caucus'), C('1992-04-02', 'AK', 'D', 13, 'caucus'), C('1992-04-05', 'PR', 'D', 51, 'primary'),
    C('1992-04-07', 'KS', 'D', 36, 'primary'), C('1992-04-07', 'NY', 'D', 244, 'primary'), C('1992-04-07', 'WI', 'D', 82, 'primary'),
    C('1992-04-11', 'VA', 'D', 78, 'caucus'), C('1992-04-28', 'PA', 'D', 169, 'primary'), C('1992-05-05', 'DC', 'D', 17, 'primary'),
    C('1992-05-05', 'IN', 'D', 77, 'primary'), C('1992-05-05', 'NC', 'D', 84, 'primary'), C('1992-05-12', 'NE', 'D', 25, 'primary'),
    C('1992-05-12', 'WV', 'D', 31, 'primary'), C('1992-05-19', 'OR', 'D', 47, 'primary'), C('1992-05-26', 'AR', 'D', 36, 'primary'),
    C('1992-05-26', 'KY', 'D', 52, 'primary'), C('1992-06-02', 'AL', 'D', 55, 'primary'), C('1992-06-02', 'CA', 'D', 348, 'primary'),
    C('1992-06-02', 'MT', 'D', 16, 'primary'), C('1992-06-02', 'NJ', 'D', 105, 'primary'), C('1992-06-02', 'NM', 'D', 25, 'primary'),
    C('1992-06-02', 'OH', 'D', 151, 'primary'),
    C('1992-02-10', 'IA', 'R', 29, 'caucus', 'uncommitted'), C('1992-02-18', 'NH', 'R', 23, 'primary'), C('1992-02-23', 'ME', 'R', 17, 'caucus'),
    C('1992-02-25', 'SD', 'R', 22, 'primary'), C('1992-03-03', 'CO', 'R', 37, 'primary'), C('1992-03-03', 'GA', 'R', 52, 'primary', 'wta'),
    C('1992-03-03', 'MD', 'R', 42, 'primary', 'wta'), C('1992-03-03', 'UT', 'R', 20, 'caucus'), C('1992-03-07', 'AZ', 'R', 26, 'caucus'),
    C('1992-03-07', 'SC', 'R', 36, 'primary', 'wta'), C('1992-03-07', 'WY', 'R', 14, 'caucus'), C('1992-03-08', 'NV', 'R', 16, 'caucus'),
    C('1992-03-10', 'FL', 'R', 99, 'primary', 'wta'), C('1992-03-10', 'HI', 'R', 11, 'caucus'), C('1992-03-10', 'LA', 'R', 41, 'primary'),
    C('1992-03-10', 'MA', 'R', 40, 'primary'), C('1992-03-10', 'MO', 'R', 37, 'caucus'), C('1992-03-10', 'MS', 'R', 34, 'primary'),
    C('1992-03-10', 'OK', 'R', 38, 'primary'), C('1992-03-10', 'RI', 'R', 16, 'primary'), C('1992-03-10', 'TN', 'R', 49, 'primary'),
    C('1992-03-10', 'TX', 'R', 124, 'primary', 'wta'), C('1992-03-17', 'IL', 'R', 88, 'primary', 'district'), C('1992-03-17', 'MI', 'R', 74, 'primary'),
    C('1992-03-24', 'CT', 'R', 38, 'primary'), C('1992-03-31', 'VT', 'R', 13, 'caucus'), C('1992-04-02', 'AK', 'R', 15, 'caucus'),
    C('1992-04-05', 'PR', 'R', 20, 'primary'), C('1992-04-07', 'KS', 'R', 31, 'primary'), C('1992-04-07', 'MN', 'R', 34, 'primary'),
    C('1992-04-07', 'NY', 'R', 103, 'primary', 'district'), C('1992-04-07', 'WI', 'R', 37, 'primary'), C('1992-04-11', 'VA', 'R', 39, 'caucus'),
    C('1992-04-28', 'PA', 'R', 92, 'primary', 'district'), C('1992-05-05', 'DC', 'R', 13, 'primary'), C('1992-05-05', 'DE', 'R', 20, 'caucus'),
    C('1992-05-05', 'IN', 'R', 52, 'primary'), C('1992-05-05', 'NC', 'R', 59, 'primary'), C('1992-05-12', 'NE', 'R', 27, 'primary'),
    C('1992-05-12', 'WV', 'R', 19, 'primary'), C('1992-05-19', 'OR', 'R', 25, 'primary'), C('1992-05-19', 'WA', 'R', 37, 'primary'),
    C('1992-05-26', 'AR', 'R', 31, 'primary'), C('1992-05-26', 'ID', 'R', 23, 'primary'), C('1992-05-26', 'KY', 'R', 38, 'primary'),
    C('1992-06-02', 'AL', 'R', 41, 'primary'), C('1992-06-02', 'CA', 'R', 203, 'primary', 'wta'), C('1992-06-02', 'MT', 'R', 20, 'primary'),
    C('1992-06-02', 'ND', 'R', 20, 'primary'), C('1992-06-02', 'NJ', 'R', 63, 'primary'), C('1992-06-02', 'NM', 'R', 27, 'primary'),
    C('1992-06-02', 'OH', 'R', 85, 'primary')
  ],

  debates: [
    { date: '1991-12-15', phase: 'primary', party: 'D', title: 'NBC debate, Washington', topics: ['economy', 'health', 'trade', 'deficit'],
      note: 'All six Democrats on one stage, a month after the party\'s big names decided not to run.' },
    { date: '1992-02-16', phase: 'primary', party: 'D', title: 'New Hampshire forum (game)', topics: ['economy', 'deficit', 'health', 'world'] },
    { date: '1992-03-15', phase: 'primary', party: 'D', title: 'Chicago debate', topics: ['economy', 'trade', 'health', 'values'],
      note: 'Two days before Illinois and Michigan. Jerry Brown attacked Clinton over his wife\'s law firm, and Clinton told him he ought to be ashamed.' },
    { date: '1992-10-11', phase: 'general', title: 'Bush–Clinton–Perot debate, St. Louis', topics: ['economy', 'deficit', 'world', 'values'], independents: ['perot-t'],
      note: 'At Washington University. The first presidential debate with three candidates on stage.' },
    { date: '1992-10-13', phase: 'vp', title: 'Gore–Quayle–Stockdale debate, Atlanta', topics: ['economy', 'health', 'values'] },
    { date: '1992-10-15', phase: 'general', title: 'Town hall debate, Richmond', topics: ['economy', 'deficit', 'health', 'trade'], independents: ['perot-t'],
      note: 'The first town hall presidential debate, at the University of Richmond.',
      traps: [{ who: 'bush92', issue: 'deficit', label: 'Glance at your watch while a voter asks how the national debt affected you', points: -8,
        feedback: 'Bush checked his watch on camera, then struggled with the question. It became the image of the night. It really happened.' }] },
    { date: '1992-10-19', phase: 'general', title: 'Bush–Clinton–Perot debate, East Lansing', topics: ['economy', 'trade', 'deficit', 'world'], independents: ['perot-t'],
      note: 'At Michigan State University, the last debate.' },
  ],

  // Real events. "real" says what the real candidates did.
  events: [
    { id: 'bush-tokyo', date: '1992-01-08', target: 'bush92', title: 'Sick in Tokyo',
      text: 'You are in Japan pushing for trade deals for American carmakers. At the state dinner you collapse, sick, onto the prime minister.',
      choices: [
        { label: 'Joke about it the next day and finish the trip', effects: { momentum: -1 } },
        { label: 'Cut the trip short and come home', effects: { momentum: -2 } },
      ],
      real: [{ who: 'bush92', choice: 0, text: 'Bush vomited and fainted at the dinner on January 8, 1992. He joked about it and finished the trip, but the footage ran everywhere.' }] },
    { id: 'message-i-care', date: '1992-01-15', target: 'bush92', title: '"Message: I care"',
      text: 'At a town hall in New Hampshire, where unemployment is high, voters want to know you understand how bad things are.',
      choices: [
        { label: 'Read your staff\'s note aloud: "Message: I care"', effects: { momentum: -2 } },
        { label: 'Announce longer jobless benefits on the spot', effects: { momentum: 1, money: -200 } },
      ],
      real: [{ who: 'bush92', choice: 0, text: 'In Exeter in January 1992, Bush said "Message: I care," apparently reading a cue from his staff. It was mocked for months.' }] },
    { id: 'flowers', date: '1992-01-23', target: 'clinton', title: 'Gennifer Flowers',
      text: 'A supermarket tabloid publishes a woman\'s claim that she had a 12-year affair with you. The New Hampshire primary is four weeks away.',
      choices: [
        { label: 'Go on 60 Minutes after the Super Bowl with your wife', effects: { momentum: -1 } },
        { label: 'Deny it and refuse to discuss it', effects: { momentum: -3 } },
      ],
      real: [{ who: 'clinton', choice: 0, text: 'The Star ran the story on January 23. On January 26 the Clintons went on 60 Minutes after the Super Bowl; he admitted "causing pain in my marriage" and his poll numbers held.' }] },
    { id: 'draft', date: '1992-02-06', target: 'clinton', title: 'The draft',
      text: 'The Wall Street Journal reports on how you avoided the draft in 1969. Now a 1969 letter of yours, thanking an ROTC colonel for "saving me from the draft," is about to come out.',
      choices: [
        { label: 'Release the whole letter yourself and explain it', effects: { momentum: -1 } },
        { label: 'Say you never got special treatment and leave it there', effects: { momentum: -2 } },
      ],
      real: [{ who: 'clinton', choice: 0, text: 'When ABC News got the letter, Clinton\'s campaign released it in full the week before New Hampshire. He fell behind Tsongas there.' }] },
    { id: 'comeback-kid', date: '1992-02-18', target: 'clinton', title: 'The Comeback Kid',
      text: 'New Hampshire votes today. After the Flowers story and the draft letter, finishing second would count as a win, if you can sell it.',
      choices: [
        { label: 'Go on TV before the results and call yourself "the Comeback Kid"', effects: { momentum: 2 } },
        { label: 'Wait for the results and congratulate the winner', effects: {} },
      ],
      real: [{ who: 'clinton', choice: 0, text: 'Clinton finished second to Tsongas with about a quarter of the vote and spoke before the results were in, calling himself "the Comeback Kid." The name stuck.' }] },
    { id: 'lips-mistake', date: '1992-03-03', target: 'bush92', title: 'Was it a mistake?',
      text: 'Buchanan won 37% in New Hampshire by running against your broken "read my lips" pledge. A reporter asks whether the 1990 budget deal that raised taxes was a mistake.',
      choices: [
        { label: 'Say yes, the tax deal was a mistake', effects: { momentum: 1 } },
        { label: 'Defend the deal: it cut the deficit', effects: { momentum: -1, org: 2 } },
      ],
      real: [{ who: 'bush92', choice: 0, text: 'In March 1992 Bush called the 1990 budget deal a mistake. Critics said it only reminded voters he had broken the pledge.' }] },
    { id: 'inhale', date: '1992-03-29', target: 'clinton', title: '"I didn\'t inhale"',
      text: 'At a New York TV forum, you are asked whether you ever broke drug laws.',
      choices: [
        { label: 'Say you tried marijuana in England once but "didn\'t inhale"', effects: { momentum: -2 } },
        { label: 'Admit it plainly and move on', effects: { momentum: -1 } },
      ],
      real: [{ who: 'clinton', choice: 0, text: 'On March 29, 1992, Clinton said he had tried marijuana at Oxford but "didn\'t inhale." It became a national punch line.' }] },
    { id: 'la-riots', date: '1992-04-30', target: 'both', title: 'Los Angeles burns',
      text: 'Riots break out in Los Angeles after four police officers are acquitted in the beating of Rodney King. Dozens are killed.',
      choices: [
        { label: 'Go to Los Angeles and talk about jobs and the cities', effects: { momentum: 1, money: -100 } },
        { label: 'Talk about law and order from where you are', effects: { momentum: 1 } },
      ],
      real: [{ who: 'bush92', choice: 1, text: 'Bush gave a national address on May 1 promising to restore order, sent federal troops, and toured the city a week later.' },
        { who: 'clinton', choice: 0, text: 'Clinton toured the damage in early May and blamed years of neglect of the cities.' }] },
    { id: 'arsenio', date: '1992-06-03', target: 'clinton', title: 'The Arsenio Hall Show',
      text: 'You have the delegates, but polls put you third behind Bush and Perot. A late-night host invites you on.',
      choices: [
        { label: 'Wear sunglasses and play "Heartbreak Hotel" on the saxophone', effects: { momentum: 2 } },
        { label: 'Stick to the Sunday news shows', effects: {} },
      ],
      real: [{ who: 'clinton', choice: 0, text: 'The day after he clinched the nomination, Clinton played "Heartbreak Hotel" on the saxophone on Arsenio Hall. Younger voters took notice.' }] },
    { id: 'souljah', date: '1992-06-13', target: 'clinton', title: 'Sister Souljah',
      text: 'You are speaking to Jesse Jackson\'s Rainbow Coalition. The night before, the rapper Sister Souljah spoke here; weeks ago she was quoted making remarks about killing white people.',
      choices: [
        { label: 'Condemn her remarks, right in front of Jackson', effects: { momentum: 2, org: -2 } },
        { label: 'Leave it alone and give your speech', effects: {} },
      ],
      real: [{ who: 'clinton', choice: 0, text: 'Clinton criticized her remarks on June 13. Jackson was furious, but many swing voters saw a Democrat willing to stand up to his own side.' }] },
    { id: 'perot-quits', date: '1992-07-16', target: 'both', unlessPlayer: 'perot92', title: 'Perot quits',
      text: 'Ross Perot, who led the polls in June, drops out on Larry King Live. Millions of his voters are up for grabs.',
      choices: [
        { label: 'Court his voters: talk about the deficit', effects: { momentum: 1, money: -200 } },
        { label: 'Let them come to you', effects: {} },
      ],
      real: [{ who: 'clinton', choice: 0, text: 'Perot quit on the last day of the Democratic convention, saying the party had "revitalized" itself. Clinton jumped in the polls and welcomed his voters.' },
        { who: 'bush92', choice: 1, text: 'Bush mostly waited for Perot\'s voters to come home. Many went to Clinton instead.' }] },
    { id: 'bus-tour', date: '1992-07-17', target: 'D', requiresVp: 'gore92', title: 'The bus tour',
      text: 'The convention is over. Your running mate suggests skipping the planes and taking a bus through the small towns of the Midwest.',
      choices: [
        { label: 'Get on the bus with the Gores', effects: { momentum: 2, money: -300 } },
        { label: 'Fly to big-city rallies', effects: {} },
      ],
      real: [{ who: 'clinton', choice: 0, text: 'The Clintons and Gores left New York by bus on July 17 and drew big crowds across Pennsylvania, Ohio and the Midwest.' }] },
    { id: 'baker', date: '1992-08-13', target: 'bush92', title: 'Call in James Baker',
      text: 'You trail by double digits. Your old friend, Secretary of State James Baker, could leave the State Department to run your campaign.',
      choices: [
        { label: 'Bring Baker over to run the campaign', effects: { org: 5, momentum: 1 } },
        { label: 'Keep your team and keep Baker at State', effects: {} },
      ],
      real: [{ who: 'bush92', choice: 0, text: 'Baker left the State Department in August 1992 to become White House chief of staff and run the campaign.' }] },
    { id: 'culture-war', date: '1992-08-17', target: 'bush92', title: 'Buchanan\'s convention speech',
      text: 'Pat Buchanan has endorsed you. He wants a prime-time speech on the first night of the convention.',
      choices: [
        { label: 'Give him prime time', effects: { momentum: 1, nationalShift: -1 } },
        { label: 'Keep him off prime time', effects: { org: -2 } },
      ],
      real: [{ who: 'bush92', choice: 0, text: 'Buchanan spoke the first night and declared a "cultural war" for the soul of America. Many moderate voters were turned off.' }] },
    { id: 'andrew', date: '1992-08-24', target: 'bush92', title: 'Hurricane Andrew',
      text: 'Hurricane Andrew levels much of South Florida. Hundreds of thousands are homeless, and local officials are begging for help.',
      choices: [
        { label: 'Send the military in right away', effects: { momentum: 1, nationalShift: 1 } },
        { label: 'Let FEMA and the state lead for now', effects: { momentum: -2 } },
      ],
      real: [{ who: 'bush92', choice: 1, text: 'Help was slow. After Miami-Dade\'s emergency director asked on TV, "Where in the hell is the cavalry?", Bush sent about 20,000 troops.' }] },
    { id: 'weinberger', date: '1992-10-30', target: 'bush92', title: 'The Weinberger indictment',
      text: 'Four days before the election, the Iran-Contra prosecutor files new charges against former Defense Secretary Caspar Weinberger. A note in the filing suggests you knew more about the arms-for-hostages deals than you said.',
      choices: [
        { label: 'Say you have told the truth and move on', effects: { momentum: -1 } },
        { label: 'Attack the prosecutor as political', effects: { momentum: -2 } },
      ],
      real: [{ who: 'bush92', choice: 0, text: 'The new indictment came on October 30, 1992, and stalled Bush\'s late comeback. He pardoned Weinberger that December.' }] },

    // Ross Perot events (only when you run as him).
    { id: 'perot-larryking', date: '1992-02-20', target: 'perot92', title: 'On Larry King Live',
      text: 'Larry King asks whether you will run for president.',
      choices: [
        { label: '"If you\'re that serious, put me on the ballot in all 50 states"', effects: { momentum: 3, org: 5 } },
        { label: 'Announce a normal campaign with paid staff', effects: { momentum: 1, money: -1000 } },
      ],
      real: [{ who: 'perot92', choice: 0, text: 'On February 20, 1992, Perot said he would run if ordinary people got him on the ballot in all 50 states. Volunteers flooded his phone lines.' }] },
    { id: 'perot-stockdale', date: '1992-03-30', target: 'perot92', title: 'A placeholder running mate',
      text: 'Some states need a running mate on the petition. Your old friend Admiral James Stockdale, a Vietnam prisoner of war, could fill in.',
      choices: [
        { label: 'Name Stockdale for now', effects: { org: 2 } },
        { label: 'Wait until you find the right person', effects: { org: -2 } },
      ],
      real: [{ who: 'perot92', choice: 0, text: 'Perot named Stockdale as an interim running mate in late March. He never replaced him.' }] },
    { id: 'perot-pros', date: '1992-06-03', target: 'perot92', title: 'Hire the pros',
      text: 'You lead the national polls. Two famous campaign managers, Republican Ed Rollins and Democrat Hamilton Jordan, offer to run things.',
      choices: [
        { label: 'Hire them both', effects: { org: 6, money: -500 } },
        { label: 'Stay a volunteer campaign', effects: { momentum: 1 } },
      ],
      real: [{ who: 'perot92', choice: 0, text: 'Perot hired Rollins and Jordan in early June, then ignored their advice. Rollins quit on July 15.' }] },
    { id: 'perot-quit', date: '1992-07-16', target: 'perot92', title: 'Quit the race?',
      text: 'Your polls are falling, your managers are fighting, and the Democrats just had a strong convention. You could drop out tonight on Larry King, saying you don\'t want a three-way race thrown to the House.',
      choices: [
        { label: 'Stay in and fight', effects: { momentum: 1 } },
        { label: 'Quit for now (you can come back in the fall)', effects: { momentum: -6, nationalShift: -8 } },
      ],
      real: [{ who: 'perot92', choice: 1, text: 'Perot quit on July 16, saying he did not want the election to go to the House. Many volunteers felt betrayed. He re-entered on October 1.' }] },
    { id: 'perot-charts', date: '1992-10-06', target: 'perot92', title: 'Charts on prime time',
      text: 'You could buy a half hour of network TV and just talk to the country about the deficit, with charts and a pointer.',
      choices: [
        { label: 'Buy the half hour', effects: { momentum: 2, money: -2000, nationalShift: 2 } },
        { label: 'Run regular 30-second ads', effects: { money: -1000, nationalShift: 1 } },
      ],
      real: [{ who: 'perot92', choice: 0, text: 'Perot\'s first half-hour show aired October 6 and drew 16.5 million viewers, more than some baseball playoff games.' }] },
    { id: 'perot-wedding', date: '1992-10-25', target: 'perot92', title: 'Why you really quit',
      text: '60 Minutes asks why you quit in July.',
      choices: [
        { label: 'Say Republican operatives planned to disrupt your daughter\'s wedding', effects: { momentum: -2 } },
        { label: 'Say you made a mistake and talk about the deficit', effects: { momentum: 1 } },
      ],
      real: [{ who: 'perot92', choice: 0, text: 'Perot told 60 Minutes that Republican dirty tricks against his daughter\'s wedding made him quit. He offered no proof, and his support slipped in the last week.' }] },
  ],
};
