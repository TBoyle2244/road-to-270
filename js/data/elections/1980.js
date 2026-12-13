// 1980 presidential election. DRAFT: not on the start screen yet (see docs/1980-todo.md).
// Sources: Wikipedia "1980 Democratic Party presidential primaries", "1980 Republican Party presidential
// primaries", "1980 Democratic National Convention", "1980 United States presidential election"
// (state results, debates). 1980 Electoral College apportionment is the same as 1976 (1970 census).
// One contest per party per state, dated at the first stage of that state's process where known.
// Democrats: 1980 national rules banned winner-take-all and loophole primaries, so every contest is proportional.
// Republicans: states chose their own rules; only California's winner-take-all primary is confirmed so far.
// Candidate ratings, ideology and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real
// 1980 margin with the nominees' home-state and regional pull removed, shifted 6 points toward the Democrats
// so the fall starts closer than the final result (polls were close until the last week).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1980,
  startDate: '1979-11-05',
  electionDay: '1980-11-04',
  conventions: { D: '1980-08-11', R: '1980-07-14' },
  houseControl: 'D',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 1674, R: 996 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'The winner of each congressional district takes that district\'s delegates.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },

  realNominees: { D: { name: 'Jimmy Carter', vp: 'Walter Mondale' }, R: { name: 'Ronald Reagan', vp: 'George H. W. Bush' } },
  // Who carried each state in 1980.
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'R', CA: 'R', CO: 'R', CT: 'R', DE: 'R', DC: 'D', FL: 'R', GA: 'D', HI: 'D', ID: 'R',
    IL: 'R', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'R', ME: 'R', MD: 'D', MA: 'R', MI: 'R', MN: 'D', MS: 'R', MO: 'R', MT: 'R',
    NE: 'R', NV: 'R', NH: 'R', NJ: 'R', NM: 'R', NY: 'R', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'R', PA: 'R', RI: 'D', SC: 'R',
    SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'R', VA: 'R', WA: 'R', WV: 'D', WI: 'R', WY: 'R' },
  historicalResult: 'In real life, Ronald Reagan beat Jimmy Carter 489 to 49 electoral votes. John Anderson, running as an independent, won 6.6% of the vote.',
  blurb: 'Inflation is in double digits, Americans are held hostage in Iran, and the Soviet Union has invaded Afghanistan. President Carter faces a challenge from Ted Kennedy in his own party. On the Republican side, Ronald Reagan is the front-runner in a crowded field, and George H. W. Bush is about to surprise him in Iowa.',

  // Issues of 1980. Appeal numbers are game estimates: primary appeal by party, general appeal, and extra pull by region.
  issues: [
    { id: 'inflation', name: 'Inflation and the economy', salience: { NE: 1, South: 1, Midwest: 1.3, West: 1 }, options: [
      { id: 'restraint', label: 'Balance the budget to beat inflation', lean: 20, appeal: { D: 0, R: 3, general: 1.5 }, regions: { West: 1, South: 0.5 } },
      { id: 'jobs', label: 'Wage-price controls and a jobs program', lean: -55, appeal: { D: 2.5, R: -3, general: -0.5 }, regions: { NE: 1, Midwest: 1 } } ] },
    { id: 'taxes', name: 'Taxes', salience: { NE: 1, South: 1, Midwest: 1, West: 1.2 }, options: [
      { id: 'cut', label: 'A 30% across-the-board tax cut', lean: 50, appeal: { D: -1.5, R: 3, general: 1.5 }, regions: { West: 1, South: 0.5 } },
      { id: 'wait', label: 'No big tax cut until inflation falls', lean: -10, appeal: { D: 1.5, R: -1, general: 0 }, regions: { NE: 0.5 } } ] },
    { id: 'iran', name: 'The hostages in Iran', salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'patience', label: 'Patience and diplomacy to bring them home', lean: -20, appeal: { D: 1.5, R: -1.5, general: 0 }, regions: { NE: 0.5 } },
      { id: 'tough', label: 'Stop the drift: get tough with Iran', lean: 45, appeal: { D: -0.5, R: 3, general: 1.5 }, regions: { South: 1, West: 1 } } ] },
    { id: 'defense', name: 'Defense and the Soviet Union', salience: { NE: 0.9, South: 1.2, Midwest: 1, West: 1.1 }, options: [
      { id: 'buildup', label: 'A big defense buildup', lean: 50, appeal: { D: -0.5, R: 3, general: 1.5 }, regions: { South: 1.5, West: 1 } },
      { id: 'salt', label: 'Arms control: the SALT II treaty', lean: -40, appeal: { D: 2, R: -2.5, general: -0.5 }, regions: { NE: 1 } } ] },
    { id: 'era', name: 'The Equal Rights Amendment', salience: { NE: 1, South: 0.9, Midwest: 1, West: 1 }, options: [
      { id: 'support', label: 'Ratify the ERA', lean: -30, appeal: { D: 2.5, R: -1, general: 0.5 }, regions: { NE: 1, West: 0.5 } },
      { id: 'oppose', label: 'Oppose the ERA', lean: 55, appeal: { D: -2, R: 2, general: -0.5 }, regions: { South: 1.5 } } ] },
    { id: 'energy', name: 'Energy and gas prices', salience: { NE: 1.1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'windfall', label: 'Conservation and a windfall profits tax on oil', lean: -35, appeal: { D: 2, R: -2, general: 0 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'decontrol', label: 'Decontrol oil and drill more', lean: 45, appeal: { D: -1, R: 2.5, general: 1 }, regions: { South: 1, West: 1.5 } } ] },
  ],

  debateQuestions: {
    inflation: 'Prices are rising more than 13 percent a year. What would you do about inflation?',
    taxes: 'Should Congress pass a large cut in income taxes now?',
    iran: 'Fifty-two Americans are being held hostage in Tehran. What would you do to bring them home?',
    defense: 'The Soviet Union has invaded Afghanistan. How should America respond, and should the Senate ratify SALT II?',
    era: 'Do you support ratifying the Equal Rights Amendment?',
    energy: 'Gas lines are back. What is your energy policy?',
  },

  candidates: [
    { id: 'carter', stances: { inflation: 'restraint', taxes: 'wait', iran: 'patience', defense: 'salt', era: 'support', energy: 'windfall' }, name: 'Jimmy Carter', party: 'D', home: 'GA', title: 'President of the United States', ideology: -15, incumbent: true,
      ratings: { money: 75, charisma: 45, organization: 80, debate: 50 }, historicalExit: null },
    { id: 'kennedy', stances: { inflation: 'jobs', taxes: 'wait', iran: 'patience', defense: 'salt', era: 'support', energy: 'windfall' }, name: 'Ted Kennedy', party: 'D', home: 'MA', title: 'U.S. Senator, Massachusetts', ideology: -65, entryDate: '1979-11-07',
      ratings: { money: 70, charisma: 75, organization: 60, debate: 55 }, historicalExit: null },
    { id: 'brown', stances: { inflation: 'restraint', taxes: 'wait', iran: 'patience', defense: 'salt', era: 'support', energy: 'windfall' }, name: 'Jerry Brown', party: 'D', home: 'CA', title: 'Governor of California', ideology: -35, entryDate: '1979-11-08',
      ratings: { money: 40, charisma: 65, organization: 30, debate: 60 }, historicalExit: '1980-04-01' },
    { id: 'reagan', stances: { inflation: 'restraint', taxes: 'cut', iran: 'tough', defense: 'buildup', era: 'oppose', energy: 'decontrol' }, name: 'Ronald Reagan', party: 'R', home: 'CA', title: 'Former Governor of California', ideology: 70, entryDate: '1979-11-13',
      ratings: { money: 75, charisma: 90, organization: 70, debate: 75 }, historicalExit: null },
    { id: 'bush', stances: { inflation: 'restraint', taxes: 'wait', iran: 'tough', defense: 'buildup', era: 'support', energy: 'decontrol' }, name: 'George H. W. Bush', party: 'R', home: 'TX', title: 'Former CIA Director', ideology: 30,
      ratings: { money: 70, charisma: 55, organization: 75, debate: 55 }, historicalExit: '1980-05-26' },
    { id: 'anderson', stances: { inflation: 'restraint', taxes: 'wait', iran: 'patience', defense: 'salt', era: 'support', energy: 'windfall' }, name: 'John Anderson', party: 'R', home: 'IL', title: 'U.S. Representative, Illinois', ideology: 0,
      ratings: { money: 35, charisma: 60, organization: 35, debate: 70 }, historicalExit: '1980-04-24' },
    { id: 'baker', name: 'Howard Baker', party: 'R', home: 'TN', title: 'Senate Minority Leader', ideology: 25,
      ratings: { money: 55, charisma: 55, organization: 50, debate: 60 }, historicalExit: '1980-03-05' },
    { id: 'connally', name: 'John Connally', party: 'R', home: 'TX', title: 'Former Governor of Texas', ideology: 50, noMatching: true,
      ratings: { money: 90, charisma: 65, organization: 45, debate: 60 }, historicalExit: '1980-03-09' },
    { id: 'dole', name: 'Bob Dole', party: 'R', home: 'KS', title: 'U.S. Senator, Kansas', ideology: 45,
      ratings: { money: 35, charisma: 45, organization: 30, debate: 55 }, historicalExit: '1980-03-15' },
    { id: 'crane', name: 'Phil Crane', party: 'R', home: 'IL', title: 'U.S. Representative, Illinois', ideology: 85,
      ratings: { money: 40, charisma: 45, organization: 30, debate: 50 }, historicalExit: '1980-04-17' },
  ],

  staff: [],     // TODO: real 1980 campaign staff
  endorsers: [], // TODO: real 1980 endorsers

  // Year-specific text for the How to Play guide and FAQ.
  guide: {
    delegateRules: 'Democrats: every contest is proportional (the party banned winner-take-all and loophole primaries for 1980), with at least 15% needed to win any delegates. Republicans: states chose their own rules; California is winner-take-all and the rest split delegates by vote share here.',
    lateEntrants: 'Ted Kennedy entered on November 7, 1979, and Jerry Brown the next day. Reagan formally announced on November 13.',
    matching: 'Matching money started January 1, 1980. John Connally turned it down so he could spend without a limit; he gets no match and no spending cap.',
    matchingHurts: 'Turning down matching money means every dollar has to be raised.',
    spendingReal: '$14.7 million',
    debatesIntro: 'the real 1980 Republican primary debates, the Reagan–Anderson debate, and the one Carter–Reagan debate a week before Election Day. There was no vice-presidential debate in 1980.',
    eventsSpan: '1979–80',
    whoseEvents: 'TODO',
    historyExample: 'TODO',
    historyRepeat: 'Kennedy can beat Carter, Bush can stop Reagan, and states can flip.',
    whoFirst: 'Ronald Reagan is the easiest start: charisma, money and a clear message. Jimmy Carter has the presidency but a bad economy and a primary challenge. Ted Kennedy and George H. W. Bush are real challenges.',
  },

  // Independents in the general election. John Anderson left the Republican race on April 24, 1980.
  thirdParty: [
    { id: 'anderson-ind', from: 'anderson', startDate: '1980-04-24', name: 'John Anderson', title: 'U.S. Representative, Illinois, running as an independent', home: 'IL', ideology: 0,
      share: 6.6, draws: { D: 0.55, R: 0.45 }, real: 'Won 6.6% of the national vote and no states',
      guide: 'Left the Republican race on April 24, 1980, and ran as an independent. He won 6.6% nationally and did best in New England and the West.',
      guideHurts: 'He pulls from both sides, a little more from the Democrat.' },
  ],

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  // Real campaign-finance rules for 1980 (Federal Election Campaign Act as amended). TODO: verify figures against FEC records.
  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '1980-01-01', spendingLimit: 14700 },
    general: { publicGrant: 29400, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate at most $1,000 per election.',
      'In the primaries, the government matched individual contributions up to $250 each for candidates who qualified.',
      'Candidates taking matching funds could spend about $14.7 million in the primaries.',
      'John Connally refused matching funds so he could spend without a limit.',
      'Each major-party nominee received $29.4 million in public funds for the general election and could not raise private money for their campaign.',
    ],
  },

  vpShortlist: { // TODO: confirm real shortlists
    D: [
      { id: 'mondale', debate: 65, name: 'Walter Mondale', home: 'MN', ideology: -50 },
    ],
    R: [
      { id: 'bushvp', debate: 55, name: 'George H. W. Bush', home: 'TX', ideology: 30 },
      { id: 'fordvp', debate: 50, name: 'Gerald Ford', home: 'MI', ideology: 25 },
      { id: 'bakervp', debate: 60, name: 'Howard Baker', home: 'TN', ideology: 25 },
      { id: 'laxalt', debate: 50, name: 'Paul Laxalt', home: 'NV', ideology: 70 },
      { id: 'kemp', debate: 55, name: 'Jack Kemp', home: 'NY', ideology: 60 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -1, 'South'), S('AK', 'Alaska', 3, -20, 'West'), S('AZ', 'Arizona', 6, -24, 'West'),
    S('AR', 'Arkansas', 6, -1, 'South'), S('CA', 'California', 45, -3, 'West'), S('CO', 'Colorado', 7, -16, 'West'),
    S('CT', 'Connecticut', 8, -4, 'NE'), S('DE', 'Delaware', 3, 4, 'NE'), S('DC', 'District of Columbia', 3, 67, 'NE'),
    S('FL', 'Florida', 17, -17, 'South'), S('GA', 'Georgia', 12, 13, 'South'), S('HI', 'Hawaii', 4, 10, 'West'),
    S('ID', 'Idaho', 4, -33, 'West'), S('IL', 'Illinois', 26, -2, 'Midwest'), S('IN', 'Indiana', 13, -12, 'Midwest'),
    S('IA', 'Iowa', 8, -7, 'Midwest'), S('KS', 'Kansas', 7, -19, 'Midwest'), S('KY', 'Kentucky', 9, -1, 'South'),
    S('LA', 'Louisiana', 10, -5, 'South'), S('ME', 'Maine', 4, 3, 'NE'), S('MD', 'Maryland', 10, 9, 'NE'),
    S('MA', 'Massachusetts', 14, 6, 'NE'), S('MI', 'Michigan', 21, 0, 'Midwest'), S('MN', 'Minnesota', 10, 10, 'Midwest'),
    S('MS', 'Mississippi', 7, -1, 'South'), S('MO', 'Missouri', 12, -1, 'Midwest'), S('MT', 'Montana', 4, -16, 'West'),
    S('NE', 'Nebraska', 5, -33, 'Midwest'), S('NV', 'Nevada', 3, -28, 'West'), S('NH', 'New Hampshire', 4, -23, 'NE'),
    S('NJ', 'New Jersey', 17, -7, 'NE'), S('NM', 'New Mexico', 4, -10, 'West'), S('NY', 'New York', 41, 3, 'NE'),
    S('NC', 'North Carolina', 13, -2, 'South'), S('ND', 'North Dakota', 3, -32, 'Midwest'), S('OH', 'Ohio', 25, -5, 'Midwest'),
    S('OK', 'Oklahoma', 8, -26, 'South'), S('OR', 'Oregon', 6, -2, 'West'), S('PA', 'Pennsylvania', 27, -1, 'NE'),
    S('RI', 'Rhode Island', 4, 16, 'NE'), S('SC', 'South Carolina', 8, -2, 'South'), S('SD', 'South Dakota', 4, -23, 'Midwest'),
    S('TN', 'Tennessee', 10, 0, 'South'), S('TX', 'Texas', 26, -14, 'South'), S('UT', 'Utah', 4, -44, 'West'),
    S('VT', 'Vermont', 3, 0, 'NE'), S('VA', 'Virginia', 12, -13, 'South'), S('WA', 'Washington', 9, -4, 'West'),
    S('WV', 'West Virginia', 6, 5, 'South'), S('WI', 'Wisconsin', 11, 1, 'Midwest'), S('WY', 'Wyoming', 3, -27, 'West')
  ],

  calendar: [
    // Democrats (pledged delegates per state; caucus states dated at the first-round caucuses)
    C('1980-01-21', 'IA', 'D', 60, 'caucus'), C('1980-02-10', 'ME', 'D', 22, 'caucus'),
    C('1980-02-26', 'NH', 'D', 19, 'primary'), C('1980-02-26', 'MN', 'D', 75, 'caucus'),
    C('1980-03-04', 'MA', 'D', 111, 'primary'), C('1980-03-04', 'VT', 'D', 12, 'primary'),
    C('1980-03-11', 'AL', 'D', 45, 'primary'), C('1980-03-11', 'AK', 'D', 11, 'caucus'), C('1980-03-11', 'FL', 'D', 99, 'primary'),
    C('1980-03-11', 'GA', 'D', 63, 'primary'), C('1980-03-11', 'OK', 'D', 42, 'caucus'), C('1980-03-11', 'WA', 'D', 58, 'caucus'),
    C('1980-03-15', 'MS', 'D', 32, 'caucus'), C('1980-03-15', 'SC', 'D', 37, 'caucus'), C('1980-03-16', 'PR', 'D', 41, 'primary'),
    C('1980-03-18', 'IL', 'D', 179, 'primary'), C('1980-03-22', 'VA', 'D', 64, 'caucus'),
    C('1980-03-25', 'CT', 'D', 54, 'primary'), C('1980-03-25', 'NY', 'D', 282, 'primary'),
    C('1980-04-01', 'KS', 'D', 37, 'primary'), C('1980-04-01', 'WI', 'D', 75, 'primary'), C('1980-04-05', 'LA', 'D', 51, 'primary'),
    C('1980-04-12', 'AZ', 'D', 29, 'caucus'), C('1980-04-17', 'ID', 'D', 17, 'caucus'),
    C('1980-04-22', 'MO', 'D', 77, 'caucus'), C('1980-04-22', 'PA', 'D', 185, 'primary'), C('1980-04-26', 'MI', 'D', 141, 'caucus'),
    C('1980-05-03', 'TX', 'D', 152, 'primary'), C('1980-05-05', 'CO', 'D', 40, 'caucus'),
    C('1980-05-06', 'DC', 'D', 19, 'primary'), C('1980-05-06', 'IN', 'D', 80, 'primary'), C('1980-05-06', 'NC', 'D', 69, 'primary'),
    C('1980-05-06', 'TN', 'D', 55, 'primary'), C('1980-05-10', 'WY', 'D', 11, 'caucus'),
    C('1980-05-13', 'MD', 'D', 59, 'primary'), C('1980-05-13', 'NE', 'D', 24, 'primary'),
    C('1980-05-20', 'OR', 'D', 39, 'primary'), C('1980-05-20', 'UT', 'D', 20, 'caucus'), C('1980-05-24', 'DE', 'D', 14, 'caucus'),
    C('1980-05-27', 'AR', 'D', 33, 'primary'), C('1980-05-27', 'KY', 'D', 50, 'primary'), C('1980-05-27', 'NV', 'D', 12, 'primary'),
    C('1980-05-30', 'HI', 'D', 19, 'caucus'),
    C('1980-06-03', 'CA', 'D', 306, 'primary'), C('1980-06-03', 'MT', 'D', 19, 'primary'), C('1980-06-03', 'NJ', 'D', 113, 'primary'),
    C('1980-06-03', 'NM', 'D', 20, 'primary'), C('1980-06-03', 'OH', 'D', 161, 'primary'), C('1980-06-03', 'RI', 'D', 23, 'primary'),
    C('1980-06-03', 'SD', 'D', 19, 'primary'), C('1980-06-03', 'WV', 'D', 35, 'primary'), C('1980-06-08', 'ND', 'D', 14, 'caucus'),
    // Republicans
    C('1980-01-21', 'IA', 'R', 37, 'caucus'), C('1980-02-02', 'AR', 'R', 19, 'caucus'), C('1980-02-17', 'PR', 'R', 14, 'primary'),
    C('1980-02-26', 'NH', 'R', 22, 'primary'),
    C('1980-03-04', 'MA', 'R', 42, 'primary'), C('1980-03-04', 'VT', 'R', 19, 'primary'), C('1980-03-08', 'SC', 'R', 25, 'primary'),
    C('1980-03-11', 'AL', 'R', 27, 'primary'), C('1980-03-11', 'FL', 'R', 51, 'primary'), C('1980-03-11', 'GA', 'R', 36, 'primary'),
    C('1980-03-18', 'IL', 'R', 92, 'primary'), C('1980-03-25', 'CT', 'R', 35, 'primary'), C('1980-03-25', 'NY', 'R', 123, 'primary'),
    C('1980-04-01', 'KS', 'R', 32, 'primary'), C('1980-04-01', 'WI', 'R', 34, 'primary'), C('1980-04-05', 'LA', 'R', 31, 'primary'),
    C('1980-04-17', 'ND', 'R', 17, 'caucus'), C('1980-04-19', 'ME', 'R', 21, 'caucus'), C('1980-04-20', 'AK', 'R', 19, 'caucus'),
    C('1980-04-22', 'PA', 'R', 83, 'primary'), C('1980-04-26', 'MN', 'R', 34, 'caucus'), C('1980-04-26', 'MO', 'R', 37, 'caucus'),
    C('1980-05-03', 'TX', 'R', 80, 'primary'), C('1980-05-03', 'AZ', 'R', 28, 'caucus'), C('1980-05-03', 'OK', 'R', 34, 'caucus'),
    C('1980-05-06', 'DC', 'R', 14, 'primary'), C('1980-05-06', 'IN', 'R', 54, 'primary'), C('1980-05-06', 'NC', 'R', 40, 'primary'),
    C('1980-05-06', 'TN', 'R', 32, 'primary'), C('1980-05-10', 'WY', 'R', 19, 'caucus'),
    C('1980-05-13', 'MD', 'R', 30, 'primary'), C('1980-05-13', 'NE', 'R', 25, 'primary'), C('1980-05-17', 'DE', 'R', 12, 'caucus'),
    C('1980-05-17', 'HI', 'R', 14, 'caucus'), C('1980-05-20', 'MI', 'R', 82, 'primary'), C('1980-05-20', 'OR', 'R', 29, 'primary'),
    C('1980-05-27', 'ID', 'R', 21, 'primary'), C('1980-05-27', 'KY', 'R', 27, 'primary'), C('1980-05-27', 'NV', 'R', 17, 'primary'),
    C('1980-05-31', 'CO', 'R', 31, 'caucus'),
    C('1980-06-03', 'CA', 'R', 168, 'primary', 'wta'), C('1980-06-03', 'MS', 'R', 22, 'primary'), C('1980-06-03', 'MT', 'R', 20, 'primary'),
    C('1980-06-03', 'NJ', 'R', 66, 'primary'), C('1980-06-03', 'NM', 'R', 22, 'primary'), C('1980-06-03', 'OH', 'R', 77, 'primary'),
    C('1980-06-03', 'RI', 'R', 13, 'primary'), C('1980-06-03', 'SD', 'R', 22, 'primary'), C('1980-06-03', 'WV', 'R', 18, 'primary'),
    C('1980-06-06', 'WA', 'R', 37, 'caucus'), C('1980-06-28', 'UT', 'R', 21, 'caucus'), C('1980-03-22', 'VA', 'R', 51, 'caucus'),
  ],

  debates: [
    { date: '1980-09-21', phase: 'general', title: 'Reagan–Anderson debate, Baltimore (TODO: three-way support)', topics: ['inflation', 'taxes', 'energy', 'era'] },
    { date: '1980-10-28', phase: 'general', title: 'Carter–Reagan debate, Cleveland', topics: ['inflation', 'iran', 'defense', 'energy'] },
  ],

  events: [], // TODO: real 1979–80 events
};
