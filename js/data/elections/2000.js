// 2000 presidential election.
// Sources: Wikipedia "2000 Democratic Party presidential primaries" (calendar, pledged delegates, 4,338 total, 2,170 to
// win), "2000 Republican Party presidential primaries" (calendar, delegates, 2,066 total, 1,034 to win, candidate dates),
// "2000 United States presidential election" (state results, debates), "Donald Trump 2000 presidential campaign";
// FEC 2000 presidential spending limits ($33.78 million primary base limit, $67.56 million general grant);
// Voter News Service exit poll, November 7, 2000 (the one issue that mattered most); the American Presidency Project
// (Dartmouth and Apollo Theater debates). Electoral votes follow the 1990 census.
// One contest per party per state, dated at its first stage, with every later stage (state conventions) added in.
// Territories other than Puerto Rico are left out. Kansas Democrats use a game date.
// Democrats: delegates split by vote share above 15%. Republicans: several big states were winner-take-all
// (simplified); Illinois, New York and Pennsylvania elect delegates by district.
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 2000
// Gore-minus-Bush margin with Nader's pull added back and the home-state pull removed, shifted 5 points toward Bush (re-tuned in v1.36.0 so that with the computer playing everyone, the real winner's party is favored).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 2000,
  startDate: '1999-09-06',
  electionDay: '2000-11-07',
  conventions: { D: '2000-08-14', R: '2000-07-31' },
  houseControl: 'R',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 2170, R: 1034 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are elected directly in each congressional district, so a strong statewide win brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },
  superdelegates: { D: { count: 818, date: '2000-06-07' } },

  realNominees: { D: { name: 'Al Gore', vp: 'Joe Lieberman' }, R: { name: 'George W. Bush', vp: 'Dick Cheney' } },
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'R', CA: 'D', CO: 'R', CT: 'D', DE: 'D', DC: 'D', FL: 'R', GA: 'R', HI: 'D', ID: 'R', IL: 'D', IN: 'R', IA: 'D', KS: 'R', KY: 'R', LA: 'R', ME: 'D', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'R', MO: 'R', MT: 'R', NE: 'R', NV: 'R', NH: 'R', NJ: 'D', NM: 'D', NY: 'D', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'D', PA: 'D', RI: 'D', SC: 'R', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'D', VA: 'R', WA: 'D', WV: 'R', WI: 'D', WY: 'R' },
  historicalResult: 'In real life, George W. Bush beat Al Gore 271 to 266 electoral votes after a 36-day recount in Florida, which Bush won by 537 votes. Gore won the national popular vote, 48.4% to 47.9%. Ralph Nader won 2.7%. One Washington, D.C. elector cast a blank ballot.',
  blurb: 'Peace, a budget surplus and the longest boom in history, but voters are tired of the Clinton scandals. Vice President Al Gore is the heir, challenged by former basketball star Bill Bradley. Texas Governor George W. Bush has raised more money than anyone ever, and Senator John McCain is betting everything on New Hampshire and his Straight Talk Express. On the side: Pat Buchanan is about to bolt to the Reform Party, and Donald Trump is thinking about joining him there.',

  // Issue weights: the one issue that mattered most, national exit poll of November 7, 2000: economy and jobs 18%,
  // education 15%, taxes 14%, Social Security 14%, world affairs 12%, health care 8%, Medicare and prescription
  // drugs 7% (the last two are one issue here). Appeal numbers and regional numbers (salience) are game estimates.
  issueSource: 'national exit poll, November 2000',
  issues: [
    { id: 'economy', name: 'Jobs and the economy', weight: 1.2, salience: { NE: 1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'keepgoing', label: 'Keep the prosperity going and pay down the national debt', lean: -15, appeal: { D: 2, R: -1, general: 1 }, regions: { NE: 0.5, West: 0.5 } },
      { id: 'newleader', label: 'The boom is slowing: it needs a new leader and lower taxes', lean: 35, appeal: { D: -1, R: 2.5, general: 0.5 }, regions: { South: 1, Midwest: 0.5 } } ] },
    { id: 'education', name: 'Education', weight: 1.1, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'testing', label: 'Leave no child behind: testing and accountability for schools', lean: 25, appeal: { D: -0.5, R: 2, general: 1.5 }, regions: { South: 1 } },
      { id: 'invest', label: 'Hire 100,000 teachers, fix old schools, universal preschool', lean: -35, appeal: { D: 2.5, R: -1, general: 1 }, regions: { NE: 1, West: 0.5 } } ] },
    { id: 'taxes', name: 'Taxes and the surplus', weight: 1.0, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1.1 }, options: [
      { id: 'bigcut', label: 'A $1.3 trillion tax cut: it\'s your money', lean: 45, appeal: { D: -1, R: 3, general: 0.5 }, regions: { South: 1, West: 0.5 } },
      { id: 'targeted', label: 'Targeted tax cuts; don\'t blow the surplus on the wealthy', lean: -20, appeal: { D: 2, R: -1, general: 1 }, regions: { Midwest: 0.5, NE: 0.5 } } ] },
    { id: 'socsec', name: 'Social Security', weight: 1.0, salience: { NE: 1.1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'lockbox', label: 'Put Social Security in a lockbox', lean: -25, appeal: { D: 2, R: -0.5, general: 1 }, regions: { NE: 0.5, Midwest: 0.5 } },
      { id: 'personal', label: 'Let younger workers invest part of their payroll taxes', lean: 40, appeal: { D: -1, R: 2, general: 0.5 }, regions: { West: 1, South: 0.5 } } ] },
    { id: 'health', name: 'Health care and prescription drugs', weight: 1.1, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'medicaredrugs', label: 'Prescription drugs for seniors through Medicare', lean: -35, appeal: { D: 2.5, R: -1, general: 1.5 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'privatedrugs', label: 'Prescription drug help through private insurance', lean: 35, appeal: { D: -1, R: 2, general: 0 }, regions: { South: 0.5, West: 0.5 } } ] },
    { id: 'world', name: 'World affairs', weight: 0.9, salience: { NE: 1, South: 1.1, Midwest: 0.9, West: 1 }, options: [
      { id: 'humble', label: 'A humble foreign policy and a rebuilt military', lean: 40, appeal: { D: -1, R: 2.5, general: 1 }, regions: { South: 1 } },
      { id: 'engaged', label: 'Forward engagement: America leading in the world', lean: -15, appeal: { D: 1.5, R: 0, general: 0.5 }, regions: { NE: 0.5, West: 0.5 } } ] },
  ],

  debateQuestions: {
    economy: 'The economy has boomed for eight years. Who deserves the credit, and how do you keep it going?',
    education: 'What would you do about failing public schools?',
    taxes: 'There is a surplus of more than two trillion dollars. Should it go to tax cuts?',
    socsec: 'Should younger workers be allowed to invest part of their Social Security taxes?',
    health: 'How would you help seniors pay for prescription drugs?',
    world: 'When should America send troops abroad, as in Bosnia and Kosovo?',
  },

  candidates: [
    { id: 'gore', stances: { economy: 'keepgoing', education: 'invest', taxes: 'targeted', socsec: 'lockbox', health: 'medicaredrugs', world: 'engaged' }, name: 'Al Gore', party: 'D', home: 'TN', title: 'Vice President of the United States', ideology: -20,
      ratings: { money: 90, charisma: 50, organization: 95, debate: 65 }, historicalExit: null },
    { id: 'bradley', stances: { economy: 'keepgoing', education: 'invest', taxes: 'targeted', socsec: 'lockbox', health: 'medicaredrugs', world: 'engaged' }, name: 'Bill Bradley', party: 'D', home: 'NJ', title: 'Former Senator from New Jersey', ideology: -40, entryDate: '1999-09-08',
      ratings: { money: 65, charisma: 45, organization: 45, debate: 55 }, historicalExit: '2000-03-09' },
    { id: 'bush00', stances: { economy: 'newleader', education: 'testing', taxes: 'bigcut', socsec: 'personal', health: 'privatedrugs', world: 'humble' }, name: 'George W. Bush', party: 'R', home: 'TX', title: 'Governor of Texas', ideology: 35, noMatching: true,
      ratings: { money: 99, charisma: 65, organization: 90, debate: 50 }, historicalExit: null },
    { id: 'mccain', stances: { economy: 'newleader', education: 'testing', taxes: 'targeted', socsec: 'personal', health: 'privatedrugs', world: 'engaged' }, name: 'John McCain', party: 'R', home: 'AZ', title: 'U.S. Senator, Arizona', ideology: 25, entryDate: '1999-09-27',
      ratings: { money: 55, charisma: 75, organization: 45, debate: 65 }, historicalExit: '2000-03-09' },
    { id: 'forbes00', stances: { economy: 'newleader', education: 'testing', taxes: 'bigcut', socsec: 'personal', health: 'privatedrugs', world: 'humble' }, name: 'Steve Forbes', party: 'R', home: 'NJ', title: 'Publisher of Forbes magazine', ideology: 55, noMatching: true,
      ratings: { money: 90, charisma: 40, organization: 45, debate: 50 }, historicalExit: '2000-02-10' },
    { id: 'keyes00', stances: { economy: 'newleader', education: 'testing', taxes: 'bigcut', socsec: 'personal', health: 'privatedrugs', world: 'humble' }, name: 'Alan Keyes', party: 'R', home: 'MD', title: 'Former ambassador and radio host', ideology: 90,
      ratings: { money: 20, charisma: 60, organization: 20, debate: 75 }, historicalExit: '2000-07-25' },
    { id: 'bauer', stances: { economy: 'newleader', education: 'testing', taxes: 'bigcut', socsec: 'personal', health: 'privatedrugs', world: 'humble' }, name: 'Gary Bauer', party: 'R', home: 'KY', title: 'Former president of the Family Research Council', ideology: 85,
      ratings: { money: 35, charisma: 35, organization: 35, debate: 55 }, historicalExit: '2000-02-16' },
    { id: 'hatch', stances: { economy: 'newleader', education: 'testing', taxes: 'bigcut', socsec: 'personal', health: 'privatedrugs', world: 'humble' }, name: 'Orrin Hatch', party: 'R', home: 'UT', title: 'U.S. Senator, Utah', ideology: 45,
      ratings: { money: 30, charisma: 35, organization: 25, debate: 50 }, historicalExit: '2000-01-27' },
    { id: 'edole00', stances: { economy: 'newleader', education: 'testing', taxes: 'bigcut', socsec: 'personal', health: 'privatedrugs', world: 'humble' }, name: 'Elizabeth Dole', party: 'R', home: 'NC', title: 'Former president of the American Red Cross', ideology: 30,
      ratings: { money: 45, charisma: 55, organization: 40, debate: 50 }, historicalExit: '1999-10-20' },
    { id: 'quayle00', stances: { economy: 'newleader', education: 'testing', taxes: 'bigcut', socsec: 'personal', health: 'privatedrugs', world: 'humble' }, name: 'Dan Quayle', party: 'R', home: 'AZ', title: 'Former Vice President', ideology: 55,
      ratings: { money: 30, charisma: 35, organization: 30, debate: 40 }, historicalExit: '1999-09-27' },
    { id: 'buchanan00', stances: { economy: 'newleader', education: 'testing', taxes: 'bigcut', socsec: 'personal', health: 'privatedrugs', world: 'humble' }, name: 'Pat Buchanan', party: 'R', home: 'VA', title: 'Political commentator', ideology: 85,
      ratings: { money: 30, charisma: 55, organization: 30, debate: 65 }, historicalExit: '1999-10-25' },
  ],

  staff: [
    { id: 'dbrazile', skill: 4, name: 'Donna Brazile', role: 'manager', with: 'gore' },
    { id: 'bshrum', skill: 4, name: 'Bob Shrum', role: 'admaker', with: 'gore' },
    { id: 'clehane', skill: 3, name: 'Chris Lehane', role: 'press', with: 'gore' },
    { id: 'krove', skill: 5, name: 'Karl Rove', role: 'manager', with: 'bush00' },
    { id: 'khughes', skill: 5, name: 'Karen Hughes', role: 'press', with: 'bush00' },
    { id: 'mmckinnon', skill: 4, name: 'Mark McKinnon', role: 'admaker', with: 'bush00' },
    { id: 'mdowd', skill: 4, name: 'Matthew Dowd', role: 'pollster', with: 'bush00' },
    { id: 'devans', skill: 5, name: 'Don Evans', role: 'fundraiser', with: 'bush00' },
    { id: 'rdavis', skill: 3, name: 'Rick Davis', role: 'manager', with: 'mccain' },
    { id: 'mmurphy', skill: 4, name: 'Mike Murphy', role: 'admaker', with: 'mccain' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former network producer (game)', role: 'press' },
    { id: 'g-press2', skill: 2, name: 'A hometown newspaper editor (game)', role: 'press' },
    { id: 'g-pollster', skill: 2, name: 'A university pollster (game)', role: 'pollster' },
    { id: 'g-pollster2', skill: 3, name: 'A dot-com data whiz (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field organizer (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A church-network organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 2, name: 'A Silicon Valley fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'sweeney00', name: 'John Sweeney', title: 'President of the AFL-CIO', party: 'D', home: 'NY', weight: 5, ideology: -45, real: 'The AFL-CIO backed Gore in October 1999' },
    { id: 'tkennedy00', name: 'Ted Kennedy', title: 'U.S. Senator, Massachusetts', party: 'D', home: 'MA', weight: 4, ideology: -60, real: 'Backed Gore' },
    { id: 'mjordan', name: 'Michael Jordan', title: 'Basketball legend', party: 'D', home: 'IL', weight: 3, ideology: -10, real: 'Backed Bradley and appeared in his ads' },
    { id: 'wellstone', name: 'Paul Wellstone', title: 'U.S. Senator, Minnesota', party: 'D', home: 'MN', weight: 3, ideology: -65, real: 'Backed Bradley' },
    { id: 'moynihan', name: 'Daniel Patrick Moynihan', title: 'U.S. Senator, New York', party: 'D', home: 'NY', weight: 3, ideology: -25, real: 'Backed Bradley' },
    { id: 'engler00', name: 'John Engler', title: 'Governor of Michigan', party: 'R', home: 'MI', weight: 4, ideology: 45, real: 'Backed Bush and promised him Michigan; McCain won it' },
    { id: 'pataki00', name: 'George Pataki', title: 'Governor of New York', party: 'R', home: 'NY', weight: 4, ideology: 25, real: 'Backed Bush' },
    { id: 'rudman', name: 'Warren Rudman', title: 'Former Senator from New Hampshire', party: 'R', home: 'NH', weight: 3, ideology: 20, real: 'Chaired McCain\'s campaign' },
    { id: 'bauerEnd', name: 'Gary Bauer', title: 'Former presidential candidate', party: 'R', home: 'KY', weight: 2, ideology: 85, real: 'Dropped out and backed McCain' },
  ],

  // Ralph Nader ran as the Green Party nominee. byState is his real 2000 share (write-in only in NC, OK and SD: game 0.3).
  // He was kept out of the debates.
  thirdParty: [
    { id: 'nader00', name: 'Ralph Nader', title: 'Green Party nominee', home: 'CT', ideology: -65, startDate: '2000-06-25',
      share: 2.7, byState: { AL: 1.1, AK: 10.1, AZ: 3.0, AR: 1.5, CA: 3.8, CO: 5.2, CT: 4.4, DE: 2.5, DC: 5.2, FL: 1.6, GA: 0.5, HI: 5.9, ID: 2.5, IL: 2.2, IN: 0.8, IA: 2.2, KS: 3.4, KY: 1.5, LA: 1.2, ME: 5.7, MD: 2.6, MA: 6.4, MI: 2.0, MN: 5.2, MS: 0.8, MO: 1.6, MT: 6.0, NE: 3.5, NV: 2.5, NH: 3.9, NJ: 3.0, NM: 3.5, NY: 3.6, NC: 0.3, ND: 3.3, OH: 2.5, OK: 0.3, OR: 5.0, PA: 2.1, RI: 6.1, SC: 1.5, SD: 0.3, TN: 0.9, TX: 2.1, UT: 4.7, VT: 6.9, VA: 2.2, WA: 4.1, WV: 1.6, WI: 3.6, WY: 2.1 }, draws: { D: 0.7, R: 0.3 },
      real: 'Won 2.7% of the national vote and no states',
      guide: 'The consumer advocate ran as the Green Party nominee, saying there was little difference between the two parties. He won 2.7%, including 97,488 votes in Florida, which Bush carried by 537.',
      guideHurts: 'He pulls more from the Democrat.' },
  ],

  // Run as an independent: Donald Trump, a what-if. He formed an exploratory committee for the Reform Party nomination
  // on October 7, 1999 and quit on February 14, 2000.
  independent: {
    ballotDeadline: '2000-08-31',
    candidates: [
      { id: 'trump00', name: 'Donald Trump', title: 'New York developer (What-if)', home: 'NY', ideology: 10, baseShare: 20,
        stances: { economy: 'newleader', education: 'testing', taxes: 'targeted', socsec: 'lockbox', health: 'medicaredrugs', world: 'humble' },
        blurb: 'What-if: on October 7, 1999, Trump tells Larry King he is forming an exploratory committee for the Reform Party nomination, and names Oprah Winfrey as his ideal running mate. In real life he quit in February 2000. Here he runs all the way as an independent, promising to pay off the national debt and get tough on trade.',
        strengths: 'Strengths: famous, rich and willing to spend, and he says what other candidates won\'t. Weaknesses: no party, no campaign team, and many voters don\'t take him seriously yet.',
        realNote: 'In real life he explored a Reform Party run and quit on February 14, 2000.',
        ratings: { money: 90, charisma: 75, organization: 15, debate: 45 } },
    ],
    vpShortlist: [
      { id: 'ind-ceo00', debate: 50, name: 'A Silicon Valley chief executive (game)', home: 'CA', ideology: 5 },
      { id: 'ind-gov00', debate: 55, name: 'A former Reform Party governor (game)', home: 'MN', ideology: 10 },
      { id: 'ind-gen00', debate: 50, name: 'A retired Army general (game)', home: 'VA', ideology: 20 },
    ],
  },

  guide: {
    delegateRules: 'Democrats: delegates split by vote share, and you need at least 15% to win any. About 800 superdelegates declare after the last primaries and lean toward whoever leads. Republicans: several big states give every delegate to the winner (modeled as winner-take-all); Illinois, New York and Pennsylvania elect delegates by district; elsewhere delegates split by vote share.',
    lateEntrants: 'Bill Bradley formally entered on September 8, 1999, and John McCain on September 27. Each gets six weeks to build support before low polls can push him out.',
    matching: 'Matching money started January 1, 2000. George W. Bush and Steve Forbes turned it down to spend without limits.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about 33.8 million',
    debatesIntro: 'the real Dartmouth town halls in October 1999, the Gore–Bradley debate at the Apollo Theater, the Republican debates in New Hampshire and South Carolina, game forums in Iowa, the three Bush–Gore debates in Boston, Winston-Salem and St. Louis, and the Cheney–Lieberman debate in Danville. Ralph Nader was kept out.',
    eventsSpan: '1999–2000',
    whoseEvents: 'Play as Bush and you face New Hampshire, Bob Jones University and the DUI story; play as Gore and you decide on the Elián González case and whether to campaign with Clinton; play as McCain and you decide what to say about the Confederate flag.',
    historyExample: 'McCain beat Bush by 18 points in New Hampshire, then lost a bitter South Carolina primary.',
    realMoment: 'Some debates include a choice that really happened. Play Gore in Boston and you may be offered his sighs.',
    realMomentHurts: 'History says keep a straight face.',
    historyRepeat: 'McCain can beat Bush, Bradley can beat Gore, and Florida doesn\'t have to come down to 537 votes.',
    whoFirst: 'George W. Bush is the easiest start: the most money ever raised and a united party. Al Gore has the economy but no charisma. John McCain and Bill Bradley are real challenges. Donald Trump (Independent) is a what-if.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '2000-01-01', spendingLimit: 33780 },
    general: { publicGrant: 67560, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate at most $1,000 per election.',
      'In the primaries, the government matched individual contributions up to $250 each, up to about $16.9 million per candidate.',
      'Candidates taking matching funds could spend about $33.8 million in the primaries. George W. Bush turned the money down, raised about $100 million and spent without a limit; Steve Forbes paid his own way.',
      'Each major-party nominee received $67.56 million in public funds for the general election and could not raise private money for their campaign.',
      'Parties raised unlimited "soft money" for "issue ads" (not modeled).',
    ],
  },

  // Real finalists: Gore's four; Bush's search, led by Dick Cheney, who became the pick.
  vpShortlist: {
    D: [
      { id: 'lieberman', debate: 60, name: 'Joe Lieberman', home: 'CT', ideology: -10 },
      { id: 'edwards00', debate: 60, name: 'John Edwards', home: 'NC', ideology: -20 },
      { id: 'kerry00', debate: 55, name: 'John Kerry', home: 'MA', ideology: -35 },
      { id: 'gephardt00', debate: 55, name: 'Dick Gephardt', home: 'MO', ideology: -30 },
    ],
    R: [
      { id: 'cheney', debate: 65, name: 'Dick Cheney', home: 'WY', ideology: 55 },
      { id: 'danforth', debate: 55, name: 'John Danforth', home: 'MO', ideology: 30 },
      { id: 'keating', debate: 50, name: 'Frank Keating', home: 'OK', ideology: 50 },
      { id: 'hagel', debate: 50, name: 'Chuck Hagel', home: 'NE', ideology: 40 },
      { id: 'ridge00', debate: 50, name: 'Tom Ridge', home: 'PA', ideology: 20 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -19, 'South'), S('AK', 'Alaska', 3, -32, 'West'), S('AZ', 'Arizona', 8, -10, 'West'),
    S('AR', 'Arkansas', 6, -10, 'South'), S('CA', 'California', 54, 8, 'West'), S('CO', 'Colorado', 8, -11, 'West'),
    S('CT', 'Connecticut', 8, 14, 'NE'), S('DE', 'Delaware', 3, 9, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 25, -4, 'South'), S('GA', 'Georgia', 13, -16, 'South'), S('HI', 'Hawaii', 4, 16, 'West'),
    S('ID', 'Idaho', 4, -44, 'West'), S('IL', 'Illinois', 22, 8, 'Midwest'), S('IN', 'Indiana', 12, -20, 'Midwest'),
    S('IA', 'Iowa', 7, -4, 'Midwest'), S('KS', 'Kansas', 6, -24, 'Midwest'), S('KY', 'Kentucky', 8, -20, 'South'),
    S('LA', 'Louisiana', 9, -12, 'South'), S('ME', 'Maine', 4, 2, 'NE'), S('MD', 'Maryland', 10, 12, 'NE'),
    S('MA', 'Massachusetts', 12, 25, 'NE'), S('MI', 'Michigan', 18, 1, 'Midwest'), S('MN', 'Minnesota', 10, -1, 'Midwest'),
    S('MS', 'Mississippi', 7, -22, 'South'), S('MO', 'Missouri', 11, -8, 'Midwest'), S('MT', 'Montana', 3, -28, 'West'),
    S('NE', 'Nebraska', 5, -33, 'Midwest'), S('NV', 'Nevada', 4, -8, 'West'), S('NH', 'New Hampshire', 4, -5, 'NE'),
    S('NJ', 'New Jersey', 15, 12, 'NE'), S('NM', 'New Mexico', 5, -4, 'West'), S('NY', 'New York', 33, 21, 'NE'),
    S('NC', 'North Carolina', 14, -18, 'South'), S('ND', 'North Dakota', 3, -31, 'Midwest'), S('OH', 'Ohio', 21, -8, 'Midwest'),
    S('OK', 'Oklahoma', 8, -27, 'South'), S('OR', 'Oregon', 7, -3, 'West'), S('PA', 'Pennsylvania', 23, 0, 'NE'),
    S('RI', 'Rhode Island', 4, 27, 'NE'), S('SC', 'South Carolina', 8, -20, 'South'), S('SD', 'South Dakota', 3, -28, 'Midwest'),
    S('TN', 'Tennessee', 11, -10, 'South'), S('TX', 'Texas', 32, -23, 'South'), S('UT', 'Utah', 5, -44, 'West'),
    S('VT', 'Vermont', 3, 8, 'NE'), S('VA', 'Virginia', 13, -12, 'South'), S('WA', 'Washington', 11, 2, 'West'),
    S('WV', 'West Virginia', 5, -11, 'South'), S('WI', 'Wisconsin', 11, -3, 'Midwest'), S('WY', 'Wyoming', 3, -44, 'West')
  ],

  calendar: [
    C('2000-01-24', 'IA', 'D', 47, 'caucus'), C('2000-02-01', 'NH', 'D', 22, 'primary'), C('2000-02-29', 'WA', 'D', 75, 'caucus'),
    C('2000-03-07', 'CA', 'D', 367, 'primary'), C('2000-03-07', 'CT', 'D', 54, 'primary'), C('2000-03-07', 'GA', 'D', 77, 'primary'),
    C('2000-03-07', 'HI', 'D', 20, 'caucus'), C('2000-03-07', 'ID', 'D', 18, 'caucus'), C('2000-03-07', 'ME', 'D', 23, 'primary'),
    C('2000-03-07', 'MD', 'D', 68, 'primary'), C('2000-03-07', 'MA', 'D', 93, 'primary'), C('2000-03-07', 'MO', 'D', 75, 'primary'),
    C('2000-03-07', 'NY', 'D', 243, 'primary'), C('2000-03-07', 'ND', 'D', 14, 'caucus'), C('2000-03-07', 'OH', 'D', 146, 'primary'),
    C('2000-03-07', 'RI', 'D', 22, 'primary'), C('2000-03-07', 'VT', 'D', 15, 'primary'), C('2000-03-09', 'SC', 'D', 43, 'caucus'),
    C('2000-03-10', 'CO', 'D', 51, 'primary'), C('2000-03-10', 'UT', 'D', 24, 'primary'), C('2000-03-11', 'AZ', 'D', 47, 'primary'),
    C('2000-03-11', 'MI', 'D', 129, 'caucus'), C('2000-03-11', 'MN', 'D', 74, 'caucus'), C('2000-03-11', 'KS', 'D', 36, 'caucus'),
    C('2000-03-12', 'NV', 'D', 20, 'caucus'), C('2000-03-14', 'FL', 'D', 161, 'primary'), C('2000-03-14', 'LA', 'D', 61, 'primary'),
    C('2000-03-14', 'MS', 'D', 37, 'primary'), C('2000-03-14', 'OK', 'D', 45, 'primary'), C('2000-03-14', 'TN', 'D', 68, 'primary'),
    C('2000-03-14', 'TX', 'D', 194, 'primary'), C('2000-03-21', 'IL', 'D', 161, 'primary'), C('2000-03-25', 'WY', 'D', 13, 'caucus'),
    C('2000-03-27', 'DE', 'D', 15, 'caucus'), C('2000-04-02', 'PR', 'D', 51, 'caucus'), C('2000-04-04', 'PA', 'D', 161, 'primary'),
    C('2000-04-04', 'WI', 'D', 77, 'primary'), C('2000-04-15', 'VA', 'D', 79, 'caucus'), C('2000-04-22', 'AK', 'D', 13, 'caucus'),
    C('2000-05-02', 'DC', 'D', 17, 'primary'), C('2000-05-02', 'IN', 'D', 72, 'primary'), C('2000-05-02', 'NC', 'D', 86, 'primary'),
    C('2000-05-09', 'NE', 'D', 26, 'primary'), C('2000-05-09', 'WV', 'D', 30, 'primary'), C('2000-05-16', 'OR', 'D', 47, 'primary'),
    C('2000-05-23', 'AR', 'D', 37, 'primary'), C('2000-05-23', 'KY', 'D', 49, 'primary'), C('2000-06-06', 'AL', 'D', 54, 'primary'),
    C('2000-06-06', 'MT', 'D', 17, 'primary'), C('2000-06-06', 'NJ', 'D', 105, 'primary'), C('2000-06-06', 'NM', 'D', 26, 'primary'),
    C('2000-06-06', 'SD', 'D', 15, 'primary'),
    C('2000-01-24', 'AK', 'R', 23, 'caucus'), C('2000-01-24', 'IA', 'R', 25, 'caucus'), C('2000-02-01', 'NH', 'R', 17, 'primary'),
    C('2000-02-07', 'HI', 'R', 14, 'caucus'), C('2000-02-08', 'DE', 'R', 12, 'primary'), C('2000-02-19', 'SC', 'R', 37, 'primary', 'wta'),
    C('2000-02-22', 'AZ', 'R', 30, 'primary', 'wta'), C('2000-02-22', 'MI', 'R', 58, 'primary'), C('2000-02-23', 'NV', 'R', 17, 'caucus'),
    C('2000-02-27', 'PR', 'R', 14, 'primary'), C('2000-02-29', 'VA', 'R', 56, 'primary'), C('2000-02-29', 'WA', 'R', 37, 'primary'),
    C('2000-02-29', 'ND', 'R', 19, 'caucus'), C('2000-03-07', 'CA', 'R', 162, 'primary', 'wta'), C('2000-03-07', 'CT', 'R', 25, 'primary'),
    C('2000-03-07', 'GA', 'R', 54, 'primary', 'wta'), C('2000-03-07', 'ME', 'R', 14, 'primary'), C('2000-03-07', 'MD', 'R', 31, 'primary', 'wta'),
    C('2000-03-07', 'MA', 'R', 37, 'primary'), C('2000-03-07', 'MN', 'R', 34, 'caucus'), C('2000-03-07', 'MO', 'R', 35, 'primary', 'wta'),
    C('2000-03-07', 'NY', 'R', 101, 'primary', 'district'), C('2000-03-07', 'OH', 'R', 69, 'primary'), C('2000-03-07', 'RI', 'R', 14, 'primary'),
    C('2000-03-07', 'VT', 'R', 12, 'primary'), C('2000-03-10', 'WY', 'R', 22, 'caucus'), C('2000-03-10', 'CO', 'R', 40, 'primary'),
    C('2000-03-10', 'UT', 'R', 29, 'primary'), C('2000-03-14', 'FL', 'R', 80, 'primary', 'wta'), C('2000-03-14', 'LA', 'R', 29, 'primary'),
    C('2000-03-14', 'MS', 'R', 33, 'primary'), C('2000-03-14', 'OK', 'R', 38, 'primary'), C('2000-03-14', 'TN', 'R', 37, 'primary'),
    C('2000-03-14', 'TX', 'R', 124, 'primary'), C('2000-03-21', 'IL', 'R', 74, 'primary', 'district'), C('2000-04-04', 'PA', 'R', 78, 'primary', 'district'),
    C('2000-04-04', 'WI', 'R', 37, 'primary'), C('2000-05-02', 'IN', 'R', 55, 'primary'), C('2000-05-02', 'NC', 'R', 62, 'primary'),
    C('2000-05-02', 'DC', 'R', 15, 'primary'), C('2000-05-09', 'NE', 'R', 9, 'primary'), C('2000-05-09', 'WV', 'R', 18, 'primary'),
    C('2000-05-16', 'OR', 'R', 24, 'primary'), C('2000-05-23', 'AR', 'R', 24, 'primary'), C('2000-05-23', 'ID', 'R', 28, 'primary'),
    C('2000-05-23', 'KY', 'R', 31, 'primary'), C('2000-05-25', 'KS', 'R', 35, 'caucus'), C('2000-06-06', 'AL', 'R', 44, 'primary'),
    C('2000-06-06', 'MT', 'R', 23, 'primary'), C('2000-06-06', 'NJ', 'R', 54, 'primary', 'wta'), C('2000-06-06', 'NM', 'R', 21, 'primary'),
    C('2000-06-06', 'SD', 'R', 22, 'primary')
  ],

  debates: [
    { date: '1999-10-27', phase: 'primary', party: 'D', title: 'Dartmouth town hall, Hanover', topics: ['health', 'education', 'economy', 'taxes'],
      note: 'The first Gore–Bradley meeting, before 300 New Hampshire voters at Dartmouth College.' },
    { date: '1999-10-28', phase: 'primary', party: 'R', title: 'Dartmouth forum, Hanover', topics: ['taxes', 'education', 'world', 'socsec'], absent: ['bush00'],
      note: 'George W. Bush skipped it, and his rivals said so.' },
    { date: '1999-12-02', phase: 'primary', party: 'R', title: 'New Hampshire debate, Manchester', topics: ['taxes', 'world', 'education', 'economy'] },
    { date: '2000-01-08', phase: 'primary', party: 'D', title: 'Iowa forum (game)', topics: ['health', 'economy', 'education', 'socsec'] },
    { date: '2000-01-10', phase: 'primary', party: 'R', title: 'Iowa forum (game)', topics: ['taxes', 'socsec', 'education', 'world'] },
    { date: '2000-02-15', phase: 'primary', party: 'R', title: 'South Carolina debate', topics: ['taxes', 'world', 'education', 'health'],
      note: 'Days before a bitter South Carolina primary. Bush and McCain argued over who went negative first.' },
    { date: '2000-02-21', phase: 'primary', party: 'D', title: 'Apollo Theater debate, Harlem', topics: ['education', 'health', 'economy', 'taxes'],
      note: 'Bradley dared Gore to "walk down the hall" and ask Clinton to ban racial profiling.' },
    { date: '2000-10-03', phase: 'general', title: 'Bush–Gore debate, Boston', topics: ['taxes', 'socsec', 'health', 'education'],
      note: 'At the University of Massachusetts Boston. Ralph Nader was turned away at the door.',
      traps: [{ who: 'gore', issue: 'taxes', label: 'Sigh loudly and shake your head while Bush answers', points: -8,
        feedback: 'Gore\'s sighs and eye-rolling were picked up by the microphones, and they became the story of the debate. It really happened.' }] },
    { date: '2000-10-05', phase: 'vp', title: 'Cheney–Lieberman debate, Danville', topics: ['economy', 'world', 'taxes'] },
    { date: '2000-10-11', phase: 'general', title: 'Bush–Gore debate, Winston-Salem', topics: ['world', 'education', 'health', 'economy'],
      note: 'At Wake Forest University, seated at a table.' },
    { date: '2000-10-17', phase: 'general', title: 'Town hall debate, St. Louis', topics: ['health', 'education', 'taxes', 'socsec'],
      note: 'At Washington University in St. Louis.',
      traps: [{ who: 'gore', issue: 'health', label: 'Walk right up to Bush while he is answering', points: -4,
        feedback: 'Gore stepped toward Bush mid-answer. Bush gave him a nod, the audience laughed, and the moment went to Bush. It really happened.' }] },
  ],

  events: [
    { id: 'straight-talk', date: '1999-10-15', target: 'mccain', title: 'The Straight Talk Express',
      text: 'Bush has the money and the party. You could skip Iowa and live on a bus in New Hampshire, taking every question reporters ask.',
      choices: [
        { label: 'Skip Iowa and bet everything on New Hampshire', effects: { momentum: 2, org: 2 } },
        { label: 'Compete everywhere, starting in Iowa', effects: { money: -500 } },
      ],
      real: [{ who: 'mccain', choice: 0, text: 'McCain skipped Iowa, held more than 100 town halls in New Hampshire, and rode the Straight Talk Express with reporters aboard.' }] },
    { id: 'pop-quiz', date: '1999-11-04', target: 'bush00', title: 'The pop quiz',
      text: 'A Boston TV reporter asks you to name the leaders of Chechnya, Taiwan, India and Pakistan.',
      choices: [
        { label: 'Try to answer', effects: { momentum: -2 } },
        { label: 'Say a president needs good advisers, not trivia', effects: { momentum: -1 } },
      ],
      real: [{ who: 'bush00', choice: 0, text: 'Bush could name only Taiwan\'s leader, partly. The quiz fed doubts about his knowledge of the world.' }] },
    { id: 'bradley-heart', date: '1999-12-10', target: 'bradley', title: 'An irregular heartbeat',
      text: 'You have had episodes of a harmless irregular heartbeat on the trail. Reporters are starting to ask.',
      choices: [
        { label: 'Tell the press right away and release your records', effects: { momentum: -1 } },
        { label: 'Keep it private', effects: { momentum: -3 } },
      ],
      real: [{ who: 'bradley', choice: 0, text: 'Bradley disclosed the episodes in December 1999. More came in January, just before Iowa.' }] },
    { id: 'confederate-flag', date: '2000-01-10', target: 'mccain', title: 'The Confederate flag',
      text: 'South Carolina is fighting over the Confederate flag on top of its capitol. Reporters ask what you think.',
      choices: [
        { label: 'Call it a symbol of heritage and leave it to the state', effects: { momentum: 1 } },
        { label: 'Say it should come down', effects: { momentum: -1, nationalShift: 1 } },
      ],
      real: [{ who: 'mccain', choice: 0, text: 'McCain called the flag a symbol of heritage. After the primary he said he had not been honest, for fear of losing.' }] },
    { id: 'nh-loss', date: '2000-02-02', target: 'bush00', title: 'After New Hampshire',
      text: 'McCain beat you by 18 points in New Hampshire. South Carolina votes in less than three weeks.',
      choices: [
        { label: 'Open in South Carolina at Bob Jones University', effects: { momentum: 1, nationalShift: -1 } },
        { label: 'Start in a suburb and stay positive', effects: { momentum: -1 } },
      ],
      real: [{ who: 'bush00', choice: 0, text: 'Bush spoke at Bob Jones University on February 2, a school that then banned interracial dating. He won South Carolina, then apologized to New York\'s Catholic cardinal for not speaking out against its anti-Catholic views.' }] },
    { id: 'agents', date: '2000-02-28', target: 'mccain', title: '"Agents of intolerance"',
      text: 'You lost South Carolina after a brutal campaign. Virginia votes tomorrow.',
      choices: [
        { label: 'Call Pat Robertson and Jerry Falwell "agents of intolerance"', effects: { momentum: -1, nationalShift: 1 } },
        { label: 'Stay on reform and leave them alone', effects: {} },
      ],
      real: [{ who: 'mccain', choice: 0, text: 'McCain attacked the two religious-right leaders in Virginia Beach on February 28. He lost Virginia the next day.' }] },
    { id: 'elian', date: '2000-03-30', target: 'gore', title: 'Elián González',
      text: 'The Clinton administration wants to send six-year-old Elián González back to his father in Cuba. Florida\'s Cuban Americans want him to stay.',
      choices: [
        { label: 'Break with the administration: let him stay while courts decide', effects: { momentum: -1, org: 1 } },
        { label: 'Back the administration', effects: { momentum: -1 } },
      ],
      real: [{ who: 'gore', choice: 0, text: 'Gore broke with Clinton and backed letting Elián stay. Critics called it pandering to Florida.' }] },
    { id: 'personal-accounts', date: '2000-05-15', target: 'bush00', title: 'Touching the third rail',
      text: 'Social Security is "the third rail" of politics. Your advisers want you to propose letting younger workers invest part of their payroll taxes.',
      choices: [
        { label: 'Propose personal accounts', effects: { momentum: 1 } },
        { label: 'Leave Social Security alone', effects: {} },
      ],
      real: [{ who: 'bush00', choice: 0, text: 'Bush proposed personal accounts in May 2000. Gore attacked it as a risky scheme.' }] },
    { id: 'the-kiss', date: '2000-08-17', target: 'gore', title: 'My own man',
      text: 'You accept the nomination tonight. You need to step out of Bill Clinton\'s shadow.',
      choices: [
        { label: 'Kiss your wife, then say "I stand here tonight as my own man"', effects: { momentum: 3 } },
        { label: 'Give a speech thanking the President', effects: { momentum: 1 } },
      ],
      real: [{ who: 'gore', choice: 0, text: 'Gore gave Tipper a long kiss on stage and said he was running "as my own man." He took the lead in the polls.' }] },
    { id: 'open-mic', date: '2000-09-04', target: 'bush00', title: 'The open mic',
      text: 'On a Labor Day stage, you whisper an insult about a New York Times reporter to Dick Cheney. A microphone picks it up.',
      choices: [
        { label: 'Say you regret it was picked up by the microphone', effects: { momentum: -1 } },
        { label: 'Apologize to the reporter', effects: { momentum: -1, org: -1 } },
      ],
      real: [{ who: 'bush00', choice: 0, text: 'Bush said he regretted that the remark was picked up, not that he made it.' }] },
    { id: 'rats', date: '2000-09-12', target: 'bush00', title: 'The "RATS" ad',
      text: 'Reports say a Republican ad on Gore\'s drug plan briefly flashes the word "RATS" across the screen.',
      choices: [
        { label: 'Say it was unintentional and pull the ad', effects: { momentum: -1 } },
        { label: 'Leave the ad up', effects: { momentum: -2 } },
      ],
      real: [{ who: 'bush00', choice: 0, text: 'Bush called it unintentional, and the party pulled the ad.' }] },
    { id: 'without-clinton', date: '2000-10-20', target: 'gore', title: 'Call in Clinton?',
      text: 'The race is tied. President Clinton is the best campaigner in the party, but he reminds swing voters of the Lewinsky scandal.',
      choices: [
        { label: 'Keep Clinton off the trail', effects: { org: 1 } },
        { label: 'Send Clinton to Arkansas, Tennessee and the Midwest', effects: { momentum: 1, nationalShift: 1 } },
      ],
      real: [{ who: 'gore', choice: 0, text: 'Gore mostly kept Clinton off the trail. He lost both Arkansas and his home state of Tennessee.' }] },
    { id: 'nader-voters', date: '2000-10-25', target: 'gore', title: 'Ralph Nader',
      text: 'Nader is pulling 5 to 10 percent in Oregon, Washington, Minnesota and Wisconsin, states you need.',
      choices: [
        { label: 'Tell liberals a vote for Nader is a vote for Bush', effects: { momentum: 1 } },
        { label: 'Ignore him', effects: {} },
      ],
      real: [{ who: 'gore', choice: 0, text: 'Gore and his allies spent the last weeks warning that a Nader vote helped Bush. Nader still won 97,488 votes in Florida.' }] },
    { id: 'dui', date: '2000-11-02', target: 'bush00', title: 'An old arrest',
      text: 'Five days before the election, a TV station reports that you were arrested for drunk driving in Maine in 1976.',
      choices: [
        { label: 'Admit it right away: "I\'m not proud of that"', effects: { momentum: -1 } },
        { label: 'Refuse to comment', effects: { momentum: -3 } },
      ],
      real: [{ who: 'bush00', choice: 0, text: 'Bush confirmed it the same night. His aides believe it cost him votes in the final days.' }] },

    // Donald Trump what-if events (only when you run as him).
    { id: 'trump-king00', date: '1999-10-07', target: 'trump00', title: 'Back on Larry King',
      text: 'Larry King asks whether you are running, and who your running mate would be.',
      choices: [
        { label: 'Form a committee and name Oprah as your dream running mate', effects: { momentum: 2 } },
        { label: 'Say you\'ll only decide after the holidays', effects: { org: 1 } },
      ],
      real: [{ who: 'trump00', choice: 0, text: 'On October 7, 1999, Trump announced an exploratory committee on Larry King Live and said Oprah Winfrey would be his first choice for running mate.' }] },
    { id: 'trump-book00', date: '2000-01-03', target: 'trump00', title: 'The America We Deserve',
      text: 'Your book on what you would do as president is coming out.',
      choices: [
        { label: 'Tour with it: pay off the debt, universal health care, get tough on trade', effects: { momentum: 1, money: 200 } },
        { label: 'Skip the tour and build a ballot team', effects: { org: 3 } },
      ],
      real: [{ who: 'trump00', choice: 0, text: 'The America We Deserve came out in January 2000, calling for a one-time tax on the very rich to pay off the national debt.' }] },
    { id: 'trump-quit00', date: '2000-02-14', target: 'trump00', title: 'Is it worth it?',
      text: 'The Reform Party is tearing itself apart, and Jesse Ventura, your biggest backer, just quit it.',
      choices: [
        { label: 'Stay in as an independent', effects: { momentum: 1 } },
        { label: 'Quit on the Today show, calling the party a mess', effects: { momentum: -6, nationalShift: -6 } },
      ],
      real: [{ who: 'trump00', choice: 1, text: 'Trump quit on February 14, 2000, the day after Ventura left the party, saying it could not give a candidate the support needed to win.' }] },
  ],
};
