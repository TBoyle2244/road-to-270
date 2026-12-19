// 1976 presidential election.
// Sources: Wikipedia "1976 Democratic Party presidential primaries" and
// "1976 Republican Party presidential primaries" (contest dates, delegate counts,
// delegates needed); 1976 Electoral College apportionment (1970 census).
// One contest per party per state, dated at the first stage of that state's process.
// Delegate rules (sources: Illinois Issues/NIU on 1976 "loophole" primaries; Wikipedia 1976 primaries footnotes;
// Ford Library 1976 primaries exhibit; Colby College thesis on Texas 1976). States without a confirmed special rule use
// the party default: Democrats proportional with a 15% threshold, Republicans proportional with no threshold.
// Candidate ratings, ideology and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. All leans moved 6 points
// toward the Democrats (re-tuned in v1.36.0 so that with the computer playing everyone, the real winner's party is favored).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1976,
  startDate: '1975-10-06',
  electionDay: '1976-11-02',
  conventions: { D: '1976-07-12', R: '1976-08-16' },
  houseControl: 'D',
  incumbentParty: 'R',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 1505, R: 1130 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Loophole primary: the winner of each congressional district takes that district\'s delegates.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },

  realNominees: { D: { name: 'Jimmy Carter', vp: 'Walter Mondale' }, R: { name: 'Gerald Ford', vp: 'Bob Dole' } },
  // Who carried each state in 1976.
  realWinners: { AL: 'D', AK: 'R', AZ: 'R', AR: 'D', CA: 'R', CO: 'R', CT: 'R', DE: 'D', DC: 'D', FL: 'D', GA: 'D', HI: 'D', ID: 'R',
    IL: 'R', IN: 'R', IA: 'R', KS: 'R', KY: 'D', LA: 'D', ME: 'R', MD: 'D', MA: 'D', MI: 'R', MN: 'D', MS: 'D', MO: 'D', MT: 'R',
    NE: 'R', NV: 'R', NH: 'R', NJ: 'R', NM: 'R', NY: 'D', NC: 'D', ND: 'R', OH: 'D', OK: 'R', OR: 'R', PA: 'D', RI: 'D', SC: 'D',
    SD: 'R', TN: 'D', TX: 'D', UT: 'R', VT: 'R', VA: 'R', WA: 'R', WV: 'D', WI: 'D', WY: 'R' },
  historicalResult: 'In real life, Jimmy Carter beat Gerald Ford 297 to 240 electoral votes. One Washington elector voted for Reagan.',
  blurb: 'Two years after Watergate, Gerald Ford is the only president never elected to national office. The economy is limping out of recession, trust in Washington is at a low, and both parties have open fights: Reagan is challenging Ford from the right, and a crowded Democratic field is wide open.',

  // Issues of 1976. Appeal numbers are game estimates: primary appeal by party, general appeal, and extra pull by region.
  // Issue weights: how much each issue mattered nationally, from Gallup's "most important problem" poll of
  // Oct 8-11, 1976 (inflation/high prices 43%, unemployment/recession 33%, dissatisfaction with government 7%,
  // international problems 7%, crime 5%, morality 4%). Issues too small to make that list (busing, abortion,
  // the Panama Canal) get low weights. The regional numbers (salience) are game estimates.
  issueSource: 'Gallup, October 1976',
  issues: [
    { id: 'economy', name: 'Jobs and the economy', weight: 1.6, salience: { NE: 1, South: 1, Midwest: 1.3, West: 1 }, options: [
      { id: 'jobs', label: 'A federal jobs program', lean: -40, appeal: { D: 3, R: -2, general: 1 }, regions: { Midwest: 1, NE: 1 } },
      { id: 'budget', label: 'Balance the budget and cut taxes', lean: 40, appeal: { D: -1, R: 3, general: 0.5 }, regions: { West: 1, South: 0.5 } } ] },
    { id: 'trust', name: 'Trust after Watergate', weight: 1.0, salience: { NE: 1, South: 1.2, Midwest: 1, West: 1 }, options: [
      { id: 'outsider', label: 'Run as a Washington outsider', lean: 0, appeal: { D: 2, R: 1, general: 1.5 }, regions: { South: 1, West: 0.5 } },
      { id: 'experience', label: 'Stress experience and a steady hand', lean: 0, appeal: { D: 0, R: 1.5, general: 0.5 }, regions: { NE: 1 } } ] },
    { id: 'panama', name: 'The Panama Canal', weight: 0.6, salience: { NE: 0.5, South: 1.3, Midwest: 0.7, West: 1.2 }, options: [
      { id: 'keep', label: 'Keep the canal: we built it', lean: 50, appeal: { D: -1, R: 3, general: 1 }, regions: { South: 1.5, West: 1 } },
      { id: 'treaty', label: 'Negotiate a new treaty', lean: -20, appeal: { D: 1, R: -2, general: -1 }, regions: { NE: 0.5 } } ] },
    { id: 'busing', name: 'School busing', weight: 0.6, salience: { NE: 1.2, South: 1.3, Midwest: 1, West: 0.6 }, options: [
      { id: 'support', label: 'Support court-ordered busing', lean: -60, appeal: { D: 1, R: -3, general: -2.5 }, regions: { South: -1.5, NE: -0.5 } },
      { id: 'oppose', label: 'Oppose forced busing', lean: 30, appeal: { D: -0.5, R: 2, general: 2 }, regions: { South: 1.5, Midwest: 0.5 } } ] },
    { id: 'abortion', name: 'Abortion', weight: 0.5, salience: { NE: 0.8, South: 0.8, Midwest: 1, West: 0.8 }, options: [
      { id: 'choice', label: 'Leave Roe v. Wade alone', lean: -30, appeal: { D: 1, R: -1, general: 0 }, regions: { NE: 1, West: 1 } },
      { id: 'amendment', label: 'Back a constitutional amendment', lean: 50, appeal: { D: -1, R: 2, general: 0 }, regions: { South: 1, Midwest: 1 } } ] },
    { id: 'detente', name: 'The Soviet Union', weight: 0.8, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'continue', label: 'Keep up détente', lean: -20, appeal: { D: 0.5, R: -2, general: 0 }, regions: {} },
      { id: 'tougher', label: 'Get tougher on the Soviets', lean: 40, appeal: { D: 0, R: 2.5, general: 1 }, regions: { South: 0.5 } } ] },
  ],

  // Moderator questions for playable debates (game-written; topics are real 1976 issues).
  debateQuestions: {
    economy: 'Unemployment is close to 8 percent and prices keep rising. What would you do about jobs?',
    trust: 'After Watergate and the pardon, why should Americans trust you with the presidency?',
    panama: 'Should the United States give up control of the Panama Canal?',
    busing: 'Should courts be able to order busing to integrate public schools?',
    abortion: 'What is your position on abortion and the Supreme Court\'s decision in Roe v. Wade?',
    detente: 'Is the United States getting a fair deal from the Soviet Union under détente?',
  },

  candidates: [

    { id: 'carter', stances: { economy: 'budget', trust: 'outsider', panama: 'treaty', busing: 'oppose', abortion: 'choice', detente: 'tougher' }, name: 'Jimmy Carter', party: 'D', home: 'GA', title: 'Former Governor of Georgia', ideology: -15,
      ratings: { money: 45, charisma: 70, organization: 75, debate: 55 }, historicalExit: null },
    { id: 'udall', stances: { economy: 'jobs', trust: 'experience', panama: 'treaty', busing: 'support', abortion: 'choice', detente: 'continue' }, name: 'Mo Udall', party: 'D', home: 'AZ', title: 'U.S. Representative, Arizona', ideology: -60,
      ratings: { money: 45, charisma: 65, organization: 55, debate: 70 }, historicalExit: null },
    { id: 'jackson', stances: { economy: 'jobs', trust: 'experience', panama: 'treaty', busing: 'oppose', abortion: 'choice', detente: 'tougher' }, name: 'Henry "Scoop" Jackson', party: 'D', home: 'WA', title: 'U.S. Senator, Washington', ideology: -25,
      ratings: { money: 75, charisma: 40, organization: 65, debate: 50 }, historicalExit: '1976-05-01' },
    { id: 'wallace', stances: { economy: 'budget', trust: 'outsider', panama: 'keep', busing: 'oppose', abortion: 'amendment', detente: 'tougher' }, name: 'George Wallace', party: 'D', home: 'AL', title: 'Governor of Alabama', ideology: 40,
      ratings: { money: 65, charisma: 60, organization: 55, debate: 45 }, historicalExit: '1976-06-09' },
    { id: 'brown', stances: { economy: 'budget', trust: 'outsider', panama: 'treaty', busing: 'support', abortion: 'choice', detente: 'continue' }, name: 'Jerry Brown', party: 'D', home: 'CA', title: 'Governor of California', ideology: -45, entryDate: '1976-03-12',
      ratings: { money: 50, charisma: 70, organization: 35, debate: 60 }, historicalExit: null },
    { id: 'church', name: 'Frank Church', party: 'D', home: 'ID', title: 'U.S. Senator, Idaho', ideology: -50, entryDate: '1976-03-18',
      ratings: { money: 40, charisma: 55, organization: 35, debate: 60 }, historicalExit: '1976-06-14' },
    { id: 'bayh', name: 'Birch Bayh', party: 'D', home: 'IN', title: 'U.S. Senator, Indiana', ideology: -55,
      ratings: { money: 45, charisma: 55, organization: 45, debate: 55 }, historicalExit: '1976-03-04' },
    { id: 'harris', name: 'Fred Harris', party: 'D', home: 'OK', title: 'Former U.S. Senator, Oklahoma', ideology: -75,
      ratings: { money: 25, charisma: 55, organization: 40, debate: 55 }, historicalExit: '1976-04-08' },
    { id: 'shriver', name: 'Sargent Shriver', party: 'D', home: 'MD', title: 'Former Peace Corps Director', ideology: -55,
      ratings: { money: 50, charisma: 50, organization: 35, debate: 50 }, historicalExit: '1976-03-22' },
    { id: 'bentsen', name: 'Lloyd Bentsen', party: 'D', home: 'TX', title: 'U.S. Senator, Texas', ideology: -5,
      ratings: { money: 60, charisma: 40, organization: 40, debate: 50 }, historicalExit: '1976-02-10' },
    { id: 'shapp', name: 'Milton Shapp', party: 'D', home: 'PA', title: 'Governor of Pennsylvania', ideology: -40,
      ratings: { money: 50, charisma: 30, organization: 35, debate: 40 }, historicalExit: '1976-03-12' },
    { id: 'sanford', name: 'Terry Sanford', party: 'D', home: 'NC', title: 'Former Governor of North Carolina', ideology: -25,
      ratings: { money: 30, charisma: 40, organization: 30, debate: 45 }, historicalExit: '1976-01-23' },
    { id: 'ford', stances: { economy: 'budget', trust: 'experience', panama: 'treaty', busing: 'oppose', abortion: 'amendment', detente: 'continue' }, name: 'Gerald Ford', party: 'R', home: 'MI', title: 'President of the United States', ideology: 25, incumbent: true,
      ratings: { money: 80, charisma: 45, organization: 75, debate: 52 }, historicalExit: null },
    { id: 'reagan', stances: { economy: 'budget', trust: 'outsider', panama: 'keep', busing: 'oppose', abortion: 'amendment', detente: 'tougher' }, name: 'Ronald Reagan', party: 'R', home: 'CA', title: 'Former Governor of California', ideology: 70,
      ratings: { money: 65, charisma: 85, organization: 60, debate: 75 }, historicalExit: null },
  ],

  // Campaign staff. "with" = who they worked for in 1976; they start on that team.
  // Entries marked (game) are invented hires so every campaign has options. skill (1-5 stars) is a game estimate.
  staff: [
    { id: 'hjordan', skill: 5, name: 'Hamilton Jordan', role: 'manager', with: 'carter' },
    { id: 'jpowell', skill: 4, name: 'Jody Powell', role: 'press', with: 'carter' },
    { id: 'pcaddell', skill: 5, name: 'Pat Caddell', role: 'pollster', with: 'carter' },
    { id: 'grafshoon', skill: 4, name: 'Gerald Rafshoon', role: 'admaker', with: 'carter' },
    { id: 'rmorton', skill: 3, name: 'Rogers Morton', role: 'manager', with: 'ford' },
    { id: 'sspencer', skill: 5, name: 'Stuart Spencer', role: 'organizer', with: 'ford' },
    { id: 'bteeter', skill: 4, name: 'Bob Teeter', role: 'pollster', with: 'ford' },
    { id: 'jsears', skill: 5, name: 'John Sears', role: 'manager', with: 'reagan' },
    { id: 'lnofziger', skill: 4, name: 'Lyn Nofziger', role: 'press', with: 'reagan' },
    { id: 'mdeaver', skill: 4, name: 'Michael Deaver', role: 'organizer', with: 'reagan' },
    { id: 'rwirthlin', skill: 5, name: 'Richard Wirthlin', role: 'pollster', with: 'reagan' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former wire-service reporter (game)', role: 'press' },
    { id: 'g-pollster', skill: 2, name: 'A university pollster (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 2, name: 'A Texas oilman finance chair (game)', role: 'fundraiser' },
  ],

  // Endorsers. "real" says what they actually did in 1976; in the game anyone can win them.
  endorsers: [
    { id: 'mlksr', name: 'Martin Luther King Sr.', title: 'Atlanta pastor', party: 'D', home: 'GA', weight: 4, ideology: -40, real: 'Backed Carter' },
    { id: 'ayoung', name: 'Andrew Young', title: 'Congressman from Georgia', party: 'D', home: 'GA', weight: 3, ideology: -50, real: 'Backed Carter' },
    { id: 'woodcock', name: 'Leonard Woodcock', title: 'President of the United Auto Workers', party: 'D', home: 'MI', weight: 4, ideology: -45, real: 'Backed Carter' },
    { id: 'daley', name: 'Richard J. Daley', title: 'Mayor of Chicago', party: 'D', home: 'IL', weight: 5, ideology: -20, real: 'Backed Carter in June' },
    { id: 'chavez', name: 'Cesar Chavez', title: 'United Farm Workers leader', party: 'D', home: 'CA', weight: 3, ideology: -70, real: 'Backed Jerry Brown' },
    { id: 'meany', name: 'George Meany', title: 'President of the AFL-CIO', party: 'D', home: 'MD', weight: 5, ideology: -25, real: 'Stayed neutral in the primaries' },
    { id: 'humphrey', name: 'Hubert Humphrey', title: 'Senator from Minnesota', party: 'D', home: 'MN', weight: 5, ideology: -45, real: 'Stayed out of the race' },
    { id: 'tkennedy', name: 'Ted Kennedy', title: 'Senator from Massachusetts', party: 'D', home: 'MA', weight: 5, ideology: -65, real: 'Stayed neutral' },
    { id: 'goldwater', name: 'Barry Goldwater', title: 'Senator from Arizona', party: 'R', home: 'AZ', weight: 4, ideology: 65, real: 'Backed Ford' },
    { id: 'rockefeller', name: 'Nelson Rockefeller', title: 'Vice President', party: 'R', home: 'NY', weight: 4, ideology: 5, real: 'Backed Ford' },
    { id: 'helms', name: 'Jesse Helms', title: 'Senator from North Carolina', party: 'R', home: 'NC', weight: 4, ideology: 85, real: 'Backed Reagan' },
    { id: 'connally', debate: 65, name: 'John Connally', title: 'Former Governor of Texas', party: 'R', home: 'TX', weight: 4, ideology: 45, real: 'Backed Ford before the convention' },
    { id: 'thurmond', name: 'Strom Thurmond', title: 'Senator from South Carolina', party: 'R', home: 'SC', weight: 3, ideology: 75, real: 'Backed Ford' },
    { id: 'creed', name: 'Clarke Reed', title: 'Mississippi Republican chairman', party: 'R', home: 'MS', weight: 3, ideology: 60, real: 'Wavered, then went with Ford' },
  ],

  // A celebrity independent you can run as. Invented for the game: no such person ran.
  independent: {
    ballotDeadline: '1976-08-31',
    candidates: [
      { id: 'holloway', name: 'Buck Holloway', title: 'Star of a hit TV Western (game character)', home: 'OK', ideology: 15, baseShare: 14,
        blurb: 'Twenty seasons as America\'s favorite TV marshal made him a household name. He has never held office, has no party behind him, and is tired of Watergate politics.',
        ratings: { money: 75, charisma: 95, organization: 15, debate: 45 } },
    ],
    vpShortlist: [
      { id: 'ind-harmon', debate: 50, name: 'Gen. Walt Harmon (game)', home: 'VA', ideology: 25 },
      { id: 'ind-price', debate: 55, name: 'Gov. Ellen Price (game)', home: 'OH', ideology: -10 },
      { id: 'ind-shaw', debate: 45, name: 'Martin Shaw, business executive (game)', home: 'IL', ideology: 10 },
    ],
  },

  // Year-specific text for the How to Play guide and FAQ.
  guide: {
    delegateRules: 'Proportional (most states): delegates split by vote share. Democrats needed at least 15% to win any; Republicans had no national minimum. Loophole primaries (Democrats in Illinois, Pennsylvania and Texas): the winner of each congressional district takes that district\'s delegates, so a narrow statewide win can bring a landslide in delegates. Winner-take-all (Republicans in California and Maryland): the statewide winner takes everything. Uncommitted (Republicans in Mississippi, Iowa and New York): delegates go to the convention unpledged.',
    lateEntrants: 'Jerry Brown and Frank Church joined the real race in March 1976, and they enter on those dates here. They get six weeks to build support before low polls can push them out.',
    realMoment: 'Some debates include a choice that really happened. Play Ford in the second debate and you may be offered his "no Soviet domination of Eastern Europe" line.',
    realMomentHurts: 'History says don\'t.',
    matching: 'Matching money started January 1, 1976, and payments were frozen from March 22 to May 21, 1976, while Congress rebuilt the Federal Election Commission.',
    matchingHurts: 'During the freeze, money gets tight for everyone.',
    spendingReal: '$10.9 million',
    debatesIntro: 'primary candidate forums (marked "game"), the three real 1976 presidential debates, and the VP debate.',
    eventsSpan: '1975–76',
    whoseEvents: 'Play as Ford and you face the pardon question; play as Udall and you won\'t.',
    historyExample: 'Ford standing by his Eastern Europe line cost him.',
    historyRepeat: 'Reagan can beat Ford, Udall can win the Democratic nomination, and states can flip.',
    whoFirst: 'Jimmy Carter is a good start: strong organization and a Southern base. Ford has the presidency on his side. Reagan has charisma and the conservative wing. Long shots like Fred Harris or a custom candidate are a real challenge.',
  },

  // Independent and third-party candidates in the general election.
  thirdParty: [
    { id: 'mccarthy', name: 'Eugene McCarthy', title: 'Former Senator from Minnesota, running as an independent', home: 'MN', ideology: -50, share: 0.9, draws: { D: 0.7, R: 0.3 },
      real: 'Won about 0.9% of the national vote',
      guide: 'Ran as an independent in 1976 and took about 1% nationally, more in his home state of Minnesota.',
      guideHurts: 'He mostly pulls votes from the Democrat, and more if the Democratic nominee is a centrist.' },
  ],

  // Approximate poll-closing hour (Eastern time, 24h) used to pace election night. Modern schedule, not exact 1976 times.
  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  // Real campaign-finance rules for this election (Federal Election Campaign Act, 1974 amendments; Buckley v. Valeo).
  // Dollar figures are real ($K); moneyScale converts real dollars to game dollars (1 = game money matches real dollars).
  rules: {
    moneyScale: 1,
    primary: {
      matching: true, matchingRate: 0.5, matchingStart: '1976-01-01',
      matchingFrozen: ['1976-03-22', '1976-05-21'],
      spendingLimit: 10900,
    },
    general: { publicGrant: 21800, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate at most $1,000 per election.',
      'In the primaries, the government matched individual contributions up to $250 each for candidates who raised $5,000 in each of 20 states.',
      'Candidates taking matching funds could spend at most $10.9 million in the primaries.',
      'From March 22 to May 21, 1976, matching payments stopped while Congress rebuilt the Federal Election Commission after Buckley v. Valeo.',
      'Each major-party nominee received $21.8 million in public funds for the general election and could not raise private money for their campaign.',
      'Primary money could not be carried over into the general-election campaign.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'mondale', debate: 65, name: 'Walter Mondale', home: 'MN', ideology: -50 },
      { id: 'muskie', debate: 60, name: 'Ed Muskie', home: 'ME', ideology: -40 },
      { id: 'glenn', debate: 55, name: 'John Glenn', home: 'OH', ideology: -20 },
      { id: 'stevenson', debate: 50, name: 'Adlai Stevenson III', home: 'IL', ideology: -35 },
      { id: 'rodino', debate: 55, name: 'Peter Rodino', home: 'NJ', ideology: -40 },
    ],
    R: [
      { id: 'dole', debate: 55, name: 'Bob Dole', home: 'KS', ideology: 45 },
      { id: 'baker', debate: 65, name: 'Howard Baker', home: 'TN', ideology: 30 },
      { id: 'connally', name: 'John Connally', home: 'TX', ideology: 45 },
      { id: 'ruckelshaus', debate: 55, name: 'William Ruckelshaus', home: 'IN', ideology: 15 },
      { id: 'schweiker', debate: 50, name: 'Richard Schweiker', home: 'PA', ideology: 0 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, 6, 'South'), S('AK', 'Alaska', 3, -18, 'West'), S('AZ', 'Arizona', 6, -12, 'West'),
    S('AR', 'Arkansas', 6, 24, 'South'), S('CA', 'California', 45, 2, 'West'), S('CO', 'Colorado', 7, -8, 'West'),
    S('CT', 'Connecticut', 8, -1, 'NE'), S('DE', 'Delaware', 3, 9, 'NE'), S('DC', 'District of Columbia', 3, 63, 'NE'),
    S('FL', 'Florida', 17, -1, 'South'), S('GA', 'Georgia', 12, 18, 'South'), S('HI', 'Hawaii', 4, 7, 'West'),
    S('ID', 'Idaho', 4, -19, 'West'), S('IL', 'Illinois', 26, 2, 'Midwest'), S('IN', 'Indiana', 13, -4, 'Midwest'),
    S('IA', 'Iowa', 8, 3, 'Midwest'), S('KS', 'Kansas', 7, -3, 'Midwest'), S('KY', 'Kentucky', 9, 1, 'South'),
    S('LA', 'Louisiana', 10, 0, 'South'), S('ME', 'Maine', 4, 3, 'NE'), S('MD', 'Maryland', 10, 10, 'NE'),
    S('MA', 'Massachusetts', 14, 20, 'NE'), S('MI', 'Michigan', 21, 3, 'Midwest'), S('MN', 'Minnesota', 10, 14, 'Midwest'),
    S('MS', 'Mississippi', 7, -4, 'South'), S('MO', 'Missouri', 12, 7, 'Midwest'), S('MT', 'Montana', 4, -3, 'West'),
    S('NE', 'Nebraska', 5, -17, 'Midwest'), S('NV', 'Nevada', 3, -1, 'West'), S('NH', 'New Hampshire', 4, -8, 'NE'),
    S('NJ', 'New Jersey', 17, 2, 'NE'), S('NM', 'New Mexico', 4, 2, 'West'), S('NY', 'New York', 41, 8, 'NE'),
    S('NC', 'North Carolina', 13, 5, 'South'), S('ND', 'North Dakota', 3, -2, 'Midwest'), S('OH', 'Ohio', 25, 4, 'Midwest'),
    S('OK', 'Oklahoma', 8, -7, 'South'), S('OR', 'Oregon', 6, 4, 'West'), S('PA', 'Pennsylvania', 27, 7, 'NE'),
    S('RI', 'Rhode Island', 4, 15, 'NE'), S('SC', 'South Carolina', 8, 7, 'South'), S('SD', 'South Dakota', 4, 3, 'Midwest'),
    S('TN', 'Tennessee', 10, 7, 'South'), S('TX', 'Texas', 26, -3, 'South'), S('UT', 'Utah', 4, -25, 'West'),
    S('VT', 'Vermont', 3, -7, 'NE'), S('VA', 'Virginia', 12, -7, 'South'), S('WA', 'Washington', 9, 0, 'West'),
    S('WV', 'West Virginia', 6, 16, 'South'), S('WI', 'Wisconsin', 11, 6, 'Midwest'), S('WY', 'Wyoming', 3, -16, 'West'),
  ],

  calendar: [
    C('1976-01-19', 'IA', 'D', 47, 'caucus'), C('1976-01-19', 'IA', 'R', 36, 'caucus', 'uncommitted'),
    C('1976-01-24', 'MS', 'D', 24, 'caucus'), C('1976-01-31', 'GU', 'R', 4, 'caucus'),
    C('1976-02-07', 'OK', 'D', 37, 'caucus'),
    C('1976-02-24', 'MN', 'D', 65, 'caucus'), C('1976-02-24', 'NH', 'D', 17, 'primary'), C('1976-02-24', 'NH', 'R', 21, 'primary'),
    C('1976-02-26', 'DC', 'R', 14, 'caucus'), C('1976-02-29', 'PR', 'R', 8, 'caucus'),
    C('1976-03-02', 'MA', 'D', 104, 'primary'), C('1976-03-02', 'MA', 'R', 43, 'primary'),
    C('1976-03-02', 'VT', 'D', 12, 'primary'), C('1976-03-02', 'VT', 'R', 18, 'primary'), C('1976-03-02', 'WA', 'D', 53, 'caucus'),
    C('1976-03-09', 'FL', 'D', 81, 'primary'), C('1976-03-09', 'FL', 'R', 66, 'primary'),
    C('1976-03-16', 'IL', 'D', 169, 'primary', 'district'), C('1976-03-16', 'IL', 'R', 101, 'primary'),
    C('1976-03-23', 'NC', 'D', 61, 'primary'), C('1976-03-23', 'NC', 'R', 54, 'primary'),
    C('1976-03-31', 'SC', 'D', 31, 'caucus'),
    C('1976-04-03', 'KS', 'D', 34, 'caucus'), C('1976-04-03', 'VA', 'D', 54, 'caucus'), C('1976-04-04', 'PR', 'D', 22, 'caucus'),
    C('1976-04-06', 'NY', 'D', 274, 'primary'), C('1976-04-06', 'NY', 'R', 154, 'primary', 'uncommitted'),
    C('1976-04-06', 'WI', 'D', 68, 'primary'), C('1976-04-06', 'WI', 'R', 45, 'primary'),
    C('1976-04-10', 'MS', 'R', 30, 'caucus', 'uncommitted'), C('1976-04-21', 'MO', 'D', 71, 'caucus'), C('1976-04-23', 'AK', 'D', 10, 'caucus'),
    C('1976-04-24', 'AZ', 'R', 29, 'caucus'), C('1976-04-24', 'MN', 'R', 42, 'caucus'), C('1976-04-24', 'SC', 'R', 36, 'caucus'),
    C('1976-04-24', 'VI', 'R', 3, 'caucus'), C('1976-04-26', 'AZ', 'D', 25, 'caucus'),
    C('1976-04-27', 'PA', 'D', 178, 'primary', 'district'), C('1976-04-27', 'PA', 'R', 103, 'primary'),
    C('1976-04-30', 'ME', 'R', 20, 'caucus'),
    C('1976-05-01', 'LA', 'D', 41, 'primary'), C('1976-05-01', 'TX', 'D', 98, 'primary', 'district'), C('1976-05-01', 'TX', 'R', 100, 'primary', 'district'),
    C('1976-05-04', 'AL', 'D', 35, 'primary'), C('1976-05-04', 'AL', 'R', 37, 'primary', 'district'),
    C('1976-05-04', 'GA', 'D', 50, 'primary'), C('1976-05-04', 'GA', 'R', 48, 'primary'),
    C('1976-05-04', 'IN', 'D', 69, 'primary'), C('1976-05-04', 'IN', 'R', 54, 'primary'), C('1976-05-04', 'DC', 'D', 13, 'primary'),
    C('1976-05-08', 'KS', 'R', 34, 'caucus'), C('1976-05-08', 'MO', 'R', 49, 'caucus'), C('1976-05-08', 'OK', 'R', 36, 'caucus'),
    C('1976-05-08', 'WY', 'D', 7, 'caucus'), C('1976-05-08', 'WY', 'R', 17, 'caucus'),
    C('1976-05-09', 'ME', 'D', 20, 'caucus'), C('1976-05-09', 'LA', 'R', 41, 'caucus'),
    C('1976-05-11', 'CT', 'D', 51, 'primary'), C('1976-05-11', 'NE', 'D', 23, 'primary'), C('1976-05-11', 'NE', 'R', 26, 'primary'),
    C('1976-05-11', 'WV', 'D', 33, 'primary'), C('1976-05-11', 'WV', 'R', 28, 'primary'),
    C('1976-05-15', 'NM', 'D', 18, 'caucus'), C('1976-05-15', 'HI', 'R', 19, 'caucus'), C('1976-05-15', 'VA', 'R', 51, 'caucus'),
    C('1976-05-17', 'UT', 'D', 17, 'caucus'),
    C('1976-05-18', 'MD', 'D', 53, 'primary'), C('1976-05-18', 'MD', 'R', 43, 'primary', 'wta'),
    C('1976-05-18', 'MI', 'D', 133, 'primary'), C('1976-05-18', 'MI', 'R', 84, 'primary'),
    C('1976-05-22', 'AK', 'R', 19, 'caucus'),
    C('1976-05-25', 'AR', 'D', 26, 'primary'), C('1976-05-25', 'AR', 'R', 27, 'primary'),
    C('1976-05-25', 'ID', 'D', 16, 'primary'), C('1976-05-25', 'ID', 'R', 21, 'primary'),
    C('1976-05-25', 'KY', 'D', 46, 'primary'), C('1976-05-25', 'KY', 'R', 37, 'primary'),
    C('1976-05-25', 'NV', 'D', 11, 'primary'), C('1976-05-25', 'NV', 'R', 18, 'primary'),
    C('1976-05-25', 'OR', 'D', 34, 'primary'), C('1976-05-25', 'OR', 'R', 31, 'primary'),
    C('1976-05-25', 'TN', 'D', 46, 'primary'), C('1976-05-25', 'TN', 'R', 43, 'primary'),
    C('1976-05-30', 'HI', 'D', 17, 'caucus'),
    C('1976-06-01', 'MT', 'D', 17, 'primary'), C('1976-06-01', 'MT', 'R', 20, 'primary'),
    C('1976-06-01', 'RI', 'D', 22, 'primary'), C('1976-06-01', 'RI', 'R', 19, 'primary'),
    C('1976-06-01', 'SD', 'D', 17, 'primary'), C('1976-06-01', 'SD', 'R', 20, 'primary'),
    C('1976-06-05', 'CO', 'R', 31, 'caucus'),
    C('1976-06-08', 'CA', 'D', 300, 'primary'), C('1976-06-08', 'CA', 'R', 167, 'primary', 'wta'),
    C('1976-06-08', 'NJ', 'D', 108, 'primary'), C('1976-06-08', 'NJ', 'R', 67, 'primary'),
    C('1976-06-08', 'OH', 'D', 152, 'primary'), C('1976-06-08', 'OH', 'R', 97, 'primary'),
    C('1976-06-11', 'DE', 'D', 12, 'caucus'), C('1976-06-19', 'DE', 'R', 17, 'caucus'), C('1976-06-19', 'WA', 'R', 38, 'caucus'),
    C('1976-06-25', 'CO', 'D', 35, 'caucus'), C('1976-06-26', 'ND', 'D', 13, 'caucus'), C('1976-06-26', 'NM', 'R', 21, 'caucus'),
    C('1976-07-08', 'ND', 'R', 18, 'caucus'), C('1976-07-17', 'CT', 'R', 35, 'caucus'), C('1976-07-17', 'UT', 'R', 20, 'caucus'),
  ],

  // Debates: 1976 had the first general-election debates since 1960 and the first VP debate.
  // Primary-season forums here are game events, not specific historical debates.
  debates: [
    { date: '1976-02-16', phase: 'primary', party: 'D', title: 'Candidate forum (game)', topics: ['economy', 'trust', 'busing', 'detente'] },
    { date: '1976-03-29', phase: 'primary', party: 'D', title: 'Candidate forum (game)', topics: ['economy', 'abortion', 'panama', 'trust'] },
    { date: '1976-03-29', phase: 'primary', party: 'R', title: 'Candidate forum (game)', topics: ['panama', 'detente', 'economy', 'trust'] },
    { date: '1976-09-23', phase: 'general', title: 'First presidential debate, Philadelphia', topics: ['economy', 'trust', 'busing', 'abortion'],
      note: 'The real first debate covered domestic and economic policy.' },
    { date: '1976-10-06', phase: 'general', title: 'Second presidential debate, San Francisco', topics: ['detente', 'panama', 'trust', 'economy'],
      note: 'The real second debate covered foreign policy and defense.',
      trap: { issue: 'detente', who: 'ford', label: 'Say there is "no Soviet domination of Eastern Europe"', points: -14,
        feedback: 'The moderator asks you to repeat it. Reporters in the press room are already writing the headline: it is exactly what Ford really said.' } },
    { date: '1976-10-15', phase: 'vp', title: 'Vice-presidential debate, Houston' },
    { date: '1976-10-22', phase: 'general', title: 'Third presidential debate, Williamsburg', topics: ['economy', 'trust', 'abortion', 'detente'],
      note: 'The real third debate was open to any topic.' },
  ],

  // target: 'D' | 'R' (that party's candidates/nominee), or a candidate id (only fires if that person is still in it).
  // effects on the target: momentum, money ($K), org; nationalShift is + for the target's party in the general.
  events: [
    { id: 'buckley', date: '1976-01-30', target: 'both', title: 'Buckley v. Valeo',
      text: 'The Supreme Court upholds limits on contributions and public financing, but strikes down caps on spending by candidates who refuse public money, and rules the Federal Election Commission was set up unconstitutionally.',
      choices: [
        { label: 'Stay in the public-funding system', effects: { org: 1 } },
        { label: 'Use it to rally small donors', effects: { money: 40 } },
      ],
      real: [{ who: 'both', choice: 0, text: 'Every major candidate stayed in the public-funding system, and both Ford and Carter later took the general-election grant.' }] },
    { id: 'fec-freeze', date: '1976-03-22', target: 'both', title: 'Matching funds frozen',
      text: 'Congress has not rebuilt the Federal Election Commission in time, so federal matching payments stop. Campaigns that counted on them are scrambling.',
      choices: [
        { label: 'Cut costs and ride it out', effects: { momentum: -1 } },
        { label: 'Borrow against future matching money', effects: { money: 60, momentum: -2 } },
      ],
      real: [{ who: 'both', choice: null, text: 'Campaigns cut back and borrowed. Reagan\'s campaign was nearly broke that spring, and the gap hurt Udall\'s and Jackson\'s campaigns.' }] },
    { id: 'fec-restored', date: '1976-05-21', target: 'both', title: 'Matching funds restored',
      text: 'The new Federal Election Commission is in place and matching payments start flowing again.',
      choices: [
        { label: 'Pour it into the last primaries', effects: { momentum: 1 } },
        { label: 'Save it for the convention fight', effects: { org: 1 } },
      ],
      real: [{ who: 'both', choice: null, text: 'Matching payments started again in late May, in time for the last primaries.' }] },

    { id: 'rocky-out', date: '1975-11-03', target: 'ford', title: 'Rockefeller bows out',
      text: 'Vice President Nelson Rockefeller says he will not be on the 1976 ticket. Conservatives cheer; moderates worry.',
      choices: [
        { label: 'Thank him warmly and court the right', effects: { momentum: 2 } },
        { label: 'Promise moderates they still have a home', effects: { momentum: 0, money: 80 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford accepted, and the move was widely read as a nod to conservatives worried about Reagan.' }] },
    { id: 'reagan-announces', date: '1975-11-20', target: 'reagan', title: 'Reagan declares',
      text: 'At the National Press Club in Washington, Reagan launches his challenge to a sitting president of his own party. How hard does he hit Ford?',
      choices: [
        { label: 'Run against Washington, not Ford', effects: { momentum: 3 } },
        { label: 'Go straight at the President', effects: { momentum: 5, money: -50 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan ran against "the buddy system" in Washington and avoided attacking Ford personally at first.' }] },
    { id: 'plan90', date: '1976-01-12', target: 'reagan', title: 'The "$90 billion plan"',
      text: 'Reagan\'s 1975 proposal to shift $90 billion in federal programs to the states is haunting him in New Hampshire, where it could mean new state taxes.',
      choices: [
        { label: 'Defend it as smaller government', effects: { momentum: -4 } },
        { label: 'Say it was an idea, not a plan', effects: { momentum: -2 } },
      ],
      real: [{ who: 'reagan', choice: 1, text: 'Reagan spent weeks explaining the plan in New Hampshire and lost the primary to Ford by about 1,300 votes.' }] },
    { id: 'sotu', date: '1976-01-19', target: 'ford', title: 'State of the Union',
      text: 'On the night of the Iowa caucuses, Ford asks Congress for tax cuts matched by spending restraint.',
      choices: [
        { label: 'Hit the road the next morning to sell it', effects: { momentum: 3, money: -40 } },
        { label: 'Stay presidential in the Oval Office', effects: { momentum: 2 } },
      ],
      real: [{ who: 'ford', choice: 1, text: 'Ford gave the address in person and ran the early campaign largely as a sitting president.' }] },
    { id: 'detente-word', date: '1976-03-01', target: 'ford', title: 'Dropping "détente"',
      text: 'Under fire from Reagan, Ford says he will stop using the word "détente." Critics say it changes nothing but the vocabulary.',
      choices: [
        { label: 'Talk about "peace through strength"', effects: { momentum: 2 } },
        { label: 'Defend Kissinger\'s policy on the merits', effects: { momentum: -2, org: 2 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford stopped saying "détente" and started saying "peace through strength."' }] },
    { id: 'reagan-tv', date: '1976-03-31', target: 'reagan', title: 'Reagan buys national TV time',
      text: 'Reagan pays for a half-hour address on NBC. Donations pour in afterward.',
      choices: [
        { label: 'Talk foreign policy and the canal', effects: { momentum: 4, money: 150 } },
        { label: 'Talk the economy and Washington waste', effects: { momentum: 3, money: 200 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan\'s March 31 speech focused on defense and foreign policy and brought in well over a million dollars.' }] },
    { id: 'humphrey-out', date: '1976-04-29', target: 'D', title: 'Humphrey stays out',
      text: 'Hubert Humphrey announces he will not enter the race. The "stop Carter" movement loses its best hope.',
      choices: [
        { label: 'Praise him and ask for his people', effects: { momentum: 2 } },
        { label: 'Say the party has moved on', effects: { momentum: 1, org: 1 } },
      ],
      real: [{ who: 'carter', choice: null, text: 'Humphrey bowed out two days after Carter won Pennsylvania. Carter kept courting party leaders and labor.' }] },
    { id: 'teton', date: '1976-06-05', target: 'ford', title: 'Teton Dam collapses',
      text: 'A new federal dam in Idaho fails, flooding towns downstream. The President must respond.',
      choices: [
        { label: 'Fly over the damage and promise federal aid', effects: { momentum: 2, money: -50 } },
        { label: 'Send the Interior Secretary', effects: { momentum: -1 } },
      ],
      real: [{ who: 'ford', choice: null, text: 'Ford declared a major disaster and federal aid went to the flooded towns.' }] },
    { id: 'schweiker', date: '1976-07-26', target: 'reagan', title: 'Naming a running mate early',
      text: 'Short of delegates, Reagan\'s team proposes naming liberal Pennsylvania Senator Richard Schweiker as his running mate before the convention, as Reagan really did.',
      choices: [
        { label: 'Name Schweiker now', effects: { momentum: -3, org: 4 } },
        { label: 'Keep the slot open', effects: { momentum: 1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan named Schweiker on July 26. It angered some conservatives and did not bring over the Pennsylvania delegates he hoped for.' }] },
    { id: 'korea-axe', date: '1976-08-18', target: 'ford', title: 'Murders at the DMZ',
      text: 'North Korean soldiers kill two U.S. Army officers in the Korean demilitarized zone during a tree-trimming operation.',
      choices: [
        { label: 'Show force: send the tree crews back with an armada', effects: { nationalShift: 1 } },
        { label: 'Protest through diplomatic channels', effects: { nationalShift: -1 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford approved Operation Paul Bunyan: crews cut down the tree under heavy military escort.' }] },
    { id: 'warm-springs', date: '1976-09-06', target: 'carter', title: 'Labor Day at Warm Springs',
      text: 'Carter opens the fall campaign at FDR\'s Little White House in Georgia.',
      choices: [
        { label: 'Run as the heir to Roosevelt\'s coalition', effects: { nationalShift: 1 } },
        { label: 'Run as the outsider who will clean up Washington', effects: { nationalShift: 1, momentum: 1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter opened his fall campaign at Warm Springs and called on Roosevelt\'s legacy.' }] },
    { id: 'rose-garden', date: '1976-09-13', target: 'ford', title: 'The Rose Garden strategy',
      text: 'Ford\'s advisers want him to stay at the White House signing bills and looking presidential instead of barnstorming.',
      choices: [
        { label: 'Stay in the Rose Garden', effects: { nationalShift: 1, money: 100 } },
        { label: 'Get out on the trail', effects: { momentum: 2, money: -100 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford stayed mostly at the White House through September, then campaigned hard in October.' }] },
    { id: 'audio-gap', date: '1976-09-23', target: 'both', title: '27 minutes of silence',
      text: 'The audio fails during the Philadelphia debate. Both candidates stand frozen at their lecterns for 27 minutes.',
      choices: [
        { label: 'Stand still and wait it out', effects: {} },
        { label: 'Chat with the audience', effects: { momentum: 1 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Both men stood almost motionless at their lecterns until the sound came back.' }, { who: 'carter', choice: 0, text: 'Both men stood almost motionless at their lecterns until the sound came back.' }] },
    { id: 'ruff-probe', date: '1976-09-27', target: 'ford', title: 'Special prosecutor looks at old campaign funds',
      text: 'Reports say Watergate special prosecutor Charles Ruff is investigating Ford\'s old congressional campaign accounts.',
      choices: [
        { label: 'Say nothing until it is over', effects: { nationalShift: -1 } },
        { label: 'Hold a press conference and deny everything', effects: { nationalShift: -1, momentum: 1 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford said little while the investigation ran.' }] },
    { id: 'ruff-cleared', date: '1976-10-14', target: 'ford', title: 'Cleared',
      text: 'The special prosecutor closes the investigation and finds no wrongdoing.', after: { event: 'ruff-probe' },
      choices: [
        { label: 'Call it vindication', effects: { nationalShift: 1 } },
        { label: 'Move on without comment', effects: { momentum: 1 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ruff cleared Ford on October 14, and Ford took questions about it at a news conference that day.' }] },
    { id: 'swine-flu', date: '1976-10-12', target: 'ford', title: 'Swine flu shots halted',
      text: 'After three elderly people die following flu shots in Pittsburgh, several states suspend the national vaccination program Ford launched.',
      choices: [
        { label: 'Get vaccinated on camera', effects: { nationalShift: 0, momentum: 1 } },
        { label: 'Leave it to the health officials', effects: { nationalShift: -1 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford got his flu shot on camera at the White House.' }] },
    { id: 'pardon-redux', date: '1976-02-02', target: 'ford', title: 'The pardon question won\'t die (what-if)', game: true, after: { event: 'pardon', choice: 1 },
      text: 'Ducking the pardon question made reporters dig harder. A new round of stories asks what you are hiding.',
      choices: [
        { label: 'Answer every question, once and for all', effects: { momentum: 1 } },
        { label: 'Keep dodging', effects: { momentum: -3 } },
      ] },
    { id: 'canal-texas', date: '1976-04-26', target: 'R', title: 'Canal fever in Texas (what-if)', game: true, after: { event: 'panama', choice: 0 },
      text: 'Your canal message is catching fire ahead of the Texas primary.',
      choices: [
        { label: 'Ride it all the way', effects: { momentum: 3 } },
        { label: 'Broaden the message', effects: { momentum: 1, org: 1 } },
      ] },
    { id: 'playboy-baptists', date: '1976-10-01', target: 'carter', title: 'Uneasy in the pews (what-if)', game: true, after: { event: 'playboy', choice: 0 },
      text: 'Laughing off the Playboy interview played badly with some Southern Baptists.',
      choices: [
        { label: 'Speak at a Baptist church about faith', effects: { nationalShift: 1 } },
        { label: 'Stay on the economy', effects: { nationalShift: -1 } },
      ] },
    { id: 'ethnic-backlash', date: '1976-10-12', target: 'ford', title: 'Polish-American anger (what-if)', game: true, after: { event: 'eastern-europe', choice: 1 },
      text: 'Standing by the Eastern Europe line has ethnic voters in Ohio and Pennsylvania organizing against you.',
      choices: [
        { label: 'Meet with Polish-American leaders', effects: { nationalShift: 1 } },
        { label: 'Hope it blows over', effects: { nationalShift: -1 } },
      ] },
    { id: 'pardon', date: '1975-10-20', target: 'ford', title: 'The pardon still stings',
      text: 'A year after Ford pardoned Richard Nixon, reporters keep asking whether there was a deal. How does the campaign answer?',
      choices: [
        { label: 'Defend it plainly: the country needed to move on', effects: { momentum: -2 } },
        { label: 'Avoid the question and talk about the economy', effects: { momentum: -4, org: 2 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford defended the pardon throughout the campaign and said there was no deal.' }] },
    { id: 'newyork-bailout', date: '1975-11-03', target: 'both', title: '"Ford to City: Drop Dead"',
      text: 'New York City is near bankruptcy and the President has refused a federal bailout. The tabloid headline is everywhere.',
      choices: [
        { label: 'Back help for New York', effects: { momentum: 2 } },
        { label: 'Stand with fiscal discipline', effects: { momentum: 1, money: 50 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford reversed course and signed federal loans for New York in December 1975.' }, { who: 'carter', choice: 0, text: 'Carter backed federal help for New York.' }] },
    { id: 'lockheed', date: '1976-02-09', target: 'both', title: 'Lockheed bribery scandal',
      text: 'Senate hearings reveal Lockheed paid bribes to foreign officials. Outsider candidates see an opening.',
      choices: [
        { label: 'Run against "the mess in Washington"', effects: { momentum: 3 } },
        { label: 'Call for new lobbying and ethics rules', effects: { momentum: 2, org: 1 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter\'s outsider message, "I\'ll never lie to you," fit the moment.' }] },
    { id: 'panama', date: '1976-04-12', target: 'R', title: 'The Panama Canal fight',
      text: 'Treaty talks over the Panama Canal have become a rallying cry on the right: "We built it, we paid for it, it\'s ours."',
      choices: [
        { label: 'Make the canal a centerpiece', effects: { momentum: 4 } },
        { label: 'Call for calm diplomacy', effects: { momentum: -1, money: 60 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan made the canal a centerpiece, and it helped him win in the South and West.' }, { who: 'ford', choice: 1, text: 'Ford defended the treaty talks as responsible diplomacy.' }] },
    { id: 'ethnic-purity', date: '1976-04-05', target: 'carter', title: '"Ethnic purity" remark',
      text: 'Asked about housing, Carter says neighborhoods should be able to keep their "ethnic purity." Civil rights leaders are furious.',
      choices: [
        { label: 'Apologize quickly and campaign in Black churches', effects: { momentum: -2 } },
        { label: 'Explain what you meant and move on', effects: { momentum: -6 } },
      ],
      real: [{ who: 'carter', choice: 0, text: 'Carter apologized within days and campaigned with Black leaders such as Martin Luther King Sr.' }] },
    { id: 'bicentennial', date: '1976-07-04', target: 'ford', title: 'The Bicentennial',
      text: 'The nation turns 200. Tall ships fill New York Harbor and the President presides over the celebration.',
      choices: [
        { label: 'Stay presidential, above the fray', effects: { momentum: 3, nationalShift: 1 } },
        { label: 'Use the moment to campaign hard', effects: { momentum: 1, money: 100 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford presided over the celebrations and kept partisan campaigning out of it.' }] },
    { id: 'pause', date: '1976-08-06', target: 'R', title: 'The economy hits a "pause"',
      text: 'Unemployment ticks back up toward 8%. The recovery the White House promised is stalling.',
      choices: [
        { label: 'Blame Congress for blocking tax cuts', effects: { nationalShift: -1 } },
        { label: 'Promise new jobs measures', effects: { nationalShift: -2, money: -100 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford\'s team called the slowdown a pause and blamed the Democratic Congress.' }] },
    { id: 'playboy', date: '1976-09-20', target: 'carter', title: 'The Playboy interview',
      text: 'Carter tells Playboy he has "committed adultery in my heart many times." Late-night comedians have a field day.',
      choices: [
        { label: 'Laugh it off and stay on message', effects: { nationalShift: -2 } },
        { label: 'Go on TV with a serious explanation', effects: { nationalShift: -1, momentum: -2 } },
      ],
      real: [{ who: 'carter', choice: 1, text: 'Carter tried to explain the remarks and later said he regretted the interview; his poll lead kept shrinking.' }] },
    { id: 'butz', date: '1976-10-04', target: 'R', title: 'Earl Butz resigns',
      text: 'The Agriculture Secretary quits after a racist joke he told on a flight becomes public.',
      choices: [
        { label: 'Accept the resignation and condemn the remark', effects: { nationalShift: -1 } },
        { label: 'Say little and hope it fades', effects: { nationalShift: -3 } },
      ],
      real: [{ who: 'ford', choice: 0, text: 'Ford accepted Butz\'s resignation on October 4.' }] },
    { id: 'eastern-europe', date: '1976-10-07', target: 'ford', title: '"No Soviet domination of Eastern Europe"',
      text: 'In the San Francisco debate, Ford says there is "no Soviet domination of Eastern Europe." Polish-American and other ethnic voters are stunned.',
      choices: [
        { label: 'Clarify within 24 hours', effects: { nationalShift: -2 } },
        { label: 'Stand by it for days, as Ford really did', effects: { nationalShift: -4 } },
      ],
      real: [{ who: 'ford', choice: 1, text: 'Ford did not fully take it back for about a week, and the story dominated the news.' }] },
    { id: 'dole-wars', date: '1976-10-16', target: 'R', title: '"Democrat wars"',
      text: 'In the VP debate the Republican running mate blames Democrats for the century\'s wars. It plays as harsh.',
      requiresVp: 'dole',
      choices: [
        { label: 'Have him walk it back', effects: { nationalShift: -1 } },
        { label: 'Double down', effects: { nationalShift: -2, momentum: 1 } },
      ],
      real: [{ who: 'dole', choice: 1, text: 'Dole did not take it back, and many voters saw the debate as a loss for him.' }] },
  ],
};
