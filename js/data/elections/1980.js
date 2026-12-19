// 1980 presidential election.
// Sources: Wikipedia "1980 Democratic Party presidential primaries", "1980 Republican Party presidential
// primaries", "1980 Democratic National Convention", "1980 United States presidential election"
// (state results, debates). 1980 Electoral College apportionment is the same as 1976 (1970 census).
// One contest per party per state, dated at the first stage of that state's process where known.
// Democrats: 1980 national rules banned winner-take-all and loophole primaries, so every contest is proportional.
// Republicans: states chose their own rules; only California's winner-take-all primary is confirmed so far.
// Candidate ratings, ideology and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real
// 1980 margin with the nominees' home-state and regional pull removed, shifted 12 points toward the Democrats
// so the fall starts closer than the final result (polls were close until the last week) (re-tuned in v1.36.0 so that with the computer playing everyone, the real winner's party is favored).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1980,
  startDate: '1979-10-29',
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
  // Issue weights: how much each issue mattered nationally, from the CBS News/New York Times poll of
  // Oct 16-20, 1980 (inflation/prices 31%, the Soviet Union/war and peace 9%, unemployment 8%). Taxes, Iran,
  // energy and the ERA did not make that top list and get lower weights. The regional numbers (salience) are game estimates.
  issueSource: 'CBS News/New York Times, October 1980',
  issues: [
    { id: 'inflation', name: 'Inflation and the economy', weight: 1.6, salience: { NE: 1, South: 1, Midwest: 1.3, West: 1 }, options: [
      { id: 'restraint', label: 'Balance the budget to beat inflation', lean: 20, appeal: { D: 0, R: 3, general: 1.5 }, regions: { West: 1, South: 0.5 } },
      { id: 'jobs', label: 'Wage-price controls and a jobs program', lean: -55, appeal: { D: 2.5, R: -3, general: -0.5 }, regions: { NE: 1, Midwest: 1 } } ] },
    { id: 'taxes', name: 'Taxes', weight: 0.9, salience: { NE: 1, South: 1, Midwest: 1, West: 1.2 }, options: [
      { id: 'cut', label: 'A 30% across-the-board tax cut', lean: 50, appeal: { D: -1.5, R: 3, general: 1 }, regions: { West: 1, South: 0.5 } },
      { id: 'wait', label: 'No big tax cut until inflation falls', lean: -10, appeal: { D: 1.5, R: -1, general: 0.5 }, regions: { NE: 0.5 } } ] },
    { id: 'iran', name: 'The hostages in Iran', weight: 0.8, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'patience', label: 'Patience and diplomacy to bring them home', lean: -20, appeal: { D: 1.5, R: -1.5, general: 0.5 }, regions: { NE: 0.5 } },
      { id: 'tough', label: 'Stop the drift: get tough with Iran', lean: 45, appeal: { D: -0.5, R: 3, general: 1 }, regions: { South: 1, West: 1 } } ] },
    { id: 'defense', name: 'Defense and the Soviet Union', weight: 1.0, salience: { NE: 0.9, South: 1.2, Midwest: 1, West: 1.1 }, options: [
      { id: 'buildup', label: 'A big defense buildup', lean: 50, appeal: { D: -0.5, R: 3, general: 1 }, regions: { South: 1.5, West: 1 } },
      { id: 'salt', label: 'Arms control: the SALT II treaty', lean: -40, appeal: { D: 2, R: -2.5, general: 0 }, regions: { NE: 1 } } ] },
    { id: 'era', name: 'The Equal Rights Amendment', weight: 0.5, salience: { NE: 1, South: 0.9, Midwest: 1, West: 1 }, options: [
      { id: 'support', label: 'Ratify the ERA', lean: -30, appeal: { D: 2.5, R: -1, general: 0.5 }, regions: { NE: 1, West: 0.5 } },
      { id: 'oppose', label: 'Oppose the ERA', lean: 55, appeal: { D: -2, R: 2, general: -0.5 }, regions: { South: 1.5 } } ] },
    { id: 'energy', name: 'Energy and gas prices', weight: 0.8, salience: { NE: 1.1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'windfall', label: 'Conservation and a windfall profits tax on oil', lean: -35, appeal: { D: 2, R: -2, general: 0.5 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'decontrol', label: 'Decontrol oil and drill more', lean: 45, appeal: { D: -1, R: 2.5, general: 0.5 }, regions: { South: 1, West: 1.5 } } ] },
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
      ratings: { money: 75, charisma: 45, organization: 80, debate: 55 }, historicalExit: null },
    { id: 'kennedy', stances: { inflation: 'jobs', taxes: 'wait', iran: 'patience', defense: 'salt', era: 'support', energy: 'windfall' }, name: 'Ted Kennedy', party: 'D', home: 'MA', title: 'U.S. Senator, Massachusetts', ideology: -65, entryDate: '1979-11-07',
      ratings: { money: 70, charisma: 75, organization: 60, debate: 55 }, historicalExit: null },
    { id: 'brown', stances: { inflation: 'restraint', taxes: 'wait', iran: 'patience', defense: 'salt', era: 'support', energy: 'windfall' }, name: 'Jerry Brown', party: 'D', home: 'CA', title: 'Governor of California', ideology: -35, entryDate: '1979-11-08',
      ratings: { money: 40, charisma: 65, organization: 30, debate: 60 }, historicalExit: '1980-04-02' },
    { id: 'reagan', stances: { inflation: 'restraint', taxes: 'cut', iran: 'tough', defense: 'buildup', era: 'oppose', energy: 'decontrol' }, name: 'Ronald Reagan', party: 'R', home: 'CA', title: 'Former Governor of California', ideology: 70, entryDate: '1979-11-13',
      ratings: { money: 75, charisma: 90, organization: 75, debate: 75 }, historicalExit: null },
    { id: 'bush', stances: { inflation: 'restraint', taxes: 'wait', iran: 'tough', defense: 'buildup', era: 'support', energy: 'decontrol' }, name: 'George H. W. Bush', party: 'R', home: 'TX', title: 'Former CIA Director', ideology: 30,
      ratings: { money: 70, charisma: 55, organization: 75, debate: 55 }, historicalExit: '1980-05-26' },
    { id: 'anderson', stances: { inflation: 'restraint', taxes: 'wait', iran: 'patience', defense: 'salt', era: 'support', energy: 'windfall' }, name: 'John Anderson', party: 'R', home: 'IL', title: 'U.S. Representative, Illinois', ideology: 0,
      ratings: { money: 35, charisma: 60, organization: 35, debate: 70 }, historicalExit: '1980-04-24' },
    { id: 'baker', name: 'Howard Baker', party: 'R', home: 'TN', title: 'Senate Minority Leader', ideology: 25,
      ratings: { money: 55, charisma: 55, organization: 50, debate: 60 }, historicalExit: '1980-03-05' },
    { id: 'connally', name: 'John Connally', party: 'R', home: 'TX', title: 'Former Governor of Texas', ideology: 50, noMatching: true,
      ratings: { money: 60, charisma: 55, organization: 30, debate: 55 }, historicalExit: '1980-03-09' },
    { id: 'dole', name: 'Bob Dole', party: 'R', home: 'KS', title: 'U.S. Senator, Kansas', ideology: 45,
      ratings: { money: 35, charisma: 45, organization: 30, debate: 55 }, historicalExit: '1980-03-15' },
    { id: 'crane', name: 'Phil Crane', party: 'R', home: 'IL', title: 'U.S. Representative, Illinois', ideology: 85,
      ratings: { money: 40, charisma: 45, organization: 30, debate: 50 }, historicalExit: '1980-04-17' },
  ],

  // Campaign staff. "with" = who they worked for in 1980; they start on that team.
  // Entries marked (game) are invented hires so every campaign has options. skill (1-5 stars) is a game estimate.
  staff: [
    { id: 'hjordan', skill: 5, name: 'Hamilton Jordan', role: 'manager', with: 'carter' },
    { id: 'jpowell', skill: 4, name: 'Jody Powell', role: 'press', with: 'carter' },
    { id: 'pcaddell', skill: 5, name: 'Pat Caddell', role: 'pollster', with: 'carter' },
    { id: 'grafshoon', skill: 4, name: 'Gerald Rafshoon', role: 'admaker', with: 'carter' },
    { id: 'tkraft', skill: 4, name: 'Tim Kraft', role: 'organizer', with: 'carter' },
    { id: 'rstrauss', skill: 5, name: 'Robert Strauss', role: 'fundraiser', with: 'carter' },
    { id: 'ssmith', skill: 3, name: 'Stephen Smith', role: 'manager', with: 'kennedy' },
    { id: 'cwagner', skill: 4, name: 'Carl Wagner', role: 'organizer', with: 'kennedy' },
    { id: 'phart', skill: 4, name: 'Peter Hart', role: 'pollster', with: 'kennedy' },
    { id: 'jsears', skill: 4, name: 'John Sears', role: 'manager', with: 'reagan' },
    { id: 'rwirthlin', skill: 5, name: 'Richard Wirthlin', role: 'pollster', with: 'reagan' },
    { id: 'lnofziger', skill: 4, name: 'Lyn Nofziger', role: 'press', with: 'reagan' },
    { id: 'cblack', skill: 4, name: 'Charles Black', role: 'organizer', with: 'reagan' },
    { id: 'pdailey', skill: 3, name: 'Peter Dailey', role: 'admaker', with: 'reagan' },
    { id: 'jbaker', skill: 5, name: 'James Baker', role: 'manager', with: 'bush' },
    { id: 'dkeene', skill: 4, name: 'David Keene', role: 'organizer', with: 'bush' },
    { id: 'rmosbacher', skill: 4, name: 'Robert Mosbacher', role: 'fundraiser', with: 'bush' },
    { id: 'dgarth', skill: 4, name: 'David Garth', role: 'admaker', with: 'anderson' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former network producer (game)', role: 'press' },
    { id: 'g-pollster', skill: 2, name: 'A university pollster (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 2, name: 'A direct-mail fundraiser (game)', role: 'fundraiser' },
  ],

  // Endorsers. "real" says what they actually did in 1980; in the game anyone can win them.
  endorsers: [
    { id: 'csking', name: 'Coretta Scott King', title: 'Civil rights leader', party: 'D', home: 'GA', weight: 4, ideology: -50, real: 'Backed Carter' },
    { id: 'ayoung', name: 'Andrew Young', title: 'Former U.N. Ambassador', party: 'D', home: 'GA', weight: 3, ideology: -50, real: 'Backed Carter' },
    { id: 'koch', name: 'Ed Koch', title: 'Mayor of New York', party: 'D', home: 'NY', weight: 4, ideology: -20, real: 'Backed Carter' },
    { id: 'byrne', name: 'Jane Byrne', title: 'Mayor of Chicago', party: 'D', home: 'IL', weight: 4, ideology: -25, real: 'Backed Kennedy' },
    { id: 'fraser', name: 'Douglas Fraser', title: 'President of the United Auto Workers', party: 'D', home: 'MI', weight: 4, ideology: -50, real: 'Backed Kennedy' },
    { id: 'chavez', name: 'Cesar Chavez', title: 'United Farm Workers leader', party: 'D', home: 'CA', weight: 3, ideology: -70, real: 'Backed Kennedy' },
    { id: 'nea', name: 'National Education Association', title: 'Teachers union', party: 'D', home: 'DC', weight: 4, ideology: -40, real: 'Backed Carter' },
    { id: 'oneill', name: 'Tip O\'Neill', title: 'Speaker of the House', party: 'D', home: 'MA', weight: 5, ideology: -45, real: 'Stayed neutral and chaired the convention' },
    { id: 'goldwater', name: 'Barry Goldwater', title: 'Senator from Arizona', party: 'R', home: 'AZ', weight: 4, ideology: 65, real: 'Backed Reagan' },
    { id: 'helms', name: 'Jesse Helms', title: 'Senator from North Carolina', party: 'R', home: 'NC', weight: 4, ideology: 85, real: 'Backed Reagan' },
    { id: 'laxalt', name: 'Paul Laxalt', title: 'Senator from Nevada', party: 'R', home: 'NV', weight: 4, ideology: 65, real: 'Chaired Reagan\'s campaign' },
    { id: 'thurmond', name: 'Strom Thurmond', title: 'Senator from South Carolina', party: 'R', home: 'SC', weight: 3, ideology: 75, real: 'Backed Connally' },
    { id: 'loeb', name: 'William Loeb', title: 'Publisher of the Manchester Union Leader', party: 'R', home: 'NH', weight: 3, ideology: 80, real: 'Backed Reagan' },
    { id: 'schlafly', name: 'Phyllis Schlafly', title: 'Leader of the campaign against the ERA', party: 'R', home: 'IL', weight: 3, ideology: 85, real: 'Backed Reagan' },
    { id: 'gford', name: 'Gerald Ford', title: 'Former President', party: 'R', home: 'MI', weight: 5, ideology: 25, real: 'Stayed out of the primaries, then backed Reagan' },
  ],

  // A celebrity independent you can run as. Invented for the game: no such person ran.
  independent: {
    ballotDeadline: '1980-08-31',
    candidates: [
      { id: 'calloway', name: 'Wade Calloway', title: 'Country music superstar (game character)', home: 'TN', ideology: 20, baseShare: 14,
        blurb: 'His records sell in every truck stop in America and his TV specials top the ratings. He says Washington has forgotten working people, and voters love him for it.',
        ratings: { money: 75, charisma: 95, organization: 15, debate: 40 } },
    ],
    vpShortlist: [
      { id: 'ind-reyes', debate: 55, name: 'Adm. Tom Reyes (game)', home: 'CA', ideology: 15 },
      { id: 'ind-lindqvist', debate: 55, name: 'Sen. Karin Lindqvist (game)', home: 'MN', ideology: -15 },
      { id: 'ind-bradford', debate: 45, name: 'Hal Bradford, oil executive (game)', home: 'TX', ideology: 35 },
    ],
  },

  // Year-specific text for the How to Play guide and FAQ.
  guide: {
    delegateRules: 'Democrats: every contest is proportional (the party banned winner-take-all and loophole primaries for 1980), with at least 15% needed to win any delegates. Republicans: states chose their own rules; California is winner-take-all and the rest split delegates by vote share here.',
    lateEntrants: 'Ted Kennedy entered on November 7, 1979, Jerry Brown the next day, and Ronald Reagan on November 13; they join on those dates here. They get six weeks to build support before low polls can push them out.',
    matching: 'Matching money started January 1, 1980. John Connally turned it down so he could spend without a limit; he gets no match and no spending cap.',
    matchingHurts: 'Turning down matching money means every dollar has to be raised.',
    spendingReal: '$14.7 million',
    debatesIntro: 'the real 1980 Republican primary debates, the Reagan–Anderson debate, and the one Carter–Reagan debate a week before Election Day. There was no vice-presidential debate in 1980.',
    eventsSpan: '1979–80',
    whoseEvents: 'Play as Carter and you face the hostage crisis; play as Kennedy and you face the Roger Mudd interview.',
    historyExample: 'Brown\'s live broadcast from Madison finished his campaign.',
    realMoment: 'Some debates include a choice that really happened. Play Reagan at Nashua and you may be offered "I am paying for this microphone!" Play Carter in Cleveland and you may be offered the line about your daughter Amy.',
    realMomentHurts: 'Not every real moment was a good one.',
    historyRepeat: 'Kennedy can beat Carter, Bush can stop Reagan, and states can flip.',
    whoFirst: 'Ronald Reagan is the easiest start: charisma, money and a clear message. Jimmy Carter has the presidency but a bad economy and a primary challenge. Ted Kennedy and George H. W. Bush are real challenges. As Kennedy, the real path is the one he tried: keep Carter short of a majority, then win the convention floor by offering Jerry Brown the vice presidency and courting his delegates.',
  },

  // Independents in the general election. John Anderson left the Republican race on April 24, 1980.
  thirdParty: [
    { id: 'anderson-ind', from: 'anderson', startDate: '1980-04-24', name: 'John Anderson', title: 'U.S. Representative, Illinois, running as an independent', home: 'IL', ideology: 0,
      share: 4.6, draws: { D: 0.55, R: 0.45 }, real: 'Won 6.6% of the national vote and no states',
      guide: 'Left the Republican race on April 24, 1980, and ran as an independent. He won 6.6% nationally and did best in New England and the West.',
      guideHurts: 'He pulls from both sides, a little more from the Democrat.' },
  ],

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  // Real campaign-finance rules for 1980 (Federal Election Campaign Act as amended).
  // $14.7M primary limit: Christian Science Monitor, April 28, 1980. $29.4M general grant: the amount Carter tried to deny Reagan.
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

  // Republican list: Reagan's real 1980 shortlist. Democrats: Mondale was renominated; the others are game picks.
  vpShortlist: {
    D: [
      { id: 'mondale', debate: 65, name: 'Walter Mondale', home: 'MN', ideology: -50, keepWith: 'carter' },
      { id: 'muskie', debate: 60, name: 'Ed Muskie (game)', home: 'ME', ideology: -40 },
      { id: 'bumpers', debate: 55, name: 'Dale Bumpers (game)', home: 'AR', ideology: -25 },
      { id: 'askew', debate: 50, name: 'Reubin Askew (game)', home: 'FL', ideology: -20 },
    ],
    R: [
      { id: 'bushvp', debate: 55, name: 'George H. W. Bush', home: 'TX', ideology: 30 },
      { id: 'fordvp', debate: 50, name: 'Gerald Ford', home: 'MI', ideology: 25 },
      { id: 'bakervp', debate: 60, name: 'Howard Baker', home: 'TN', ideology: 25 },
      { id: 'laxalt', debate: 50, name: 'Paul Laxalt', home: 'NV', ideology: 70 },
      { id: 'kemp', debate: 55, name: 'Jack Kemp', home: 'NY', ideology: 60 },
      { id: 'lugar', debate: 55, name: 'Richard Lugar', home: 'IN', ideology: 40 },
      { id: 'simon', debate: 50, name: 'William Simon', home: 'NJ', ideology: 60 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, 5, 'South'), S('AK', 'Alaska', 3, -14, 'West'), S('AZ', 'Arizona', 6, -18, 'West'),
    S('AR', 'Arkansas', 6, 5, 'South'), S('CA', 'California', 45, 3, 'West'), S('CO', 'Colorado', 7, -10, 'West'),
    S('CT', 'Connecticut', 8, 2, 'NE'), S('DE', 'Delaware', 3, 10, 'NE'), S('DC', 'District of Columbia', 3, 76, 'NE'),
    S('FL', 'Florida', 17, -11, 'South'), S('GA', 'Georgia', 12, 19, 'South'), S('HI', 'Hawaii', 4, 16, 'West'),
    S('ID', 'Idaho', 4, -27, 'West'), S('IL', 'Illinois', 26, 4, 'Midwest'), S('IN', 'Indiana', 13, -6, 'Midwest'),
    S('IA', 'Iowa', 8, -1, 'Midwest'), S('KS', 'Kansas', 7, -13, 'Midwest'), S('KY', 'Kentucky', 9, 5, 'South'),
    S('LA', 'Louisiana', 10, 1, 'South'), S('ME', 'Maine', 4, 9, 'NE'), S('MD', 'Maryland', 10, 15, 'NE'),
    S('MA', 'Massachusetts', 14, 12, 'NE'), S('MI', 'Michigan', 21, 6, 'Midwest'), S('MN', 'Minnesota', 10, 16, 'Midwest'),
    S('MS', 'Mississippi', 7, 5, 'South'), S('MO', 'Missouri', 12, 5, 'Midwest'), S('MT', 'Montana', 4, -10, 'West'),
    S('NE', 'Nebraska', 5, -27, 'Midwest'), S('NV', 'Nevada', 3, -22, 'West'), S('NH', 'New Hampshire', 4, -17, 'NE'),
    S('NJ', 'New Jersey', 17, -1, 'NE'), S('NM', 'New Mexico', 4, -4, 'West'), S('NY', 'New York', 41, 9, 'NE'),
    S('NC', 'North Carolina', 13, 4, 'South'), S('ND', 'North Dakota', 3, -26, 'Midwest'), S('OH', 'Ohio', 25, 1, 'Midwest'),
    S('OK', 'Oklahoma', 8, -20, 'South'), S('OR', 'Oregon', 6, 4, 'West'), S('PA', 'Pennsylvania', 27, 5, 'NE'),
    S('RI', 'Rhode Island', 4, 22, 'NE'), S('SC', 'South Carolina', 8, 4, 'South'), S('SD', 'South Dakota', 4, -17, 'Midwest'),
    S('TN', 'Tennessee', 10, 6, 'South'), S('TX', 'Texas', 26, -8, 'South'), S('UT', 'Utah', 4, -38, 'West'),
    S('VT', 'Vermont', 3, 6, 'NE'), S('VA', 'Virginia', 12, -7, 'South'), S('WA', 'Washington', 9, 2, 'West'),
    S('WV', 'West Virginia', 6, 11, 'South'), S('WI', 'Wisconsin', 11, 7, 'Midwest'), S('WY', 'Wyoming', 3, -21, 'West')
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
    C('1980-04-01', 'KS', 'R', 35, 'primary'), C('1980-04-01', 'WI', 'R', 34, 'primary'), C('1980-04-05', 'LA', 'R', 29, 'primary'),
    C('1980-04-17', 'ND', 'R', 17, 'caucus'), C('1980-04-19', 'ME', 'R', 21, 'caucus'), C('1980-04-20', 'AK', 'R', 19, 'caucus'),
    C('1980-04-22', 'PA', 'R', 83, 'primary'), C('1980-04-26', 'MN', 'R', 34, 'caucus'), C('1980-04-26', 'MO', 'R', 37, 'caucus'),
    C('1980-05-03', 'TX', 'R', 80, 'primary'), C('1980-05-03', 'AZ', 'R', 28, 'caucus'), C('1980-05-03', 'OK', 'R', 28, 'caucus'),
    C('1980-05-06', 'DC', 'R', 14, 'primary'), C('1980-05-06', 'IN', 'R', 56, 'primary'), C('1980-05-06', 'NC', 'R', 40, 'primary'),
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
    { date: '1980-01-05', phase: 'primary', party: 'R', title: 'Des Moines Register debate', absent: ['reagan'],
      note: 'Reagan, the front-runner, skipped this Iowa debate.', topics: ['inflation', 'iran', 'energy', 'defense'] },
    { date: '1980-02-20', phase: 'primary', party: 'R', title: 'Manchester debate', topics: ['taxes', 'inflation', 'defense', 'era'] },
    { date: '1980-02-23', phase: 'primary', party: 'R', title: 'Nashua debate', participants: ['reagan', 'bush'],
      note: 'The Nashua Telegraph invited only Reagan and Bush. Reagan\'s campaign paid for the hall and brought the other candidates.',
      topics: ['taxes', 'inflation', 'iran', 'defense'],
      traps: [{ who: 'reagan', issue: 'taxes', label: 'Grab the microphone: "I am paying for this microphone!"', points: 12,
        feedback: 'When the editor tries to cut your mike, you take it back. The crowd roars, and the moment leads every newscast. It really happened.' }] },
    { date: '1980-03-13', phase: 'primary', party: 'R', title: 'Chicago debate', topics: ['taxes', 'energy', 'era', 'defense'] },
    { date: '1980-04-23', phase: 'primary', party: 'R', title: 'Houston debate', participants: ['reagan', 'bush'], topics: ['taxes', 'inflation', 'iran', 'energy'] },
    { date: '1980-09-21', phase: 'general', title: 'Reagan–Anderson debate, Baltimore', skippedBy: 'D', joinFlag: 'join3way', independents: ['anderson'],
      note: 'Carter refused to debate with Anderson on stage, so the first debate was Reagan against Anderson.', topics: ['inflation', 'taxes', 'energy', 'era'] },
    { date: '1980-10-28', phase: 'general', title: 'Carter–Reagan debate, Cleveland', topics: ['inflation', 'taxes', 'defense', 'iran'],
      traps: [
        { who: 'reagan', issue: 'taxes', label: 'Smile and say: "There you go again."', points: 10,
          feedback: 'The line disarms the attack and makes you look relaxed. It really happened.' },
        { who: 'reagan', issue: 'inflation', label: 'Ask the voters: are you better off than you were four years ago?', points: 12,
          feedback: 'Your closing question becomes the most famous line of the campaign. It really happened.' },
        { who: 'carter', issue: 'defense', label: 'Say your daughter Amy told you nuclear weapons are the biggest issue', points: -6,
          feedback: 'The line is mocked for days as the President taking advice from his 13-year-old. It really happened.' },
      ] },
  ],

  // Real events (and a few what-ifs). "real" says what the real candidates did.
  events: [
    { id: 'mudd', date: '1979-11-05', target: 'kennedy', title: 'The Roger Mudd interview',
      text: 'In a CBS interview aired the night before your announcement, Roger Mudd asks why you want to be president. Your answer rambles, and the press pounces.',
      choices: [
        { label: 'Answer it head-on in your announcement speech', effects: { momentum: -2, org: 1 } },
        { label: 'Ignore it and talk about Carter\'s failures', effects: { momentum: -4 } },
      ],
      real: [{ who: 'kennedy', choice: null, text: 'Kennedy announced at Faneuil Hall on November 7, but the interview stuck to him for months.' }] },
    { id: 'hostages', date: '1979-11-05', target: 'carter', title: 'Americans taken hostage in Tehran',
      text: 'Iranian students storm the U.S. embassy in Tehran on November 4 and take dozens of Americans hostage. The country rallies around the President.',
      choices: [
        { label: 'Freeze Iranian assets and push diplomacy', effects: { momentum: 5 } },
        { label: 'Threaten military action', effects: { momentum: 3, nationalShift: -1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter froze Iranian assets and pursued diplomacy, and his approval jumped.' }] },
    { id: 'kennedy-announces', date: '1979-11-07', target: 'kennedy', title: 'Kennedy declares',
      text: 'At Faneuil Hall in Boston you formally challenge a sitting president of your own party. What is the message?',
      choices: [
        { label: 'Run on leadership: the country is adrift', effects: { momentum: 2 } },
        { label: 'Run on the party\'s liberal causes', effects: { momentum: 1, org: 2 } },
      ],
      real: [{ who: 'kennedy', choice: 0, text: 'Kennedy argued that the country needed leadership Carter was not giving.' }] },
    { id: 'afghanistan', date: '1979-12-27', target: 'both', title: 'The Soviets invade Afghanistan',
      text: 'Soviet troops pour into Afghanistan. Détente is over, and the SALT II treaty is in trouble.',
      choices: [
        { label: 'Call for a firm response', effects: { momentum: 1 } },
        { label: 'Urge calm and keep talking to Moscow', effects: { momentum: -1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter shelved SALT II and announced sanctions, including a grain embargo and an Olympic boycott.' }] },
    { id: 'skip-iowa-debate', date: '1979-12-28', target: 'carter', title: 'The Rose Garden strategy',
      text: 'With the hostages still held, your advisers want you to stay at the White House and skip the Iowa debate with Kennedy and Brown.',
      choices: [
        { label: 'Stay in the White House and skip the debate', effects: { momentum: 2 } },
        { label: 'Go to Iowa and debate', effects: { momentum: 1, org: 1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter pulled out of the Des Moines debate, citing the hostage crisis, and stayed off the trail for months.' }] },
    { id: 'grain-embargo', date: '1980-01-04', target: 'carter', title: 'The grain embargo',
      text: 'You can punish Moscow by halting grain sales, but Iowa farmers vote in two weeks.',
      choices: [
        { label: 'Embargo the grain', effects: { momentum: 1 } },
        { label: 'Find other sanctions and spare the farmers', effects: { momentum: -1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter announced the grain embargo on January 4 and still won Iowa easily.' }] },
    { id: 'reagan-skips', date: '1980-01-04', target: 'reagan', title: 'Skip the Iowa debate?',
      text: 'As the front-runner, your team wants you to stay above the fray and skip the Des Moines Register debate.',
      choices: [
        { label: 'Skip it and stay above the fray', effects: { momentum: -2, org: 1 } },
        { label: 'Debate the field', effects: { momentum: 1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan skipped the debate and campaigned little in Iowa, then lost the caucuses to Bush.' }] },
    { id: 'olympic-boycott', date: '1980-01-20', target: 'carter', title: 'Boycott the Moscow Olympics?',
      text: 'Your advisers want the United States to stay home from the Moscow Summer Olympics unless the Soviets leave Afghanistan.',
      choices: [
        { label: 'Announce the boycott', effects: { nationalShift: 1 } },
        { label: 'Keep sports out of it', effects: { nationalShift: -1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter called for the boycott on January 20, and the United States stayed home.' }] },
    { id: 'big-mo', date: '1980-01-23', target: 'bush', title: '"Big Mo"',
      text: 'You beat Reagan in Iowa. Reporters want to know what you stand for. You want to talk about momentum.',
      choices: [
        { label: 'Talk about "Big Mo"', effects: { momentum: 3, org: -1 } },
        { label: 'Lay out a detailed agenda', effects: { momentum: 1, org: 1 } },
      ],
      real: [{ who: 'bush', choice: 0, text: 'Bush said he had "Big Mo," and critics said he never explained what he would do with it.' }] },
    { id: 'ethnic-joke', date: '1980-02-17', target: 'reagan', title: 'An ethnic joke on the bus',
      text: 'A joke you told reporters on the campaign bus, mocking Poles and Italians, makes the papers.',
      choices: [
        { label: 'Apologize right away', effects: { momentum: -1 } },
        { label: 'Say it was only a joke', effects: { momentum: -4 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan apologized, and the story faded before New Hampshire voted.' }] },
    { id: 'sears-fired', date: '1980-02-26', target: 'reagan', title: 'Fire the campaign manager?',
      text: 'Your campaign is spending fast and feuding inside. On the day of the New Hampshire primary you can replace your manager, John Sears.',
      choices: [
        { label: 'Fire Sears and bring in William Casey', effects: { org: 4, money: 100 } },
        { label: 'Keep the team together', effects: { momentum: 1, money: -100 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan fired Sears on primary day and named William Casey to run the campaign.' }] },
    { id: 'credit-controls', date: '1980-03-14', target: 'carter', title: 'Inflation hits 18 percent',
      text: 'Prices are rising at an annual rate of nearly 18 percent. Your economists propose credit controls and a balanced budget.',
      choices: [
        { label: 'Announce credit controls and budget cuts', effects: { momentum: -1, nationalShift: -1 } },
        { label: 'Wait and hope it eases', effects: { momentum: -3 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter announced credit controls on March 14. They helped tip the economy into a sharp recession that spring.' }] },
    { id: 'un-vote', date: '1980-03-04', target: 'carter', title: 'The UN vote on Israeli settlements',
      text: 'On March 1 the United States voted for a UN Security Council resolution condemning Israeli settlements, including in Jerusalem. Jewish voters and New York Democrats are angry, and the New York primary is three weeks away.',
      choices: [
        { label: 'Disavow the vote as a failure of communication', effects: { momentum: -3 } },
        { label: 'Stand by the vote on principle', effects: { momentum: -4, nationalShift: 0.5 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter said the vote was a mistake in communication. Kennedy won New York and Connecticut on March 25.' }] },
    { id: 'coppola', date: '1980-03-31', target: 'brown', title: 'Live from Madison',
      text: 'Francis Ford Coppola offers to direct a live TV broadcast of your speech the night before the Wisconsin primary.',
      choices: [
        { label: 'Go ahead with the live broadcast', effects: { momentum: -4 } },
        { label: 'Give a normal speech', effects: { momentum: 0 } },
      ],
      real: [{ who: 'brown', choice: 0, text: 'The broadcast was plagued by technical problems. Brown finished a distant third in Wisconsin and dropped out right after.' }] },
    { id: 'voodoo', date: '1980-04-10', target: 'bush', title: '"Voodoo economics"',
      text: 'Reagan promises tax cuts, more defense and a balanced budget. Do you call it what you think it is?',
      choices: [
        { label: 'Call it "voodoo economic policy"', effects: { momentum: 3 } },
        { label: 'Stick to your own plan', effects: { momentum: 0, org: 1 } },
      ],
      real: [{ who: 'bush', choice: 0, text: 'Bush called Reagan\'s plan "voodoo economic policy," a line Democrats used against him for years.' }] },
    { id: 'eagle-claw', date: '1980-04-25', target: 'carter', title: 'The rescue mission fails',
      text: 'A secret mission to rescue the hostages ends in the Iranian desert. Helicopters break down, and eight servicemen die in a collision.',
      choices: [
        { label: 'Go on TV and take full responsibility', effects: { momentum: -3, nationalShift: -1 } },
        { label: 'Blame equipment failures', effects: { momentum: -5, nationalShift: -2 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter addressed the nation and took responsibility. Secretary of State Cyrus Vance, who had opposed the mission, resigned.' }] },
    { id: 'mariel', date: '1980-05-05', target: 'carter', title: 'The Mariel boatlift',
      text: 'Castro has opened the port of Mariel, and boats carrying tens of thousands of Cubans are heading for Florida.',
      choices: [
        { label: 'Welcome them with open arms', effects: { nationalShift: -1, momentum: 1 } },
        { label: 'Try to stop the boats', effects: { nationalShift: 0, momentum: -1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter said the U.S. would welcome the refugees "with an open heart and open arms," then tried to stop the boats as the numbers grew past 100,000.' }] },
    { id: 'kennedy-fights-on', date: '1980-06-04', target: 'kennedy', title: 'Fight on to the convention?',
      text: 'You won California and New Jersey, but the President has enough delegates. Party leaders want you to quit.',
      choices: [
        { label: 'Fight on for an open convention', effects: { momentum: 2, nationalShift: -1 } },
        { label: 'Soften your attacks on the President', effects: { momentum: -3, nationalShift: 1 } },
      ],
      real: [{ who: 'kennedy', choice: 0, text: 'Kennedy stayed in and pushed to free delegates from their pledges at the convention.' }] },
    { id: 'billygate', date: '1980-07-22', target: 'carter', title: 'Billygate',
      text: 'Your brother Billy has registered as an agent of Libya after taking money from its government. The Senate opens an inquiry.',
      choices: [
        { label: 'Hold a news conference and release everything', effects: { nationalShift: -1 } },
        { label: 'Call it a family matter', effects: { nationalShift: -2 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter answered questions about it at a long news conference on August 4, which calmed the story.' }] },
    { id: 'dream-ticket', date: '1980-07-16', target: 'reagan', title: 'The Ford "dream ticket"',
      text: 'Gerald Ford might join you as running mate, but his team wants a say over key appointments, almost a co-presidency.',
      choices: [
        { label: 'Walk away and choose someone else', effects: { momentum: 1 } },
        { label: 'Keep negotiating with Ford', effects: { momentum: -2, org: -1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'The talks collapsed on July 16, and Reagan chose George H. W. Bush that night.' }] },
    { id: 'kennedy-speech', date: '1980-08-13', target: 'carter', title: '"The dream shall never die"',
      text: 'Kennedy has lost, but his convention speech brings the hall to its feet. On the last night he joins you on stage, but only for a cool handshake.',
      choices: [
        { label: 'Chase him across the stage for a unity photo', effects: { momentum: -1 } },
        { label: 'Let it go and give your speech', effects: { momentum: 0, nationalShift: -1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter followed Kennedy around the crowded stage, and the missing raised-arms photo became the story.' }] },
    { id: 'neshoba', date: '1980-08-04', target: 'reagan', title: 'The Neshoba County Fair',
      text: 'You open your fall campaign at a Mississippi fair near where three civil rights workers were murdered in 1964, and say you believe in "states\' rights."',
      choices: [
        { label: 'Stand by the speech', effects: { nationalShift: -1, momentum: 1 } },
        { label: 'Clarify that you meant local government', effects: { momentum: -1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan did not take it back. Critics said it was a signal to white Southern voters.' }] },
    { id: 'three-way', date: '1980-09-09', target: 'carter', title: 'Debate with Anderson on stage?',
      text: 'The League of Women Voters invites Anderson to the first debate. Your campaign thinks a three-way debate helps Reagan.',
      choices: [
        { label: 'Refuse to debate with Anderson there', effects: { momentum: -1 } },
        { label: 'Agree to a three-way debate', effects: { flag: 'join3way' } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter refused, so the September 21 debate was Reagan against Anderson, with an empty chair for the President.' }] },
    { id: 'meanness', date: '1980-09-17', target: 'carter', title: 'The "meanness" issue',
      text: 'You told an Atlanta church that a Reagan win could divide the country, Black from white and Christian from Jew. Reporters call it mean.',
      choices: [
        { label: 'Keep warning that Reagan is dangerous', effects: { nationalShift: -1, momentum: 1 } },
        { label: 'Tone it down', effects: { nationalShift: 0 } },
      ],
      real: [{ who: 'carter', choice: 1, text: 'After weeks of stories, Carter told Barbara Walters on October 8 that he would tone down his attacks.' }] },
    { id: 'recession-line', date: '1980-09-01', target: 'reagan', title: 'The recession line',
      text: 'The economy is in recession, and you are opening the fall campaign.',
      choices: [
        { label: 'Use the line: recovery is when Jimmy Carter loses his job', effects: { nationalShift: 1, momentum: 1 } },
        { label: 'Stick to your economic plan', effects: { nationalShift: 1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan\'s stump line that fall: a recession is when your neighbor loses his job, a depression is when you lose yours, and recovery is when Jimmy Carter loses his.' }] },
    { id: 'iran-iraq', date: '1980-09-22', target: 'both', title: 'War between Iran and Iraq',
      text: 'Iraq invades Iran. Oil prices jump again, and the hostage talks stall.',
      choices: [
        { label: 'Call for calm and secure the oil supply', effects: { momentum: 0 } },
        { label: 'Blame the administration\'s weakness', effects: { momentum: 1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter declared U.S. neutrality and worked to keep oil flowing through the Persian Gulf.' }] },
    { id: 'killer-trees', date: '1980-10-09', target: 'reagan', title: '"Killer trees"',
      text: 'You told a crowd that trees cause more pollution than cars. Students hang a sign on a tree: "Chop me down before I kill again."',
      choices: [
        { label: 'Laugh it off', effects: { momentum: -1 } },
        { label: 'Defend the science', effects: { momentum: -3 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan\'s pollution remarks became a running joke, but they did little lasting damage.' }] },
    { id: 'hostage-anniversary', date: '1980-11-02', target: 'carter', title: 'One year of captivity',
      text: 'Iran\'s parliament sets new terms for the hostages two days before the election, which falls on the first anniversary of their capture.',
      choices: [
        { label: 'Leave the trail and return to Washington', effects: { nationalShift: -2 } },
        { label: 'Keep campaigning', effects: { nationalShift: -3 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter flew back to Washington on November 2. No deal came, and late voters broke hard for Reagan.' }] },
  ],
};
