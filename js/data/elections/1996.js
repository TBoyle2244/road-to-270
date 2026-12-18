// 1996 presidential election.
// Sources: Wikipedia "1996 Republican Party presidential primaries" (calendar, delegates, candidate dates, results),
// "1996 United States presidential election" (state results, debates, Clinton's 4,277 convention votes and 12 not
// voting); FEC 1996 presidential spending limits ($30.91 million primary limit, $61.82 million general grant);
// Voter News Service exit poll, November 5, 1996 (the one issue that mattered most). Electoral votes follow the 1990 census.
// Republicans: 1,975 delegates, 988 to win. Where the source table lists no delegate count, counts are the 1992 counts
// scaled to that total (game estimates). Bush-era winner-take-all states are kept winner-take-all (simplified).
// Democrats: Clinton ran with token opposition, so the Democratic calendar is simplified: the Republican dates and the
// 1992 Democratic delegate counts (game), with superdelegates making up the 4,289.
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 1996
// Clinton-minus-Dole margin with the nominees' home-state and regional pull removed, shifted 13 points toward Dole
// (the game already gives Clinton his charisma edge; Dole led Clinton in early 1995 polls).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1996,
  startDate: '1995-10-02',
  electionDay: '1996-11-05',
  conventions: { D: '1996-08-26', R: '1996-08-12' },
  houseControl: 'R',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 2145, R: 988 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are elected directly in each congressional district, so a strong statewide win brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },
  superdelegates: { D: { count: 759, date: '1996-06-05' } },

  realNominees: { D: { name: 'Bill Clinton', vp: 'Al Gore' }, R: { name: 'Bob Dole', vp: 'Jack Kemp' } },
  realWinners: { AL: 'R', AK: 'R', AZ: 'D', AR: 'D', CA: 'D', CO: 'R', CT: 'D', DE: 'D', DC: 'D', FL: 'D', GA: 'R', HI: 'D', ID: 'R', IL: 'D', IN: 'R', IA: 'D', KS: 'R', KY: 'D', LA: 'D', ME: 'D', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'R', MO: 'D', MT: 'R', NE: 'R', NV: 'D', NH: 'D', NJ: 'D', NM: 'D', NY: 'D', NC: 'R', ND: 'R', OH: 'D', OK: 'R', OR: 'D', PA: 'D', RI: 'D', SC: 'R', SD: 'R', TN: 'D', TX: 'R', UT: 'R', VT: 'D', VA: 'R', WA: 'D', WV: 'D', WI: 'D', WY: 'R' },
  historicalResult: 'In real life, President Bill Clinton beat Bob Dole 379 to 159 electoral votes, 49.2% to 40.7%. Ross Perot, now the Reform Party nominee, won 8.4% and no states.',
  blurb: 'A year after Republicans swept Congress, President Clinton looked beaten. Now Speaker Newt Gingrich and the President are fighting over the budget, and the government is about to shut down. Senate Majority Leader Bob Dole leads a crowded Republican field: Pat Buchanan, publisher Steve Forbes with his flat tax, Lamar Alexander in a plaid shirt, Phil Gramm and his war chest. And the most popular man in America, retired General Colin Powell, is deciding whether to run.',

  // Issue weights: the one issue that mattered most to voters, national exit poll of November 5, 1996: economy and
  // jobs 26%, Medicare and Social Security 18%, education 15%, the deficit 15%, taxes 14%, crime and drugs 8%,
  // foreign policy 5%. The deficit and taxes are one issue here. Welfare reform was not on the list; its weight is a game estimate.
  // Appeal numbers and the regional numbers (salience) are game estimates.
  issueSource: 'national exit poll, November 1996',
  issues: [
    { id: 'economy', name: 'Jobs and the economy', weight: 1.4, salience: { NE: 1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'bridge', label: 'Stay the course: a growing economy and a bridge to the 21st century', lean: -15, appeal: { D: 2, R: -1, general: 1.5 }, regions: { NE: 0.5, West: 1 } },
      { id: 'growth', label: 'The economy can grow faster: cut taxes and regulation', lean: 40, appeal: { D: -1.5, R: 2.5, general: 0.5 }, regions: { South: 1, Midwest: 0.5 } } ] },
    { id: 'taxes', name: 'Taxes and the deficit', weight: 1.4, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1.1 }, options: [
      { id: 'taxcut', label: 'A 15% tax cut for everyone', lean: 45, appeal: { D: -1, R: 3, general: 0.5 }, regions: { South: 1, West: 0.5 } },
      { id: 'balance', label: 'Balance the budget first, with small targeted tax cuts', lean: -10, appeal: { D: 1.5, R: 0, general: 1 }, regions: { NE: 0.5, Midwest: 0.5 } } ] },
    { id: 'medicare', name: 'Medicare and Social Security', weight: 1.0, salience: { NE: 1.1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'protect', label: 'Protect Medicare from Republican cuts', lean: -35, appeal: { D: 2.5, R: -1, general: 1.5 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'reform', label: 'Slow Medicare\'s growth to save it from going broke', lean: 40, appeal: { D: -1.5, R: 2, general: -1 }, regions: { West: 0.5 } } ] },
    { id: 'education', name: 'Education', weight: 0.9, salience: { NE: 1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'schools', label: 'Tuition tax credits, school uniforms and more money for schools', lean: -25, appeal: { D: 2, R: -0.5, general: 1 }, regions: { West: 0.5 } },
      { id: 'choice', label: 'School choice and abolish the Education Department', lean: 50, appeal: { D: -1.5, R: 2.5, general: -0.5 }, regions: { South: 1 } } ] },
    { id: 'crime', name: 'Crime and drugs', weight: 0.6, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'cops', label: '100,000 new police and the assault weapons ban', lean: -20, appeal: { D: 2, R: -1, general: 1 }, regions: { NE: 1 } },
      { id: 'getTough', label: 'Get tough: Clinton is soft on drugs', lean: 45, appeal: { D: -0.5, R: 2.5, general: 0.5 }, regions: { South: 1 } } ] },
    { id: 'welfare', name: 'Welfare reform', weight: 0.5, salience: { NE: 0.9, South: 1.2, Midwest: 1, West: 0.9 }, options: [
      { id: 'endwelfare', label: 'End welfare as we know it: work requirements and time limits', lean: 20, appeal: { D: 0, R: 2, general: 1.5 }, regions: { South: 1, Midwest: 0.5 } },
      { id: 'safetynet', label: 'Keep the safety net for poor children', lean: -45, appeal: { D: 2, R: -2, general: -0.5 }, regions: { NE: 1 } } ] },
  ],

  debateQuestions: {
    economy: 'Are Americans better off than they were four years ago?',
    taxes: 'Can the country afford a 15 percent tax cut and still balance the budget?',
    medicare: 'Medicare\'s trust fund is running out. How will you save it?',
    education: 'What would you do for public schools?',
    crime: 'Teenage drug use is rising again. Whose fault is that, and what would you do?',
    welfare: 'Should welfare have work requirements and time limits?',
  },

  candidates: [
    { id: 'clinton96', stances: { economy: 'bridge', taxes: 'balance', medicare: 'protect', education: 'schools', crime: 'cops', welfare: 'endwelfare' }, name: 'Bill Clinton', party: 'D', home: 'AR', title: 'President of the United States', ideology: -10, incumbent: true,
      ratings: { money: 90, charisma: 85, organization: 85, debate: 75 }, historicalExit: null },
    { id: 'dole96', stances: { economy: 'growth', taxes: 'taxcut', medicare: 'reform', education: 'choice', crime: 'getTough', welfare: 'endwelfare' }, name: 'Bob Dole', party: 'R', home: 'KS', title: 'Senate Majority Leader', ideology: 40,
      ratings: { money: 85, charisma: 40, organization: 85, debate: 45 }, historicalExit: null },
    { id: 'buchanan96', stances: { economy: 'growth', taxes: 'taxcut', medicare: 'reform', education: 'choice', crime: 'getTough', welfare: 'endwelfare' }, name: 'Pat Buchanan', party: 'R', home: 'VA', title: 'Political commentator', ideology: 85,
      ratings: { money: 40, charisma: 65, organization: 40, debate: 70 }, historicalExit: null },
    { id: 'forbes', stances: { economy: 'growth', taxes: 'taxcut', medicare: 'reform', education: 'choice', crime: 'getTough', welfare: 'endwelfare' }, name: 'Steve Forbes', party: 'R', home: 'NJ', title: 'Publisher of Forbes magazine', ideology: 50, noMatching: true,
      ratings: { money: 95, charisma: 40, organization: 40, debate: 50 }, historicalExit: '1996-03-14' },
    { id: 'alexander', stances: { economy: 'growth', taxes: 'taxcut', medicare: 'reform', education: 'choice', crime: 'getTough', welfare: 'endwelfare' }, name: 'Lamar Alexander', party: 'R', home: 'TN', title: 'Former Governor of Tennessee', ideology: 30,
      ratings: { money: 55, charisma: 55, organization: 55, debate: 55 }, historicalExit: '1996-03-09' },
    { id: 'gramm', stances: { economy: 'growth', taxes: 'taxcut', medicare: 'reform', education: 'choice', crime: 'getTough', welfare: 'endwelfare' }, name: 'Phil Gramm', party: 'R', home: 'TX', title: 'U.S. Senator, Texas', ideology: 70,
      ratings: { money: 75, charisma: 30, organization: 60, debate: 50 }, historicalExit: '1996-02-14' },
    { id: 'lugar', stances: { economy: 'growth', taxes: 'balance', medicare: 'reform', education: 'choice', crime: 'getTough', welfare: 'endwelfare' }, name: 'Richard Lugar', party: 'R', home: 'IN', title: 'U.S. Senator, Indiana', ideology: 30,
      ratings: { money: 40, charisma: 35, organization: 40, debate: 55 }, historicalExit: '1996-03-06' },
    { id: 'keyes', stances: { economy: 'growth', taxes: 'taxcut', medicare: 'reform', education: 'choice', crime: 'getTough', welfare: 'endwelfare' }, name: 'Alan Keyes', party: 'R', home: 'MD', title: 'Former ambassador and radio host', ideology: 90,
      ratings: { money: 20, charisma: 60, organization: 20, debate: 75 }, historicalExit: null },
    { id: 'specter', stances: { economy: 'growth', taxes: 'balance', medicare: 'reform', education: 'schools', crime: 'getTough', welfare: 'endwelfare' }, name: 'Arlen Specter', party: 'R', home: 'PA', title: 'U.S. Senator, Pennsylvania', ideology: 10,
      ratings: { money: 35, charisma: 35, organization: 35, debate: 55 }, historicalExit: '1995-11-23' },
    { id: 'mtaylor', stances: { economy: 'growth', taxes: 'taxcut', medicare: 'reform', education: 'choice', crime: 'getTough', welfare: 'endwelfare' }, name: 'Morry Taylor', party: 'R', home: 'MI', title: 'Tire company owner', ideology: 45, noMatching: true,
      ratings: { money: 55, charisma: 35, organization: 15, debate: 35 }, historicalExit: '1996-03-09' },
  ],

  staff: [
    { id: 'pknight', skill: 4, name: 'Peter Knight', role: 'manager', with: 'clinton96' },
    { id: 'mpenn', skill: 5, name: 'Mark Penn', role: 'pollster', with: 'clinton96' },
    { id: 'bsquier', skill: 4, name: 'Bob Squier', role: 'admaker', with: 'clinton96' },
    { id: 'tmcauliffe', skill: 5, name: 'Terry McAuliffe', role: 'fundraiser', with: 'clinton96' },
    { id: 'sreed', skill: 3, name: 'Scott Reed', role: 'manager', with: 'dole96' },
    { id: 'tfabrizio', skill: 3, name: 'Tony Fabrizio', role: 'pollster', with: 'dole96' },
    { id: 'nwarfield', skill: 3, name: 'Nelson Warfield', role: 'press', with: 'dole96' },
    { id: 'bdalcol', skill: 3, name: 'Bill Dal Col', role: 'manager', with: 'forbes' },
    { id: 'bbuchanan96', skill: 4, name: 'Bay Buchanan', role: 'manager', with: 'buchanan96' },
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

  endorsers: [
    { id: 'jackson96', name: 'Jesse Jackson', title: 'Civil rights leader', party: 'D', home: 'IL', weight: 4, ideology: -70, real: 'Backed Clinton' },
    { id: 'sweeney', name: 'John Sweeney', title: 'President of the AFL-CIO', party: 'D', home: 'NY', weight: 5, ideology: -45, real: 'Backed Clinton; the AFL-CIO spent heavily against House Republicans' },
    { id: 'cuomo96', name: 'Mario Cuomo', title: 'Former Governor of New York', party: 'D', home: 'NY', weight: 3, ideology: -40, real: 'Backed Clinton' },
    { id: 'gingrich', name: 'Newt Gingrich', title: 'Speaker of the House', party: 'R', home: 'GA', weight: 4, ideology: 70, real: 'Stayed neutral in the primaries, then backed Dole' },
    { id: 'kemp96', name: 'Jack Kemp', title: 'Former Housing Secretary', party: 'R', home: 'NY', weight: 4, ideology: 55, real: 'Backed Forbes in March, then became Dole\'s running mate' },
    { id: 'pataki', name: 'George Pataki', title: 'Governor of New York', party: 'R', home: 'NY', weight: 3, ideology: 25, real: 'Backed Dole' },
    { id: 'pwilson', name: 'Pete Wilson', title: 'Governor of California', party: 'R', home: 'CA', weight: 4, ideology: 30, real: 'Dropped his own campaign and backed Dole' },
    { id: 'gford96', name: 'Gerald Ford', title: 'Former President', party: 'R', home: 'MI', weight: 3, ideology: 25, real: 'Backed Dole' },
  ],

  // Ross Perot ran again, as the new Reform Party's nominee. byState is his real 1996 share in each state.
  // The debate commission left him out of the debates.
  thirdParty: [
    { id: 'perot96', name: 'Ross Perot', title: 'Reform Party nominee', home: 'TX', ideology: 10, startDate: '1996-08-18',
      share: 8.4, byState: { AL: 6.0, AK: 10.9, AZ: 8.0, AR: 7.9, CA: 7.0, CO: 6.6, CT: 10.0, DE: 10.6, DC: 1.9, FL: 9.1, GA: 6.4, HI: 7.6, ID: 12.7, IL: 8.0, IN: 10.5, IA: 8.5, KS: 8.6, KY: 8.7, LA: 6.9, ME: 14.2, MD: 6.5, MA: 8.9, MI: 8.8, MN: 11.8, MS: 5.8, MO: 10.1, MT: 13.6, NE: 10.5, NV: 9.5, NH: 9.7, NJ: 8.5, NM: 5.8, NY: 8.0, NC: 6.7, ND: 12.2, OH: 10.7, OK: 10.8, OR: 8.8, PA: 9.6, RI: 11.2, SC: 5.6, SD: 9.7, TN: 5.6, TX: 6.8, UT: 10.0, VT: 12.0, VA: 6.6, WA: 8.9, WV: 11.3, WI: 10.3, WY: 12.2 }, draws: { D: 0.5, R: 0.5 },
      real: 'Won 8.4% of the national vote and no states',
      guide: 'Perot came back as the nominee of the Reform Party he founded. The debate commission kept him out of the debates, and he won 8.4%, less than half his 1992 vote.',
      guideHurts: 'He pulls about evenly from both sides.' },
  ],

  // Run as an independent: Colin Powell, a what-if. Draft Powell committees urged him to run in 1995; on November 8, 1995
  // he said he would not run, and joined the Republican Party.
  independent: {
    ballotDeadline: '1996-08-31',
    candidates: [
      { id: 'powell96', name: 'Colin Powell', title: 'Retired general, former Chairman of the Joint Chiefs of Staff (What-if)', home: 'VA', ideology: 5, baseShare: 22,
        stances: { economy: 'growth', taxes: 'balance', medicare: 'protect', education: 'schools', crime: 'cops', welfare: 'endwelfare' },
        blurb: 'What-if: the general who led the Gulf War is on a national book tour, Draft Powell committees are springing up, and polls show him beating Clinton. In real life he said on November 8, 1995 that he would not run. Here he runs as an independent, fiscally conservative and socially moderate.',
        strengths: 'Strengths: the most admired man in America, trusted by both parties, with crowds everywhere. Weaknesses: no party, no campaign team, conservatives dislike his moderate views, and he has never run for anything.',
        ratings: { money: 70, charisma: 85, organization: 25, debate: 60 } },
    ],
    vpShortlist: [
      { id: 'ind-nunn', debate: 55, name: 'A centrist Democratic senator (game)', home: 'GA', ideology: -5 },
      { id: 'ind-weld', debate: 55, name: 'A moderate Republican governor (game)', home: 'MA', ideology: 15 },
      { id: 'ind-brandt96', debate: 50, name: 'Carl Brandt, steel company chief (game)', home: 'OH', ideology: 15 },
    ],
  },

  guide: {
    delegateRules: 'Republicans: 1,975 delegates, 988 to win. Bob Dole took every delegate in several big states (modeled as winner-take-all); Illinois, New York and Pennsylvania elect delegates by district; elsewhere delegates split by vote share. Democrats: President Clinton ran with only token opposition.',
    lateEntrants: 'Every 1996 Republican was already in the race on October 2, 1995. Pete Wilson had already dropped out.',
    matching: 'Matching money started January 1, 1996. Steve Forbes and Morry Taylor paid their own way and turned it down.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about 30.9 million',
    debatesIntro: 'game Republican forums in Iowa and South Carolina, the real New Hampshire debate, the two Clinton–Dole debates in Hartford and San Diego, and the Gore–Kemp vice-presidential debate. Ross Perot was kept out.',
    eventsSpan: '1995–96',
    whoseEvents: 'Play as Clinton and you face the government shutdown, welfare reform and the Dick Morris scandal; play as Dole and you decide whether to resign from the Senate; play as Colin Powell and you decide whether to run at all.',
    historyExample: 'Dole gave up his Senate seat, and 35 years in Congress, to run full time.',
    realMoment: 'Debates in 1996 had no famous gaffes, so there are no real-moment choices this year.',
    realMomentHurts: '',
    historyRepeat: 'Buchanan or Forbes can beat Dole, Dole can beat Clinton, and Colin Powell can run after all.',
    whoFirst: 'Bill Clinton is the easiest start: a growing economy and no primary fight. Bob Dole has money and organization but trails Clinton. Colin Powell (Independent) is a what-if. Pat Buchanan and Steve Forbes are real challenges.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '1996-01-01', spendingLimit: 30910 },
    general: { publicGrant: 61820, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate at most $1,000 per election.',
      'In the primaries, the government matched individual contributions up to $250 each, up to about $15.5 million per candidate.',
      'Candidates taking matching funds could spend about $30.9 million in the primaries. Steve Forbes refused the money so he could spend his own fortune without a limit.',
      'Each major-party nominee received $61.82 million in public funds for the general election and could not raise private money for their campaign.',
      'Parties raised unlimited "soft money" for ads about issues, which both campaigns used heavily (not modeled).',
    ],
  },

  // Democrats: Clinton kept Gore. Republicans: Dole picked Jack Kemp; the others were on his list (game estimates of the list).
  vpShortlist: {
    D: [
      { id: 'gore96', debate: 65, name: 'Al Gore', home: 'TN', ideology: -10, keepWith: 'clinton96' },
      { id: 'dGame1', debate: 55, name: 'Bob Kerrey (game)', home: 'NE', ideology: -20 },
    ],
    R: [
      { id: 'kemp96vp', debate: 55, name: 'Jack Kemp', home: 'NY', ideology: 55 },
      { id: 'mack', debate: 50, name: 'Connie Mack', home: 'FL', ideology: 50 },
      { id: 'engler', debate: 45, name: 'John Engler', home: 'MI', ideology: 45 },
      { id: 'ridge', debate: 50, name: 'Tom Ridge', home: 'PA', ideology: 20 },
      { id: 'campbell96', debate: 50, name: 'Carroll Campbell', home: 'SC', ideology: 45 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -26, 'South'), S('AK', 'Alaska', 3, -31, 'West'), S('AZ', 'Arizona', 8, -11, 'West'),
    S('AR', 'Arkansas', 6, -4, 'South'), S('CA', 'California', 54, 0, 'West'), S('CO', 'Colorado', 8, -14, 'West'),
    S('CT', 'Connecticut', 8, 5, 'NE'), S('DE', 'Delaware', 3, 2, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 25, -13, 'South'), S('GA', 'Georgia', 13, -20, 'South'), S('HI', 'Hawaii', 4, 12, 'West'),
    S('ID', 'Idaho', 4, -32, 'West'), S('IL', 'Illinois', 22, 7, 'Midwest'), S('IN', 'Indiana', 12, -17, 'Midwest'),
    S('IA', 'Iowa', 7, -1, 'Midwest'), S('KS', 'Kansas', 6, -23, 'Midwest'), S('KY', 'Kentucky', 8, -18, 'South'),
    S('LA', 'Louisiana', 9, -7, 'South'), S('ME', 'Maine', 4, 8, 'NE'), S('MD', 'Maryland', 10, 3, 'NE'),
    S('MA', 'Massachusetts', 12, 20, 'NE'), S('MI', 'Michigan', 18, 2, 'Midwest'), S('MN', 'Minnesota', 10, 5, 'Midwest'),
    S('MS', 'Mississippi', 7, -24, 'South'), S('MO', 'Missouri', 11, -5, 'Midwest'), S('MT', 'Montana', 3, -16, 'West'),
    S('NE', 'Nebraska', 5, -30, 'Midwest'), S('NV', 'Nevada', 4, -12, 'West'), S('NH', 'New Hampshire', 4, -3, 'NE'),
    S('NJ', 'New Jersey', 15, 5, 'NE'), S('NM', 'New Mexico', 5, -6, 'West'), S('NY', 'New York', 33, 16, 'NE'),
    S('NC', 'North Carolina', 14, -24, 'South'), S('ND', 'North Dakota', 3, -18, 'Midwest'), S('OH', 'Ohio', 21, -5, 'Midwest'),
    S('OK', 'Oklahoma', 8, -27, 'South'), S('OR', 'Oregon', 7, -5, 'West'), S('PA', 'Pennsylvania', 23, -4, 'NE'),
    S('RI', 'Rhode Island', 4, 20, 'NE'), S('SC', 'South Carolina', 8, -25, 'South'), S('SD', 'South Dakota', 3, -14, 'Midwest'),
    S('TN', 'Tennessee', 11, -17, 'South'), S('TX', 'Texas', 32, -24, 'South'), S('UT', 'Utah', 5, -34, 'West'),
    S('VT', 'Vermont', 3, 9, 'NE'), S('VA', 'Virginia', 13, -21, 'South'), S('WA', 'Washington', 11, 0, 'West'),
    S('WV', 'West Virginia', 5, -4, 'South'), S('WI', 'Wisconsin', 11, -1, 'Midwest'), S('WY', 'Wyoming', 3, -26, 'West')
  ],

  calendar: [
    C('1996-01-29', 'AK', 'D', 13, 'caucus'), C('1996-02-06', 'LA', 'D', 60, 'caucus'), C('1996-02-12', 'IA', 'D', 49, 'caucus'),
    C('1996-02-20', 'NH', 'D', 18, 'primary'), C('1996-02-24', 'DE', 'D', 14, 'primary'), C('1996-02-27', 'AZ', 'D', 41, 'primary'),
    C('1996-02-27', 'ND', 'D', 14, 'primary'), C('1996-02-27', 'SD', 'D', 15, 'primary'), C('1996-03-02', 'SC', 'D', 43, 'primary'),
    C('1996-03-02', 'WY', 'D', 11, 'caucus'), C('1996-03-03', 'PR', 'D', 51, 'primary'), C('1996-03-05', 'CO', 'D', 47, 'primary'),
    C('1996-03-05', 'CT', 'D', 53, 'primary'), C('1996-03-05', 'GA', 'D', 76, 'primary'), C('1996-03-05', 'HI', 'D', 20, 'caucus'),
    C('1996-03-05', 'MA', 'D', 94, 'primary'), C('1996-03-05', 'MD', 'D', 67, 'primary'), C('1996-03-05', 'ME', 'D', 24, 'primary'),
    C('1996-03-05', 'MN', 'D', 92, 'caucus'), C('1996-03-05', 'RI', 'D', 22, 'primary'), C('1996-03-05', 'VT', 'D', 15, 'primary'),
    C('1996-03-07', 'NY', 'D', 244, 'primary'), C('1996-03-09', 'MO', 'D', 92, 'caucus'), C('1996-03-12', 'FL', 'D', 148, 'primary'),
    C('1996-03-12', 'MS', 'D', 39, 'primary'), C('1996-03-12', 'OK', 'D', 45, 'primary'), C('1996-03-12', 'OR', 'D', 47, 'primary'),
    C('1996-03-12', 'TN', 'D', 68, 'primary'), C('1996-03-12', 'TX', 'D', 196, 'primary'), C('1996-03-19', 'IL', 'D', 164, 'primary'),
    C('1996-03-19', 'MI', 'D', 131, 'primary'), C('1996-03-19', 'OH', 'D', 151, 'primary'), C('1996-03-19', 'WI', 'D', 82, 'primary'),
    C('1996-03-26', 'CA', 'D', 348, 'primary'), C('1996-03-26', 'NV', 'D', 17, 'primary'), C('1996-03-26', 'UT', 'D', 23, 'primary'),
    C('1996-03-26', 'WA', 'D', 72, 'primary'), C('1996-04-23', 'PA', 'D', 169, 'primary'), C('1996-05-07', 'DC', 'D', 17, 'primary'),
    C('1996-05-07', 'IN', 'D', 77, 'primary'), C('1996-05-07', 'NC', 'D', 84, 'primary'), C('1996-05-14', 'KS', 'D', 36, 'caucus'),
    C('1996-05-14', 'NE', 'D', 25, 'primary'), C('1996-05-14', 'WV', 'D', 31, 'primary'), C('1996-05-21', 'AR', 'D', 36, 'primary'),
    C('1996-05-28', 'ID', 'D', 18, 'primary'), C('1996-05-28', 'KY', 'D', 52, 'primary'), C('1996-06-01', 'VA', 'D', 78, 'caucus'),
    C('1996-06-04', 'AL', 'D', 55, 'primary'), C('1996-06-04', 'MT', 'D', 16, 'primary'), C('1996-06-04', 'NJ', 'D', 105, 'primary'),
    C('1996-06-04', 'NM', 'D', 25, 'primary'),
    C('1996-01-29', 'AK', 'R', 20, 'caucus'), C('1996-02-06', 'LA', 'R', 21, 'caucus'), C('1996-02-12', 'IA', 'R', 25, 'caucus'),
    C('1996-02-20', 'NH', 'R', 16, 'primary'), C('1996-02-24', 'DE', 'R', 13, 'primary'), C('1996-02-27', 'AZ', 'R', 38, 'primary'),
    C('1996-02-27', 'ND', 'R', 20, 'primary'), C('1996-02-27', 'SD', 'R', 20, 'primary'), C('1996-03-02', 'SC', 'R', 38, 'primary', 'wta'),
    C('1996-03-02', 'WY', 'R', 20, 'caucus'), C('1996-03-03', 'PR', 'R', 20, 'primary'), C('1996-03-05', 'CO', 'R', 28, 'primary'),
    C('1996-03-05', 'CT', 'R', 28, 'primary'), C('1996-03-05', 'GA', 'R', 43, 'primary', 'wta'), C('1996-03-05', 'HI', 'R', 10, 'caucus'),
    C('1996-03-05', 'MA', 'R', 40, 'primary'), C('1996-03-05', 'MD', 'R', 34, 'primary', 'wta'), C('1996-03-05', 'ME', 'R', 16, 'primary'),
    C('1996-03-05', 'MN', 'R', 34, 'caucus'), C('1996-03-05', 'RI', 'R', 16, 'primary'), C('1996-03-05', 'VT', 'R', 13, 'primary'),
    C('1996-03-07', 'NY', 'R', 93, 'primary', 'district'), C('1996-03-09', 'MO', 'R', 33, 'caucus'), C('1996-03-12', 'FL', 'R', 89, 'primary', 'wta'),
    C('1996-03-12', 'MS', 'R', 31, 'primary'), C('1996-03-12', 'OK', 'R', 34, 'primary'), C('1996-03-12', 'OR', 'R', 22, 'primary'),
    C('1996-03-12', 'TN', 'R', 37, 'primary'), C('1996-03-12', 'TX', 'R', 111, 'primary', 'wta'), C('1996-03-19', 'IL', 'R', 79, 'primary', 'district'),
    C('1996-03-19', 'MI', 'R', 66, 'primary'), C('1996-03-19', 'OH', 'R', 76, 'primary'), C('1996-03-19', 'WI', 'R', 33, 'primary'),
    C('1996-03-26', 'CA', 'R', 183, 'primary', 'wta'), C('1996-03-26', 'NV', 'R', 14, 'primary'), C('1996-03-26', 'UT', 'R', 18, 'primary'),
    C('1996-03-26', 'WA', 'R', 33, 'primary'), C('1996-04-23', 'PA', 'R', 83, 'primary', 'district'), C('1996-05-07', 'DC', 'R', 12, 'primary'),
    C('1996-05-07', 'IN', 'R', 47, 'primary'), C('1996-05-07', 'NC', 'R', 53, 'primary'), C('1996-05-14', 'KS', 'R', 28, 'caucus'),
    C('1996-05-14', 'NE', 'R', 24, 'primary'), C('1996-05-14', 'WV', 'R', 17, 'primary'), C('1996-05-21', 'AR', 'R', 28, 'primary'),
    C('1996-05-28', 'ID', 'R', 21, 'primary'), C('1996-05-28', 'KY', 'R', 26, 'primary'), C('1996-06-01', 'VA', 'R', 35, 'caucus'),
    C('1996-06-04', 'AL', 'R', 37, 'primary'), C('1996-06-04', 'MT', 'R', 18, 'primary'), C('1996-06-04', 'NJ', 'R', 57, 'primary'),
    C('1996-06-04', 'NM', 'R', 24, 'primary')
  ],

  debates: [
    { date: '1996-01-13', phase: 'primary', party: 'R', title: 'Iowa forum (game)', topics: ['taxes', 'economy', 'education', 'welfare'] },
    { date: '1996-02-15', phase: 'primary', party: 'R', title: 'New Hampshire debate', topics: ['taxes', 'economy', 'crime', 'medicare'],
      note: 'Five days before the primary. Forbes\'s flat tax and his attack ads were the target of the night.' },
    { date: '1996-02-29', phase: 'primary', party: 'R', title: 'South Carolina forum (game)', topics: ['taxes', 'welfare', 'crime', 'economy'] },
    { date: '1996-10-06', phase: 'general', title: 'Clinton–Dole debate, Hartford', topics: ['economy', 'taxes', 'medicare', 'crime'],
      note: 'At the Bushnell in Hartford, Connecticut. Ross Perot was not invited.' },
    { date: '1996-10-09', phase: 'vp', title: 'Gore–Kemp debate, St. Petersburg', topics: ['economy', 'taxes', 'welfare'] },
    { date: '1996-10-16', phase: 'general', title: 'Town hall debate, San Diego', topics: ['education', 'medicare', 'economy', 'crime'],
      note: 'At the University of San Diego, a town hall with undecided voters.' },
  ],

  events: [
    { id: 'shutdown', date: '1995-11-14', target: 'clinton96', title: 'The government shuts down',
      text: 'Speaker Gingrich\'s Congress sends you a budget with deep cuts to Medicare. If you veto it, much of the government shuts down tonight.',
      choices: [
        { label: 'Veto it and let the government close', effects: { momentum: 2 } },
        { label: 'Sign a deal to keep it open', effects: { org: -3 } },
      ],
      real: [{ who: 'clinton96', choice: 0, text: 'Clinton vetoed the bills. The government closed November 14–19, then again from December 16 to January 6. Most voters blamed the Republicans.' }] },
    { id: 'dole-shutdown', date: '1996-01-02', target: 'dole96', title: 'Enough is enough',
      text: 'The shutdown has lasted over two weeks, and voters are blaming Republicans. As Senate leader you can push a bill to reopen the government, against House conservatives.',
      choices: [
        { label: 'Reopen the government', effects: { momentum: 1, org: -2 } },
        { label: 'Stand with Gingrich and the House', effects: { momentum: -2 } },
      ],
      real: [{ who: 'dole96', choice: 0, text: 'Dole pushed a bill through the Senate to reopen the government in early January 1996, saying "enough is enough." House conservatives were angry.' }] },
    { id: 'flat-tax-ads', date: '1995-12-15', target: 'forbes', title: 'Spend the fortune',
      text: 'Your flat tax is catching on. You could spend millions of your own money on TV ads attacking Dole in Iowa and New Hampshire.',
      choices: [
        { label: 'Blanket the airwaves with attack ads', effects: { momentum: 3, money: -3000 } },
        { label: 'Run only positive ads about the flat tax', effects: { momentum: 1, money: -1500 } },
      ],
      real: [{ who: 'forbes', choice: 0, text: 'Forbes spent heavily on negative ads. He rose fast, but rivals and voters turned on the attacks, and he finished fourth in Iowa.' }] },
    { id: 'big-govt', date: '1996-01-23', target: 'clinton96', title: 'State of the Union',
      text: 'You give your State of the Union in the middle of the budget fight. Your pollster says voters want you in the center.',
      choices: [
        { label: 'Declare that "the era of big government is over"', effects: { momentum: 2, org: -1 } },
        { label: 'Defend what government does for families', effects: { momentum: 1 } },
      ],
      real: [{ who: 'clinton96', choice: 0, text: 'On January 23, 1996, Clinton said "the era of big government is over," taking the center away from the Republicans.' }] },
    { id: 'louisiana', date: '1996-02-06', target: 'gramm', title: 'The Louisiana gamble',
      text: 'Louisiana holds an early caucus before Iowa. A win there could make you the conservative front-runner, but Buchanan is organizing too.',
      choices: [
        { label: 'Go all in on Louisiana', effects: { momentum: 1, money: -500 } },
        { label: 'Skip it and save money for Iowa', effects: {} },
      ],
      real: [{ who: 'gramm', choice: 0, text: 'Gramm went all in and Buchanan beat him in Louisiana. Gramm finished fifth in Iowa and quit on February 14.' }] },
    { id: 'plaid', date: '1996-01-10', target: 'alexander', title: 'The plaid shirt',
      text: 'Your red-and-black plaid shirt and your walk across New Hampshire have become your trademark. Your advisers want a suit and tie for the big debates.',
      choices: [
        { label: 'Keep the plaid shirt: you\'re the outsider', effects: { momentum: 1 } },
        { label: 'Switch to a suit and look presidential', effects: { org: 1 } },
      ],
      real: [{ who: 'alexander', choice: 0, text: 'Alexander kept the plaid shirt and finished a close third in New Hampshire, but couldn\'t catch Dole or Buchanan.' }] },
    { id: 'lock-and-load', date: '1996-02-21', target: 'buchanan96', title: '"Lock and load"',
      text: 'You won New Hampshire. The party establishment is in a panic, and your supporters are fired up.',
      choices: [
        { label: 'Tell them: "Lock and load!" Do not wait for orders from headquarters', effects: { momentum: 2, nationalShift: -1 } },
        { label: 'Reach out to moderate Republicans', effects: { org: 2 } },
      ],
      real: [{ who: 'buchanan96', choice: 0, text: 'Buchanan rallied his "peasants with pitchforks" against the party establishment. Party leaders rallied to Dole, who won South Carolina and swept Super Tuesday.' }] },
    { id: 'dole-resigns', date: '1996-05-15', target: 'dole96', title: 'Nothing to fall back on',
      text: 'You have the nomination, but Clinton leads by double digits and you are stuck running the Senate. You could resign your seat and campaign full time.',
      choices: [
        { label: 'Resign from the Senate after 27 years', effects: { momentum: 2, org: -3 } },
        { label: 'Stay Majority Leader and run from the Senate', effects: { org: 2 } },
      ],
      real: [{ who: 'dole96', choice: 0, text: 'On May 15, 1996, Dole announced he would leave the Senate to run "with nothing to fall back on but the judgment of the people." He left in June.' }] },
    { id: 'tax-cut', date: '1996-08-05', target: 'dole96', title: 'The 15% tax cut',
      text: 'You need a big idea before the convention. Your advisers want an across-the-board tax cut, even though you have spent a career as a deficit hawk.',
      choices: [
        { label: 'Propose a 15% tax cut for everyone', effects: { momentum: 2 } },
        { label: 'Stick to balancing the budget', effects: { org: 1 } },
      ],
      real: [{ who: 'dole96', choice: 0, text: 'Dole proposed a 15% income-tax cut on August 5, 1996, and picked Jack Kemp, the party\'s tax-cut champion, as his running mate days later.' }] },
    { id: 'welfare', date: '1996-08-22', target: 'clinton96', title: 'Welfare reform',
      text: 'Congress has passed a third welfare bill with work requirements and time limits. You vetoed the first two. Liberals in your own administration are begging you to veto this one.',
      choices: [
        { label: 'Sign it: you promised to "end welfare as we know it"', effects: { momentum: 2, org: -2 } },
        { label: 'Veto it a third time', effects: { momentum: -2, org: 2 } },
      ],
      real: [{ who: 'clinton96', choice: 0, text: 'Clinton signed the welfare law on August 22, 1996, taking away one of Dole\'s best issues. Three officials resigned in protest.' }] },
    { id: 'morris', date: '1996-08-29', target: 'clinton96', title: 'The Dick Morris scandal',
      text: 'On the day of your acceptance speech, a tabloid reports that your chief strategist shared White House secrets with a call girl.',
      choices: [
        { label: 'Let him resign quietly and give your speech', effects: { momentum: -1 } },
        { label: 'Stand by him', effects: { momentum: -3 } },
      ],
      real: [{ who: 'clinton96', choice: 0, text: 'Morris resigned that morning. Clinton gave his "bridge to the 21st century" speech that night, and the scandal faded fast.' }] },
    { id: 'chico', date: '1996-09-18', target: 'dole96', title: 'The fall in Chico',
      text: 'At a rally in Chico, California, a railing gives way and you fall off the stage in front of the cameras. You are 73, and age is already an issue.',
      choices: [
        { label: 'Get up, joke about it and keep going', effects: { momentum: 1 } },
        { label: 'Cancel the rest of the day', effects: { momentum: -2 } },
      ],
      real: [{ who: 'dole96', choice: 0, text: 'Dole fell about four feet when a railing broke in Chico on September 18, 1996. He got up and joked about it, but the pictures ran everywhere.' }] },
    { id: 'huang', date: '1996-10-18', target: 'clinton96', title: 'Foreign money',
      text: 'Reports say a Democratic fundraiser, John Huang, raised money from foreign sources, which is illegal.',
      choices: [
        { label: 'Return the questionable money and suspend him', effects: { momentum: -1, money: -500 } },
        { label: 'Call it a partisan attack', effects: { momentum: -2 } },
      ],
      real: [{ who: 'clinton96', choice: 0, text: 'The Democratic Party returned some contributions and suspended Huang\'s fundraising in October 1996. The story cut into Clinton\'s lead in the last weeks.' }] },
    { id: 'outrage', date: '1996-10-25', target: 'dole96', title: '"Where\'s the outrage?"',
      text: 'You are 15 points behind with two weeks left. The Democratic fundraising scandal is in the news.',
      choices: [
        { label: 'Ask voters, "Where\'s the outrage?" and hammer the scandal', effects: { momentum: 1, nationalShift: 1 } },
        { label: 'Stay on your tax cut', effects: { momentum: 1 } },
      ],
      real: [{ who: 'dole96', choice: 0, text: 'Dole spent the last weeks asking "Where\'s the outrage?" over the fundraising scandal. He narrowed the gap but lost by 8 points.' }] },
    { id: 'ask-perot', date: '1996-10-24', target: 'dole96', title: 'Ask Perot to quit',
      text: 'Perot is taking votes you need. You could send your campaign manager to Dallas to ask him to drop out and endorse you.',
      choices: [
        { label: 'Send him to Dallas', effects: { momentum: -1 } },
        { label: 'Leave Perot alone', effects: {} },
      ],
      real: [{ who: 'dole96', choice: 0, text: 'Dole\'s campaign manager, Scott Reed, went to Dallas to ask Perot to quit. Perot refused and made the request public.' }] },

    // Colin Powell what-if events (only when you run as him).
    { id: 'powell-decision', date: '1995-11-08', target: 'powell96', title: 'The decision',
      text: 'After a summer book tour drew huge crowds, the country is waiting. Your wife worries about your safety. Reporters pack a hotel in Alexandria, Virginia.',
      choices: [
        { label: 'Announce you are running as an independent', effects: { momentum: 3, org: 3 } },
        { label: 'Say it is "a calling that I do not yet hear," but keep the door open', effects: { momentum: -3 } },
      ],
      real: [{ who: 'powell96', choice: 1, text: 'On November 8, 1995, Powell said he would not run, calling it "a calling that I do not yet hear," and joined the Republican Party.' }] },
    { id: 'powell-vp', date: '1996-06-15', target: 'powell96', title: 'The running-mate offer',
      text: 'Republicans are begging you to join the ticket instead as vice president. Polls say a Dole–Powell ticket would beat Clinton.',
      choices: [
        { label: 'Say no and stay independent', effects: { momentum: 1 } },
        { label: 'Hint that you might accept', effects: { momentum: -2 } },
      ],
      real: [{ who: 'powell96', choice: 0, text: 'Powell made clear he would not be Dole\'s running mate. Dole picked Jack Kemp.' }] },
    { id: 'powell-convention', date: '1996-08-12', target: 'powell96', title: 'An invitation from San Diego',
      text: 'The Republicans invite you to speak on the first night of their convention, where your support for abortion rights and affirmative action would draw boos from some delegates.',
      choices: [
        { label: 'Decline: you are running against them', effects: { momentum: 1 } },
        { label: 'Go and speak for unity', effects: { momentum: -2, nationalShift: -1 } },
      ],
      real: [{ who: 'powell96', choice: 1, text: 'Powell spoke on the convention\'s first night, defended abortion rights and affirmative action, and endorsed Dole.' }] },
  ],
};
