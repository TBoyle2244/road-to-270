// 1972 presidential election.
// Sources: Wikipedia "1972 Democratic Party presidential primaries" (calendar, delegates, candidate dates),
// "1972 Republican Party presidential primaries", "1972 Republican National Convention", "1972 United States
// presidential election" (state results), "Pat Paulsen". Electoral votes follow the 1970 census.
// Democrats: 1972 was the first year under the McGovern-Fraser reforms. Each state's decisive contest is used: its
// primary, or its state convention where delegates were chosen by caucuses. Where uncommitted delegates won most
// of a state's seats (Illinois, the Deep South, Missouri and others), that state is "uncommitted" here. California
// and South Dakota were winner-take-all; Florida, Massachusetts, Pennsylvania, Ohio and others split by district.
// Territories (Canal Zone, Guam, Virgin Islands) are left out. 1,509 was the real majority of 3,016.
// Republicans: Nixon won 1,347 of 1,348 delegates. Primary dates are real; the other states' convention dates are
// spread over the spring (game), and delegates per state are game estimates in proportion to electoral votes.
// Candidate ratings, ideology, issue weights and appeal, and state leans are game estimates.
// lean: + favors Democrats, - favors Republicans, before home-state effects. Leans are the real Nixon-McGovern
// margin with most of Schmitz's vote given back to Nixon and the nominees' home pull removed, shifted 18 points toward McGovern.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1972,
  startDate: '1972-01-03',
  electionDay: '1972-11-07',
  conventions: { D: '1972-07-10', R: '1972-08-21' },
  houseControl: 'D',
  incumbentParty: 'R',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 1509, R: 675 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are won in each congressional district, so a statewide win usually brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },

  realNominees: { D: { name: 'George McGovern', vp: 'Sargent Shriver' }, R: { name: 'Richard Nixon', vp: 'Spiro Agnew' } },
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'R', CA: 'R', CO: 'R', CT: 'R', DE: 'R', DC: 'D', FL: 'R', GA: 'R', HI: 'R', ID: 'R', IL: 'R', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'R', ME: 'R', MD: 'R', MA: 'D', MI: 'R', MN: 'R', MS: 'R', MO: 'R', MT: 'R', NE: 'R', NV: 'R', NH: 'R', NJ: 'R', NM: 'R', NY: 'R', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'R', PA: 'R', RI: 'R', SC: 'R', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'R', VA: 'R', WA: 'R', WV: 'R', WI: 'R', WY: 'R' },
  realElectoral: { D: 17, R: 520 }, // the real electoral vote, including split and faithless electors
  historicalResult: 'In real life, President Nixon beat George McGovern 520 to 17 electoral votes and 60.7% to 37.5%, winning every state but Massachusetts. One Virginia elector voted for the Libertarian John Hospers. Five months earlier, burglars tied to Nixon\'s campaign had been arrested at the Watergate; the scandal forced him to resign in 1974.',
  blurb: 'Vietnam is still going, President Nixon has just opened the door to China, and the Democrats are running under new rules that put the nomination in the hands of primary voters. Front-runner Ed Muskie faces George McGovern\'s antiwar army, Hubert Humphrey\'s old coalition, and George Wallace, back as a Democrat. Shirley Chisholm is the first Black woman to seek a major party\'s nomination.',

  // Issue weights and appeal are game estimates, based on the issues the campaigns fought over.
  issueSource: 'the 1972 campaigns (game estimates)',
  issues: [
    { id: 'vietnam', name: 'The Vietnam War', weight: 1.4, salience: { NE: 1.1, South: 0.9, Midwest: 1, West: 1.1 }, options: [
      { id: 'withdraw', label: 'End the war now and bring every soldier home', lean: -40, appeal: { D: 3, R: -2, general: 0.5 }, regions: { NE: 1, West: 1 } },
      { id: 'honor', label: 'Peace with honor: wind the war down as South Vietnam takes over', lean: 30, appeal: { D: -1, R: 2, general: 1.5 }, regions: { South: 1, Midwest: 0.5 } } ] },
    { id: 'economy', name: 'Jobs and prices', weight: 1.2, salience: { NE: 1, South: 1, Midwest: 1.2, West: 1 }, options: [
      { id: 'demogrant', label: 'Share the wealth: a $1,000 grant for every American, paid for by taxing the rich', lean: -50, appeal: { D: 2, R: -2, general: -0.5 }, regions: { NE: 0.5 } },
      { id: 'controls', label: 'Keep wage and price controls and cut unemployment', lean: 15, appeal: { D: 0.5, R: 1, general: 1 }, regions: { Midwest: 1 } } ] },
    { id: 'crime', name: 'Crime and drugs', weight: 0.9, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'rootcauses', label: 'Fight crime at its roots: jobs, housing and drug treatment', lean: -30, appeal: { D: 1.5, R: -1.5, general: 0 }, regions: { NE: 0.5 } },
      { id: 'lawandorder', label: 'Law and order: more police and tougher sentences', lean: 40, appeal: { D: -0.5, R: 2, general: 1.5 }, regions: { South: 1 } } ] },
    { id: 'busing', name: 'School busing', weight: 0.8, salience: { NE: 1, South: 1.3, Midwest: 1.1, West: 0.8 }, options: [
      { id: 'courts', label: 'Follow the courts on busing to integrate schools', lean: -40, appeal: { D: 1, R: -2, general: -1 }, regions: { NE: 0.5 } },
      { id: 'stopbusing', label: 'Stop forced busing', lean: 40, appeal: { D: -0.5, R: 2, general: 1.5 }, regions: { South: 1, Midwest: 0.5 } } ] },
    { id: 'trust', name: 'Trust and leadership', weight: 0.6, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'cleanup', label: 'Clean up Washington and open up the government', lean: -20, appeal: { D: 1.5, R: -0.5, general: 0.5 }, regions: { West: 0.5 } },
      { id: 'experience', label: 'Steady, experienced leadership in a dangerous world', lean: 25, appeal: { D: 0, R: 1.5, general: 1 }, regions: { South: 0.5 } } ] },
  ],

  debateQuestions: {
    vietnam: 'How, and how fast, would you end the war in Vietnam?',
    economy: 'Prices are up and jobs are scarce. Would you keep wage and price controls?',
    crime: 'Americans are afraid of crime and drugs. What would you do?',
    busing: 'Should children be bused to integrate the schools?',
    trust: 'Why should Americans trust you to lead?',
  },

  candidates: [
    { id: 'mcgovern', stances: { vietnam: 'withdraw', economy: 'demogrant', crime: 'rootcauses', busing: 'courts', trust: 'cleanup' }, name: 'George McGovern', party: 'D', home: 'SD', title: 'U.S. Senator, South Dakota', ideology: -60,
      ratings: { money: 60, charisma: 60, organization: 90, debate: 55 }, historicalExit: null },
    { id: 'muskie', stances: { vietnam: 'withdraw', economy: 'controls', crime: 'rootcauses', busing: 'courts', trust: 'experience' }, name: 'Edmund Muskie', party: 'D', home: 'ME', title: 'U.S. Senator, Maine', ideology: -25,
      ratings: { money: 70, charisma: 50, organization: 65, debate: 50 }, historicalExit: '1972-04-27' },
    { id: 'humphrey72', stances: { vietnam: 'withdraw', economy: 'controls', crime: 'rootcauses', busing: 'courts', trust: 'experience' }, name: 'Hubert Humphrey', party: 'D', home: 'MN', title: 'U.S. Senator, Minnesota, and former Vice President', ideology: -35, entryDate: '1972-01-10',
      ratings: { money: 50, charisma: 50, organization: 60, debate: 60 }, historicalExit: null },
    { id: 'wallace72', stances: { vietnam: 'honor', economy: 'controls', crime: 'lawandorder', busing: 'stopbusing', trust: 'cleanup' }, name: 'George Wallace', party: 'D', home: 'AL', title: 'Governor of Alabama', ideology: 50, entryDate: '1972-01-13',
      ratings: { money: 45, charisma: 70, organization: 40, debate: 55 }, historicalExit: null },
    { id: 'jackson72', stances: { vietnam: 'honor', economy: 'controls', crime: 'lawandorder', busing: 'stopbusing', trust: 'experience' }, name: 'Henry "Scoop" Jackson', party: 'D', home: 'WA', title: 'U.S. Senator, Washington', ideology: -5,
      ratings: { money: 50, charisma: 30, organization: 45, debate: 45 }, historicalExit: '1972-05-02' },
    { id: 'chisholm', stances: { vietnam: 'withdraw', economy: 'demogrant', crime: 'rootcauses', busing: 'courts', trust: 'cleanup' }, name: 'Shirley Chisholm', party: 'D', home: 'NY', title: 'U.S. Representative, New York', ideology: -65, entryDate: '1972-01-25',
      ratings: { money: 15, charisma: 60, organization: 20, debate: 60 }, historicalExit: null },
    { id: 'lindsay', stances: { vietnam: 'withdraw', economy: 'controls', crime: 'rootcauses', busing: 'courts', trust: 'cleanup' }, name: 'John Lindsay', party: 'D', home: 'NY', title: 'Mayor of New York City', ideology: -35,
      ratings: { money: 45, charisma: 60, organization: 35, debate: 55 }, historicalExit: '1972-04-04' },
    { id: 'mills', stances: { vietnam: 'honor', economy: 'controls', crime: 'lawandorder', busing: 'stopbusing', trust: 'experience' }, name: 'Wilbur Mills', party: 'D', home: 'AR', title: 'U.S. Representative, Arkansas', ideology: 0, entryDate: '1972-02-11',
      ratings: { money: 30, charisma: 25, organization: 30, debate: 35 }, historicalExit: null },
    { id: 'nixon72', stances: { vietnam: 'honor', economy: 'controls', crime: 'lawandorder', busing: 'stopbusing', trust: 'experience' }, name: 'Richard Nixon', party: 'R', home: 'CA', title: 'President of the United States', ideology: 25, incumbent: true,
      ratings: { money: 90, charisma: 45, organization: 90, debate: 60 }, historicalExit: null },
    { id: 'mccloskey', stances: { vietnam: 'withdraw', economy: 'controls', crime: 'lawandorder', busing: 'courts', trust: 'cleanup' }, name: 'Pete McCloskey', party: 'R', home: 'CA', title: 'U.S. Representative, California', ideology: -5,
      ratings: { money: 15, charisma: 45, organization: 15, debate: 50 }, historicalExit: '1972-03-10' },
    { id: 'ashbrook', stances: { vietnam: 'honor', economy: 'controls', crime: 'lawandorder', busing: 'stopbusing', trust: 'cleanup' }, name: 'John Ashbrook', party: 'R', home: 'OH', title: 'U.S. Representative, Ohio', ideology: 70,
      ratings: { money: 15, charisma: 35, organization: 15, debate: 45 }, historicalExit: '1972-06-07' },
  ],

  staff: [
    { id: 'ghart', skill: 5, name: 'Gary Hart', role: 'manager', with: 'mcgovern' },
    { id: 'fmankiewicz', skill: 4, name: 'Frank Mankiewicz', role: 'press', with: 'mcgovern' },
    { id: 'rgrandmaison', skill: 4, name: 'Rick Stearns', role: 'organizer', with: 'mcgovern' },
    { id: 'hkimelman', skill: 4, name: 'Henry Kimelman', role: 'fundraiser', with: 'mcgovern' },
    { id: 'bnewman', skill: 4, name: 'Berl Bernhard', role: 'manager', with: 'muskie' },
    { id: 'jmitchell', skill: 4, name: 'John Mitchell', role: 'manager', with: 'nixon72' },
    { id: 'jmagruder', skill: 3, name: 'Jeb Magruder', role: 'organizer', with: 'nixon72' },
    { id: 'mstans', skill: 5, name: 'Maurice Stans', role: 'fundraiser', with: 'nixon72' },
    { id: 'g-manager1', skill: 3, name: 'A veteran party pro (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young antiwar organizer (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former newspaper columnist (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A survey researcher (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field director (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A college-campus organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A direct-mail fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'kennedy72', name: 'Ted Kennedy', title: 'U.S. Senator, Massachusetts', party: 'D', home: 'MA', weight: 5, ideology: -55, real: 'Stayed neutral in the primaries, then campaigned for McGovern' },
    { id: 'daley', name: 'Richard J. Daley', title: 'Mayor of Chicago', party: 'D', home: 'IL', weight: 4, ideology: -10, real: 'Ran the uncommitted Illinois slate; his delegates were unseated at the convention' },
    { id: 'meany', name: 'George Meany', title: 'President of the AFL-CIO', party: 'D', home: 'NY', weight: 4, ideology: -15, real: 'Kept the AFL-CIO neutral in the fall, the first time it had not backed the Democrat' },
    { id: 'rockefeller72', name: 'Nelson Rockefeller', title: 'Governor of New York', party: 'R', home: 'NY', weight: 4, ideology: -5, real: 'Nominated Nixon at the convention' },
    { id: 'reagan72', name: 'Ronald Reagan', title: 'Governor of California', party: 'R', home: 'CA', weight: 4, ideology: 65, real: 'Backed Nixon' },
    { id: 'connally', name: 'John Connally', title: 'Former Treasury Secretary, a Democrat', party: 'R', home: 'TX', weight: 3, ideology: 30, real: 'Led Democrats for Nixon' },
  ],

  thirdParty: [
    { id: 'schmitz', name: 'John Schmitz', title: 'American Independent Party nominee', home: 'CA', ideology: 75, share: 1.4, byState: { AL: 1.18, AK: 7.25, AZ: 3.25, AR: 0.47, CA: 2.78, CO: 1.81, CT: 1.25, DE: 1.12, GA: 0.07, ID: 9.3, IL: 0.05, IA: 1.8, KS: 2.38, KY: 1.65, LA: 4.95, ME: 0.03, MD: 1.38, MA: 0.12, MI: 1.81, MN: 1.8, MS: 1.8, MT: 4.23, NH: 1.01, NJ: 1.15, NM: 2.27, NC: 1.65, ND: 2.01, OH: 1.96, OK: 2.3, OR: 4.98, PA: 1.54, RI: 0.01, SC: 1.5, TN: 2.53, TX: 0.2, UT: 5.97, VA: 1.35, WA: 4.0, WI: 2.56, WY: 0.51 }, draws: { D: 0.3, R: 0.7 },
      real: 'Won 1.4% of the national vote, nearly 10% in Idaho', guide: 'The American Independent nominee, carrying on Wallace\'s 1968 party, won 1.4% nationally and over 9% in Idaho.', guideHurts: 'He pulls mostly from the Republican.' },
    { id: 'spock', name: 'Benjamin Spock', title: 'People\'s Party nominee', home: 'CT', ideology: -80, share: 0.1, draws: { D: 0.9, R: 0.1 },
      real: 'The famous baby doctor won 0.1%', guide: 'The famous baby doctor ran for the antiwar People\'s Party and won 0.1%.', guideHurts: 'He pulls from the Democrat.' },
  ],

  independent: {
    ballotDeadline: '1972-08-31',
    candidates: [
      { id: 'paulsen', name: 'Pat Paulsen', title: 'TV comedian (ran in 1972)', home: 'CA', ideology: 0, baseShare: 24,
        stances: { vietnam: 'withdraw', economy: 'controls', crime: 'rootcauses', busing: 'courts', trust: 'cleanup' },
        blurb: 'The deadpan comedian of The Smothers Brothers Comedy Hour, who first "ran" for president in 1968. In 1972 he really entered the New Hampshire Republican primary against Nixon. Here the joke candidate catches on and runs all the way to November as an independent.',
        strengths: 'Strengths: famous from TV, funny, and trusted by voters sick of both parties. Weaknesses: no organization, no money and no one in politics takes him seriously.',
        realNote: 'He really ran in the 1972 New Hampshire Republican primary and won about 1%. He never ran as an independent in the fall.',
        ratings: { money: 35, charisma: 85, organization: 10, debate: 55 } },
    ],
    vpShortlist: [
      { id: 'ind-gov72', debate: 55, name: 'A former governor who left his party (game)', home: 'OR', ideology: 0 },
      { id: 'ind-anchor72', debate: 60, name: 'A retired network anchorman (game)', home: 'NY', ideology: -5 },
      { id: 'ind-general72', debate: 45, name: 'A retired Army general (game)', home: 'TX', ideology: 15 },
    ],
  },

  guide: {
    delegateRules: 'Democrats: 1972 was the first year under the new McGovern-Fraser rules, which opened delegate selection to primary voters and caucus-goers. Delegates mostly split by vote share or congressional district; California and South Dakota were winner-take-all, and where uncommitted slates won (Illinois, much of the South), delegates choose at the convention. You need 1,509. Republicans: you need 675.',
    lateEntrants: 'Hubert Humphrey (January 10), George Wallace (January 13), Shirley Chisholm (January 25) and Wilbur Mills (February 11) enter on their real dates.',
    matching: 'There was no federal matching money in 1972.',
    spendingReal: 'no limit',
    debatesIntro: 'one real Democratic debate, McGovern against Humphrey on CBS before the California primary. There were no general-election debates in 1972: Nixon refused.',
    eventsSpan: '1972',
    whoseEvents: 'Play as Nixon and you face China and the Watergate break-in; play as McGovern and you face your $1,000 plan, a 2:48 a.m. acceptance speech and your running mate\'s past; play as Muskie, Wallace or Chisholm and you face their real moments.',
    historyExample: 'McGovern stood "1,000 percent" behind Thomas Eagleton, then dropped him six days later.',
    realMoment: 'The McGovern–Humphrey debate includes a choice that really happened about McGovern\'s $1,000 plan.',
    realMomentHurts: 'History says it cost him.',
    historyRepeat: 'Muskie can survive New Hampshire, Wallace can keep campaigning, and McGovern can carry more than Massachusetts.',
    whoFirst: 'George McGovern is the real nominee: a strong organization but far to the left. Ed Muskie is the early front-runner. Nixon is a heavy favorite in the fall. Pat Paulsen (Independent) really ran, as a joke.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  rules: {
    moneyScale: 1,
    primary: { matching: false },
    general: { privateFundraising: true },
    summary: [
      'There was no public money and no limit on how much one person could give. Nixon\'s campaign raised about $60 million, much of it from big donors.',
      'The Federal Election Campaign Act of 1971 took effect April 7, 1972: campaigns had to report their donors, and spending on TV and radio ads was capped.',
      'The Watergate scandal led Congress to pass contribution limits and public funding in 1974, first used in 1976.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'eagleton', debate: 55, name: 'Thomas Eagleton', home: 'MO', ideology: -30 },
      { id: 'shriver', debate: 55, name: 'Sargent Shriver', home: 'MD', ideology: -35 },
      { id: 'kennedyVp72', debate: 70, name: 'Ted Kennedy', home: 'MA', ideology: -55 },
      { id: 'mondale72', debate: 55, name: 'Walter Mondale', home: 'MN', ideology: -40 },
    ],
    R: [
      { id: 'agnew', debate: 55, name: 'Spiro Agnew', home: 'MD', ideology: 50, keepWith: 'nixon72' },
      { id: 'connallyVp', debate: 60, name: 'John Connally', home: 'TX', ideology: 30 },
      { id: 'rockefellerVp72', debate: 55, name: 'Nelson Rockefeller', home: 'NY', ideology: -5 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -28, 'South'), S('AK', 'Alaska', 3, 1, 'West'), S('AZ', 'Arizona', 6, -9, 'West'),
    S('AR', 'Arkansas', 6, -20, 'South'), S('CA', 'California', 45, 14, 'West'), S('CO', 'Colorado', 7, -7, 'West'),
    S('CT', 'Connecticut', 8, 0, 'NE'), S('DE', 'Delaware', 3, -2, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 17, -26, 'South'), S('GA', 'Georgia', 12, -32, 'South'), S('HI', 'Hawaii', 4, -5, 'West'),
    S('ID', 'Idaho', 4, -13, 'West'), S('IL', 'Illinois', 26, -2, 'Midwest'), S('IN', 'Indiana', 13, -17, 'Midwest'),
    S('IA', 'Iowa', 8, 0, 'Midwest'), S('KS', 'Kansas', 7, -21, 'Midwest'), S('KY', 'Kentucky', 9, -10, 'South'),
    S('LA', 'Louisiana', 10, -16, 'South'), S('ME', 'Maine', 4, -5, 'NE'), S('MD', 'Maryland', 10, -5, 'NE'),
    S('MA', 'Massachusetts', 14, 27, 'NE'), S('MI', 'Michigan', 21, 3, 'Midwest'), S('MN', 'Minnesota', 10, 12, 'Midwest'),
    S('MS', 'Mississippi', 7, -39, 'South'), S('MO', 'Missouri', 12, -9, 'Midwest'), S('MT', 'Montana', 4, 2, 'West'),
    S('NE', 'Nebraska', 5, -25, 'Midwest'), S('NV', 'Nevada', 3, -7, 'West'), S('NH', 'New Hampshire', 4, -11, 'NE'),
    S('NJ', 'New Jersey', 17, -6, 'NE'), S('NM', 'New Mexico', 4, -3, 'West'), S('NY', 'New York', 41, 1, 'NE'),
    S('NC', 'North Carolina', 13, -22, 'South'), S('ND', 'North Dakota', 3, -9, 'Midwest'), S('OH', 'Ohio', 25, -4, 'Midwest'),
    S('OK', 'Oklahoma', 8, -30, 'South'), S('OR', 'Oregon', 6, 13, 'West'), S('PA', 'Pennsylvania', 27, -1, 'NE'),
    S('RI', 'Rhode Island', 4, 12, 'NE'), S('SC', 'South Carolina', 8, -24, 'South'), S('SD', 'South Dakota', 4, 1, 'Midwest'),
    S('TN', 'Tennessee', 10, -18, 'South'), S('TX', 'Texas', 26, -15, 'South'), S('UT', 'Utah', 4, -18, 'West'),
    S('VT', 'Vermont', 3, -8, 'NE'), S('VA', 'Virginia', 12, -19, 'South'), S('WA', 'Washington', 9, 4, 'West'),
    S('WV', 'West Virginia', 6, -9, 'South'), S('WI', 'Wisconsin', 11, 8, 'Midwest'), S('WY', 'Wyoming', 3, -18, 'West')
  ],

  calendar: [
    C('1972-01-24', 'IA', 'D', 44, 'caucus'), C('1972-01-29', 'AZ', 'D', 25, 'caucus'), C('1972-02-27', 'MS', 'D', 25, 'caucus', 'uncommitted'),
    C('1972-03-07', 'NH', 'D', 20, 'primary'), C('1972-03-11', 'GA', 'D', 53, 'caucus', 'uncommitted'), C('1972-03-14', 'FL', 'D', 81, 'primary', 'district'),
    C('1972-03-21', 'IL', 'D', 170, 'primary', 'uncommitted'), C('1972-03-29', 'SC', 'D', 32, 'caucus', 'uncommitted'), C('1972-04-04', 'WI', 'D', 67, 'primary', 'district'),
    C('1972-04-17', 'ID', 'D', 17, 'caucus'), C('1972-04-20', 'VT', 'D', 12, 'caucus'), C('1972-04-25', 'MA', 'D', 102, 'primary', 'district'),
    C('1972-04-25', 'PA', 'D', 182, 'primary', 'district'), C('1972-04-28', 'NV', 'D', 11, 'caucus'), C('1972-04-29', 'KY', 'D', 47, 'caucus', 'uncommitted'),
    C('1972-05-02', 'AL', 'D', 37, 'primary', 'district'), C('1972-05-02', 'IN', 'D', 76, 'primary'), C('1972-05-02', 'OH', 'D', 153, 'primary', 'district'),
    C('1972-05-02', 'DC', 'D', 15, 'primary', 'uncommitted'), C('1972-05-04', 'TN', 'D', 49, 'primary', 'district'), C('1972-05-05', 'MN', 'D', 64, 'caucus'),
    C('1972-05-06', 'NC', 'D', 64, 'primary'), C('1972-05-09', 'NE', 'D', 22, 'primary'), C('1972-05-09', 'WV', 'D', 35, 'primary'),
    C('1972-05-12', 'WY', 'D', 11, 'caucus', 'uncommitted'), C('1972-05-13', 'KS', 'D', 35, 'caucus', 'uncommitted'), C('1972-05-13', 'LA', 'D', 44, 'caucus', 'uncommitted'),
    C('1972-05-16', 'MD', 'D', 53, 'primary', 'district'), C('1972-05-16', 'MI', 'D', 132, 'primary'), C('1972-05-19', 'ME', 'D', 20, 'caucus'),
    C('1972-05-19', 'HI', 'D', 17, 'caucus', 'uncommitted'), C('1972-05-20', 'WA', 'D', 52, 'caucus'), C('1972-05-23', 'MO', 'D', 73, 'caucus', 'uncommitted'),
    C('1972-05-23', 'OR', 'D', 34, 'primary', 'district'), C('1972-05-23', 'RI', 'D', 22, 'primary'), C('1972-05-26', 'AK', 'D', 10, 'caucus', 'uncommitted'),
    C('1972-06-02', 'CT', 'D', 51, 'caucus', 'uncommitted'), C('1972-06-03', 'OK', 'D', 39, 'caucus', 'uncommitted'), C('1972-06-06', 'CA', 'D', 271, 'primary', 'wta'),
    C('1972-06-06', 'SD', 'D', 17, 'primary', 'wta'), C('1972-06-06', 'NJ', 'D', 109, 'primary', 'district'), C('1972-06-06', 'NM', 'D', 18, 'primary'),
    C('1972-06-09', 'VA', 'D', 53, 'caucus'), C('1972-06-13', 'TX', 'D', 130, 'caucus'), C('1972-06-16', 'CO', 'D', 36, 'caucus'),
    C('1972-06-16', 'ND', 'D', 14, 'caucus'), C('1972-06-16', 'UT', 'D', 19, 'caucus'), C('1972-06-17', 'MT', 'D', 17, 'caucus'),
    C('1972-06-17', 'PR', 'D', 7, 'caucus'), C('1972-06-20', 'NY', 'D', 278, 'primary', 'district'), C('1972-06-24', 'AR', 'D', 27, 'caucus', 'uncommitted'),
    C('1972-06-24', 'DE', 'D', 13, 'caucus', 'uncommitted'), C('1972-03-07', 'NH', 'R', 10, 'primary'), C('1972-03-14', 'FL', 'R', 43, 'primary'),
    C('1972-03-21', 'IL', 'R', 65, 'primary'), C('1972-03-25', 'AK', 'R', 8, 'caucus'), C('1972-03-27', 'AL', 'R', 23, 'caucus'),
    C('1972-03-29', 'AR', 'R', 15, 'caucus'), C('1972-04-04', 'WI', 'R', 28, 'primary'), C('1972-04-06', 'AZ', 'R', 15, 'caucus'),
    C('1972-04-07', 'CO', 'R', 18, 'caucus'), C('1972-04-08', 'CT', 'R', 20, 'caucus'), C('1972-04-09', 'DC', 'R', 8, 'caucus'),
    C('1972-04-10', 'DE', 'R', 8, 'caucus'), C('1972-04-11', 'GA', 'R', 30, 'caucus'), C('1972-04-12', 'HI', 'R', 10, 'caucus'),
    C('1972-04-13', 'IA', 'R', 20, 'caucus'), C('1972-04-14', 'ID', 'R', 10, 'caucus'), C('1972-04-15', 'KS', 'R', 18, 'caucus'),
    C('1972-04-16', 'KY', 'R', 23, 'caucus'), C('1972-04-17', 'LA', 'R', 25, 'caucus'), C('1972-04-18', 'ME', 'R', 10, 'caucus'),
    C('1972-04-19', 'MN', 'R', 25, 'caucus'), C('1972-04-20', 'MO', 'R', 30, 'caucus'), C('1972-04-21', 'MS', 'R', 18, 'caucus'),
    C('1972-04-22', 'MT', 'R', 10, 'caucus'), C('1972-04-23', 'ND', 'R', 8, 'caucus'), C('1972-04-24', 'NV', 'R', 8, 'caucus'),
    C('1972-04-25', 'MA', 'R', 35, 'primary'), C('1972-04-25', 'NY', 'R', 103, 'caucus'), C('1972-04-25', 'PA', 'R', 68, 'primary'),
    C('1972-05-02', 'IN', 'R', 33, 'primary'), C('1972-05-02', 'OH', 'R', 63, 'primary'), C('1972-05-03', 'OK', 'R', 20, 'caucus'),
    C('1972-05-04', 'SC', 'R', 20, 'caucus'), C('1972-05-04', 'TN', 'R', 25, 'primary'), C('1972-05-05', 'TX', 'R', 65, 'caucus'),
    C('1972-05-06', 'NC', 'R', 33, 'primary'), C('1972-05-06', 'UT', 'R', 10, 'caucus'), C('1972-05-07', 'VA', 'R', 30, 'caucus'),
    C('1972-05-08', 'VT', 'R', 8, 'caucus'), C('1972-05-09', 'NE', 'R', 13, 'primary'), C('1972-05-09', 'WA', 'R', 23, 'caucus'),
    C('1972-05-09', 'WV', 'R', 15, 'primary'), C('1972-05-10', 'WY', 'R', 8, 'caucus'), C('1972-05-16', 'MD', 'R', 25, 'primary'),
    C('1972-05-16', 'MI', 'R', 53, 'primary'), C('1972-05-23', 'OR', 'R', 15, 'primary'), C('1972-05-23', 'RI', 'R', 10, 'primary'),
    C('1972-06-06', 'CA', 'R', 104, 'primary', 'wta'), C('1972-06-06', 'NJ', 'R', 43, 'primary'), C('1972-06-06', 'NM', 'R', 10, 'primary'),
    C('1972-06-06', 'SD', 'R', 10, 'primary')
  ],

  debates: [
    { date: '1972-05-28', phase: 'primary', party: 'D', title: 'CBS Face the Nation debate, California', topics: ['economy', 'vietnam', 'trust', 'busing'], participants: ['mcgovern', 'humphrey72'],
      note: 'The first of three televised McGovern–Humphrey debates before the California primary.',
      traps: [{ who: 'mcgovern', issue: 'economy', label: 'Defend the $1,000-for-everyone plan without saying what it costs', points: -10,
        feedback: 'Humphrey hammered McGovern on the plan\'s cost. It really happened, and McGovern dropped the idea by the end of the summer.' }] },
  ],

  events: [
    { id: 'china', date: '1972-02-21', target: 'nixon72', title: 'The trip to China',
      text: 'For the first time, an American president can visit Communist China.',
      choices: [
        { label: 'Go to Beijing and meet Mao Zedong on live TV', effects: { momentum: 4 } },
        { label: 'Send the Secretary of State instead', effects: { momentum: 1 } },
      ],
      real: [{ who: 'nixon72', choice: 0, text: 'Nixon arrived in Beijing on February 21, 1972, and met Mao Zedong. Americans watched the week-long trip on TV.' }] },
    { id: 'canuck', date: '1972-02-26', target: 'muskie', title: 'Outside the Union Leader',
      text: 'New Hampshire\'s biggest newspaper has printed a letter accusing you of a slur against French Canadians, and an attack on your wife. You are speaking outside its office in the snow.',
      choices: [
        { label: 'Let your anger and emotion show', effects: { momentum: -4 } },
        { label: 'Stay calm and deny it', effects: { momentum: -1 } },
      ],
      real: [{ who: 'muskie', choice: 0, text: 'Reporters said Muskie broke down in tears; he said it was melting snow. The "Canuck letter" was later tied to Nixon\'s campaign.' }] },
    { id: 'unbought', date: '1972-01-25', target: 'chisholm', title: 'Unbought and unbossed',
      text: 'You are ready to announce, as the first Black woman to seek a major party\'s nomination.',
      choices: [
        { label: 'Run as "the candidate of the people," in every primary you can afford', effects: { momentum: 2, money: -500 } },
        { label: 'Run only in a few states', effects: { org: 2 } },
      ],
      real: [{ who: 'chisholm', choice: 0, text: 'Chisholm announced on January 25, 1972: "I am the candidate of the people." Her slogan was "Unbought and Unbossed."' }] },
    { id: 'demogrant', date: '1972-01-17', target: 'mcgovern', title: 'A thousand dollars each',
      text: 'Your advisers have a plan to fight poverty: a $1,000 grant for every American, paid for by higher taxes on the rich.',
      choices: [
        { label: 'Propose it', effects: { momentum: 1, flag: 'demogrant' } },
        { label: 'Stick to tax reform', effects: {} },
      ],
      real: [{ who: 'mcgovern', choice: 0, text: 'McGovern proposed the $1,000 "demogrant" in January 1972. Opponents attacked its cost, and he replaced it with a new plan in late August.' }] },
    { id: 'wallace-shot', date: '1972-05-15', target: 'wallace72', title: 'Laurel, Maryland',
      text: 'A gunman shoots you at a shopping-center rally. You will live, but you may never walk again.',
      choices: [
        { label: 'Stay in the race from your hospital bed', effects: { momentum: 2, org: -10 } },
        { label: 'Withdraw', effects: { momentum: -5 } },
      ],
      real: [{ who: 'wallace72', choice: 0, text: 'Wallace was paralyzed. He won the Maryland and Michigan primaries the next day, but he could not campaign again and spoke at the convention from a wheelchair.' }] },
    { id: 'watergate', date: '1972-06-17', target: 'nixon72', title: 'A burglary at the Watergate',
      text: 'Five men have been arrested inside Democratic headquarters at the Watergate. One works for your re-election committee.',
      choices: [
        { label: 'Call it a third-rate burglary and say no one in the White House was involved', effects: { momentum: 0, flag: 'coverup' } },
        { label: 'Fire everyone involved and order a full investigation', effects: { momentum: -2 } },
      ],
      real: [{ who: 'nixon72', choice: 0, text: 'Nixon\'s press secretary called it "a third-rate burglary attempt." Six days later Nixon ordered the CIA to block the FBI\'s investigation. It barely touched the 1972 race; it ended his presidency in 1974.' }] },
    { id: 'come-home', date: '1972-07-14', target: 'mcgovern', title: 'Come home, America',
      text: 'Your convention has run hours late fighting over delegates and the vice-presidential vote. Your acceptance speech is ready.',
      choices: [
        { label: 'Give it now, at 2:48 in the morning', effects: { momentum: -1 } },
        { label: 'Force the convention to cut the debate so you speak in prime time', effects: { momentum: 1, org: -2 } },
      ],
      real: [{ who: 'mcgovern', choice: 0, text: 'McGovern began "Come home, America" at 2:48 a.m. Eastern, after most of the country had gone to bed.' }] },
    { id: 'eagleton-past', date: '1972-07-25', target: 'mcgovern', title: 'Your running mate\'s past', requiresVp: true,
      text: 'Reports reveal that your running mate was hospitalized for depression and given electroshock therapy, and never told you.',
      choices: [
        { label: 'Say you are behind them "1,000 percent," then replace them a week later', effects: { momentum: -4 } },
        { label: 'Stand by them all the way', effects: { momentum: -2 } },
        { label: 'Replace them right away', effects: { momentum: -1 } },
      ],
      real: [{ who: 'mcgovern', choice: 0, text: 'This happened to Thomas Eagleton. McGovern said he was behind him "1,000 percent"; Eagleton withdrew on July 31. Sargent Shriver replaced him.' }] },
    { id: 'peace-at-hand', date: '1972-10-26', target: 'nixon72', title: 'Peace is at hand',
      text: 'Your national security adviser has a draft deal with North Vietnam, two weeks before the election.',
      choices: [
        { label: 'Have him tell the press: "Peace is at hand"', effects: { momentum: 3 } },
        { label: 'Say nothing until it is signed', effects: { momentum: 1 } },
      ],
      real: [{ who: 'nixon72', choice: 0, text: 'Henry Kissinger told reporters "peace is at hand" on October 26, 1972. The deal was not signed until January 1973.' }] },

    // Pat Paulsen's what-if run (only when you play him).
    { id: 'paulsen-launch', date: '1972-01-20', target: 'paulsen', title: 'Is it still a joke?', game: true,
      text: 'Your mock campaign is drawing real crowds and real checks.',
      choices: [
        { label: 'Keep it funny: deadpan jokes about both parties', effects: { momentum: 3 } },
        { label: 'Get serious and announce a real platform', effects: { org: 4, momentum: -1 } },
      ] },
    { id: 'paulsen-tv', date: '1972-04-10', target: 'paulsen', title: 'Prime time', game: true,
      text: 'A network offers you a weekly TV spot.',
      choices: [
        { label: 'Take it: free airtime every week', effects: { momentum: 2, money: 1000 } },
        { label: 'Turn it down to look presidential', effects: { org: 2 } },
      ] },
    { id: 'paulsen-ballot', date: '1972-06-15', target: 'paulsen', title: 'Ballot lawyers', game: true,
      text: 'Both parties are suing to keep you off ballots.',
      choices: [
        { label: 'Hire lawyers and fight every case', effects: { money: -2000, org: 4 } },
        { label: 'Mock them on TV and dare them to keep going', effects: { momentum: 2 } },
      ] },
  ],
};
