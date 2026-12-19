// 1984 presidential election.
// Sources: Wikipedia "1984 Democratic Party presidential primaries" (results table, superdelegates, threshold),
// "1984 Republican Party presidential primaries", "Walter Mondale 1984 presidential campaign", "Ronald Reagan 1984
// presidential campaign", "1984 United States presidential debates"; state results from the American Presidency
// Project (presidency.ucsb.edu). 1984 Electoral College apportionment follows the 1980 census.
// Democrats: one contest per state, dated at the first stage that chose national delegates, with every later stage
// (district and state conventions) added in. Superdelegates (568 party leaders and elected officials) were new in 1984.
// Republicans: Reagan was unopposed. Their per-state delegate counts and dates are game estimates that add up to
// the real 2,235 (see docs/1984-todo.md).
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 1984 margin
// with the nominees' home-state and regional pull removed, shifted 25 points toward the Democrats so the fall is a
// contest (Reagan won by 18 points) (re-tuned in v1.36.0 so that with the computer playing everyone, the real winner's party is favored).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1984,
  startDate: '1983-10-17',
  electionDay: '1984-11-06',
  conventions: { D: '1984-07-16', R: '1984-08-20' },
  houseControl: 'D',
  incumbentParty: 'R',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 1967, R: 1118 },
  thresholds: { D: 20, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'A "loophole" primary: the winner of each congressional district takes that district\'s delegates, so a narrow statewide win can bring most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },
  // New in 1984: unpledged party leaders and elected officials. They declare after the last primaries.
  superdelegates: { D: { count: 568, date: '1984-06-06' } },

  realNominees: { D: { name: 'Walter Mondale', vp: 'Geraldine Ferraro' }, R: { name: 'Ronald Reagan', vp: 'George H. W. Bush' } },
  // Who carried each state in 1984.
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'R', CA: 'R', CO: 'R', CT: 'R', DE: 'R', DC: 'D', FL: 'R', GA: 'R', HI: 'R', ID: 'R', IL: 'R', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'R', ME: 'R', MD: 'R', MA: 'R', MI: 'R', MN: 'D', MS: 'R', MO: 'R', MT: 'R', NE: 'R', NV: 'R', NH: 'R', NJ: 'R', NM: 'R', NY: 'R', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'R', PA: 'R', RI: 'R', SC: 'R', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'R', VA: 'R', WA: 'R', WV: 'R', WI: 'R', WY: 'R' },
  historicalResult: 'In real life, Ronald Reagan beat Walter Mondale 525 to 13 electoral votes, carrying 49 states. Mondale won only Minnesota and the District of Columbia.',
  blurb: 'The economy is booming back from recession, and President Reagan is running on "Morning in America." Former Vice President Walter Mondale has the unions, the party leaders and the money, but Senator Gary Hart is selling "new ideas," and Jesse Jackson is building a Rainbow Coalition. For the first time, hundreds of superdelegates will help pick the Democratic nominee.',

  // Issues of 1984. Appeal numbers are game estimates: primary appeal by party, general appeal, and extra pull by region.
  // Issue weights: how much each issue mattered nationally, from the CBS News/New York Times poll of
  // Sep 30-Oct 4, 1984 (nuclear war 18%, economy 17%, unemployment 13%, domestic issues 11%, budget deficit 10%,
  // inflation 5%, the Soviet Union 4%). Central America did not make that list. The regional numbers (salience) are game estimates.
  issueSource: 'CBS News/New York Times, October 1984',
  issues: [
    { id: 'economy', name: 'The recovery', weight: 1.5, salience: { NE: 1, South: 1, Midwest: 1.3, West: 1 }, options: [
      { id: 'recovery', label: 'Stay the course: the recovery is working', lean: 40, appeal: { D: -1.5, R: 3, general: 1.5 }, regions: { South: 1, West: 1 } },
      { id: 'fairness', label: 'Fairness: the recovery is leaving millions behind', lean: -40, appeal: { D: 2.5, R: -2, general: 0 }, regions: { NE: 1, Midwest: 1 } } ] },
    { id: 'deficit', name: 'The deficit and taxes', weight: 0.9, salience: { NE: 1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'raise', label: 'Raise taxes to cut the deficit', lean: -30, appeal: { D: 1.5, R: -2, general: -1 }, regions: { NE: 0.5 } },
      { id: 'notax', label: 'No tax increase: grow out of the deficit', lean: 40, appeal: { D: -0.5, R: 2.5, general: 1 }, regions: { South: 1, West: 1 } } ] },
    { id: 'arms', name: 'Nuclear arms and the Soviet Union', weight: 1.3, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'freeze', label: 'A mutual nuclear freeze with the Soviets', lean: -45, appeal: { D: 2.5, R: -2, general: 0.5 }, regions: { NE: 1, West: 0.5 } },
      { id: 'strength', label: 'Peace through strength, and a missile defense ("Star Wars")', lean: 50, appeal: { D: -1, R: 3, general: 0.5 }, regions: { South: 1.5, West: 1 } } ] },
    { id: 'centralam', name: 'Central America', weight: 0.6, salience: { NE: 0.9, South: 1.1, Midwest: 0.9, West: 1.1 }, options: [
      { id: 'contras', label: 'Back the Contras and stop communism in our hemisphere', lean: 50, appeal: { D: -1.5, R: 2.5, general: 0 }, regions: { South: 1, West: 0.5 } },
      { id: 'nointervention', label: 'Keep American troops and money out of Central America', lean: -40, appeal: { D: 2, R: -1.5, general: 0.5 }, regions: { NE: 0.5, West: 0.5 } } ] },
    { id: 'direction', name: 'Where the party goes next', weight: 0.8, salience: { NE: 1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'newideas', label: 'New ideas for a new generation', lean: -10, appeal: { D: 1.5, R: 0.5, general: 0.5 }, regions: { West: 1, NE: 0.5 } },
      { id: 'coalition', label: 'The party\'s traditions: labor, civil rights, the New Deal', lean: -40, appeal: { D: 2, R: -1.5, general: -0.5 }, regions: { Midwest: 1, NE: 0.5, South: 0.5 } } ] },
  ],

  debateQuestions: {
    economy: 'The economy grew faster this year than at any time in three decades. Is the recovery fair?',
    deficit: 'The federal deficit is near $200 billion. Will you raise taxes to bring it down?',
    arms: 'Arms talks with the Soviet Union have broken off. Do you support a nuclear freeze, or a missile defense?',
    centralam: 'Should the United States fund the Contras fighting the government of Nicaragua?',
    direction: 'Your party lost 44 states in 1980. What should it stand for now?',
  },

  candidates: [
    { id: 'mondale', stances: { economy: 'fairness', deficit: 'raise', arms: 'freeze', centralam: 'nointervention', direction: 'coalition' }, name: 'Walter Mondale', party: 'D', home: 'MN', title: 'Former Vice President', ideology: -40,
      ratings: { money: 85, charisma: 45, organization: 90, debate: 60 }, historicalExit: null },
    { id: 'hart', stances: { economy: 'fairness', deficit: 'raise', arms: 'freeze', centralam: 'nointervention', direction: 'newideas' }, name: 'Gary Hart', party: 'D', home: 'CO', title: 'U.S. Senator, Colorado', ideology: -25,
      ratings: { money: 45, charisma: 70, organization: 40, debate: 65 }, historicalExit: null },
    { id: 'jackson', stances: { economy: 'fairness', deficit: 'raise', arms: 'freeze', centralam: 'nointervention', direction: 'coalition' }, name: 'Jesse Jackson', party: 'D', home: 'IL', title: 'Civil rights leader', ideology: -75, entryDate: '1983-11-03',
      ratings: { money: 25, charisma: 80, organization: 30, debate: 70 }, historicalExit: null },
    { id: 'glenn', stances: { economy: 'fairness', deficit: 'raise', arms: 'strength', centralam: 'nointervention', direction: 'newideas' }, name: 'John Glenn', party: 'D', home: 'OH', title: 'U.S. Senator, Ohio', ideology: -10,
      ratings: { money: 65, charisma: 45, organization: 45, debate: 45 }, historicalExit: '1984-03-16' },
    { id: 'mcgovern', stances: { economy: 'fairness', deficit: 'raise', arms: 'freeze', centralam: 'nointervention', direction: 'coalition' }, name: 'George McGovern', party: 'D', home: 'SD', title: 'Former Senator, South Dakota', ideology: -75,
      ratings: { money: 20, charisma: 50, organization: 20, debate: 60 }, historicalExit: '1984-03-14' },
    { id: 'cranston', stances: { economy: 'fairness', deficit: 'raise', arms: 'freeze', centralam: 'nointervention', direction: 'coalition' }, name: 'Alan Cranston', party: 'D', home: 'CA', title: 'U.S. Senator, California', ideology: -45,
      ratings: { money: 45, charisma: 35, organization: 40, debate: 45 }, historicalExit: '1984-02-29' },
    { id: 'hollings', stances: { economy: 'fairness', deficit: 'raise', arms: 'strength', centralam: 'nointervention', direction: 'newideas' }, name: 'Fritz Hollings', party: 'D', home: 'SC', title: 'U.S. Senator, South Carolina', ideology: 0,
      ratings: { money: 30, charisma: 50, organization: 25, debate: 60 }, historicalExit: '1984-03-01' },
    { id: 'askew', stances: { economy: 'fairness', deficit: 'raise', arms: 'strength', centralam: 'nointervention', direction: 'newideas' }, name: 'Reubin Askew', party: 'D', home: 'FL', title: 'Former Governor of Florida', ideology: 5,
      ratings: { money: 30, charisma: 40, organization: 25, debate: 45 }, historicalExit: '1984-03-01' },
    { id: 'reagan', stances: { economy: 'recovery', deficit: 'notax', arms: 'strength', centralam: 'contras', direction: 'newideas' }, name: 'Ronald Reagan', party: 'R', home: 'CA', title: 'President of the United States', ideology: 70, incumbent: true,
      ratings: { money: 95, charisma: 95, organization: 90, debate: 65 }, historicalExit: null },
  ],

  // Campaign staff. "with" = who they worked for in 1984; they start on that team.
  // Entries marked (game) are invented hires so every campaign has options. skill (1-5 stars) is a game estimate.
  staff: [
    { id: 'bbeckel', skill: 4, name: 'Bob Beckel', role: 'manager', with: 'mondale' },
    { id: 'misaacs', skill: 3, name: 'Maxine Isaacs', role: 'press', with: 'mondale' },
    { id: 'phart84', skill: 4, name: 'Peter Hart', role: 'pollster', with: 'mondale' },
    { id: 'rspence', skill: 3, name: 'Roy Spence', role: 'admaker', with: 'mondale' },
    { id: 'ptully', skill: 4, name: 'Paul Tully', role: 'organizer', with: 'mondale' },
    { id: 'jjohnson', skill: 4, name: 'James A. Johnson', role: 'fundraiser', with: 'mondale' },
    { id: 'pcaddell84', skill: 4, name: 'Pat Caddell', role: 'pollster', with: 'hart' },
    { id: 'kbushkin', skill: 3, name: 'Kathy Bushkin', role: 'press', with: 'hart' },
    { id: 'apinkney', skill: 3, name: 'Arnold Pinkney', role: 'manager', with: 'jackson' },
    { id: 'erollins', skill: 5, name: 'Ed Rollins', role: 'manager', with: 'reagan' },
    { id: 'latwater', skill: 4, name: 'Lee Atwater', role: 'organizer', with: 'reagan' },
    { id: 'rwirthlin84', skill: 5, name: 'Richard Wirthlin', role: 'pollster', with: 'reagan' },
    { id: 'jlake', skill: 4, name: 'James Lake', role: 'press', with: 'reagan' },
    { id: 'jrodgers', skill: 4, name: 'Joe Rodgers', role: 'fundraiser', with: 'reagan' },
    { id: 'tuesday', skill: 5, name: 'The Tuesday Team ad agency', role: 'admaker', with: 'reagan' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former network producer (game)', role: 'press' },
    { id: 'g-pollster', skill: 2, name: 'A university pollster (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 2, name: 'A direct-mail fundraiser (game)', role: 'fundraiser' },
  ],

  // Endorsers. "real" says what they actually did in 1984; in the game anyone can win them.
  endorsers: [
    { id: 'jcarter', name: 'Jimmy Carter', title: 'Former President', party: 'D', home: 'GA', weight: 4, ideology: -15, real: 'Backed Mondale' },
    { id: 'kirkland', name: 'Lane Kirkland', title: 'President of the AFL-CIO', party: 'D', home: 'NY', weight: 5, ideology: -40, real: 'Backed Mondale (the AFL-CIO\'s first primary endorsement)' },
    { id: 'oneill', name: 'Tip O\'Neill', title: 'Speaker of the House', party: 'D', home: 'MA', weight: 4, ideology: -40, real: 'Backed Mondale' },
    { id: 'csking84', name: 'Coretta Scott King', title: 'Civil rights leader', party: 'D', home: 'GA', weight: 3, ideology: -50, real: 'Backed Mondale' },
    { id: 'ayoung84', name: 'Andrew Young', title: 'Mayor of Atlanta', party: 'D', home: 'GA', weight: 3, ideology: -45, real: 'Backed Mondale' },
    { id: 'cuomo', name: 'Mario Cuomo', title: 'Governor of New York', party: 'D', home: 'NY', weight: 4, ideology: -40, real: 'Backed Mondale' },
    { id: 'goldwater', name: 'Barry Goldwater', title: 'U.S. Senator, Arizona', party: 'R', home: 'AZ', weight: 3, ideology: 75, real: 'Backed Reagan' },
    { id: 'gford84', name: 'Gerald Ford', title: 'Former President', party: 'R', home: 'MI', weight: 4, ideology: 25, real: 'Backed Reagan' },
  ],

  // A celebrity independent you can run as. Invented for the game: no such person ran.
  independent: {
    ballotDeadline: '1984-08-31',
    candidates: [
      { id: 'sullivan', name: 'Mickey Sullivan', title: 'Host of the top late-night talk show (game character)', home: 'NY', ideology: -5, baseShare: 18,
        blurb: 'Fifteen million people watch his monologue every night. He jokes that both parties are the punchline, and a lot of voters agree with him.',
        ratings: { money: 75, charisma: 95, organization: 15, debate: 55 } },
    ],
    vpShortlist: [
      { id: 'ind-okafor', debate: 55, name: 'Dr. Grace Okafor, surgeon and author (game)', home: 'MD', ideology: -10 },
      { id: 'ind-dutton', debate: 50, name: 'Gov. Ray Dutton (game)', home: 'CO', ideology: 20 },
      { id: 'ind-kowalski', debate: 45, name: 'Stan Kowalski, auto union leader (game)', home: 'MI', ideology: -20 },
    ],
  },

  // Year-specific text for the How to Play guide and FAQ.
  guide: {
    delegateRules: 'Democrats: delegates split by vote share, but you need at least 20% to win any, and some big states (Illinois, Pennsylvania, Maryland, New Jersey and California) ran "loophole" primaries where each district\'s winner takes its delegates. New in 1984: 568 superdelegates, party leaders and elected officials, declare after the last primaries and lean hard toward whoever leads. Republicans: Reagan was unopposed, so their contests are a formality.',
    lateEntrants: 'Jesse Jackson entered on November 3, 1983. He gets six weeks to build support before low polls can push him out.',
    matching: 'Matching money started January 1, 1984. Every major candidate took it.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about $20.2 million',
    debatesIntro: 'the 1984 Democratic primary debates (Hanover, Des Moines, Atlanta and New York), the Bush–Ferraro vice-presidential debate, and the two Reagan–Mondale debates in Louisville and Kansas City.',
    eventsSpan: '1983–84',
    whoseEvents: 'Play as Reagan and you face Beirut and Grenada; play as Jackson and you face the "Hymietown" remark; play as Mondale and you decide whether to promise a tax increase.',
    historyExample: 'Mondale\'s "Where\'s the beef?" line stopped Hart\'s surge in the Atlanta debate.',
    realMoment: 'Some debates include a choice that really happened. Play Mondale in Atlanta and you may be offered "Where\'s the beef?" Play Reagan in Kansas City and you may be offered the line about your opponent\'s "youth and inexperience."',
    realMomentHurts: 'Not every real moment was a good one: Reagan\'s rambling close in Louisville made his age an issue.',
    historyRepeat: 'Hart can beat Mondale, and Mondale can win states Reagan took.',
    whoFirst: 'Ronald Reagan is the easiest start: the primaries are a formality, so build money and organization for the fall. Walter Mondale has the money, the unions and the party leaders, so superdelegates favor him. Gary Hart and Jesse Jackson are real challenges: Hart needs early wins and the loophole states, and Jackson needs the South and the big cities.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  // Real campaign-finance rules for 1984 (Federal Election Campaign Act as amended).
  // $20.2M primary limit and $40.4M general grant: FEC Annual Report 1984 (chapter 1 and table II).
  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '1984-01-01', spendingLimit: 20200 },
    general: { publicGrant: 40400, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate at most $1,000 per election.',
      'In the primaries, the government matched individual contributions up to $250 each for candidates who qualified.',
      'Candidates taking matching funds could spend about $20.2 million in the primaries.',
      'Each major-party nominee received $40.4 million in public funds for the general election and could not raise private money for their campaign.',
      'New for 1984: 568 Democratic superdelegates (party leaders and elected officials) went to the convention unpledged.',
    ],
  },

  // Democrats: Mondale\'s real 1984 shortlist (he interviewed all five). Republicans: Bush was renominated.
  vpShortlist: {
    D: [
      { id: 'ferraro', debate: 60, name: 'Geraldine Ferraro', home: 'NY', ideology: -40 },
      { id: 'bentsen', debate: 60, name: 'Lloyd Bentsen', home: 'TX', ideology: -5 },
      { id: 'feinstein', debate: 55, name: 'Dianne Feinstein', home: 'CA', ideology: -25 },
      { id: 'cisneros', debate: 55, name: 'Henry Cisneros', home: 'TX', ideology: -25 },
      { id: 'bradley', debate: 50, name: 'Tom Bradley', home: 'CA', ideology: -30 },
    ],
    R: [
      { id: 'bushvp84', debate: 55, name: 'George H. W. Bush', home: 'TX', ideology: 30, keepWith: 'reagan' },
      { id: 'kemp84', debate: 55, name: 'Jack Kemp (game)', home: 'NY', ideology: 60 },
      { id: 'dole84', debate: 55, name: 'Bob Dole (game)', home: 'KS', ideology: 45 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, 3, 'South'), S('AK', 'Alaska', 3, -10, 'West'), S('AZ', 'Arizona', 7, -7, 'West'),
    S('AR', 'Arkansas', 6, 3, 'South'), S('CA', 'California', 47, 17, 'West'), S('CO', 'Colorado', 8, -1, 'West'),
    S('CT', 'Connecticut', 8, 3, 'NE'), S('DE', 'Delaware', 3, 5, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 21, -6, 'South'), S('GA', 'Georgia', 12, 5, 'South'), S('HI', 'Hawaii', 4, 16, 'West'),
    S('ID', 'Idaho', 4, -19, 'West'), S('IL', 'Illinois', 24, 10, 'Midwest'), S('IN', 'Indiana', 12, -1, 'Midwest'),
    S('IA', 'Iowa', 8, 16, 'Midwest'), S('KS', 'Kansas', 7, -11, 'Midwest'), S('KY', 'Kentucky', 9, 4, 'South'),
    S('LA', 'Louisiana', 10, 2, 'South'), S('ME', 'Maine', 4, 3, 'NE'), S('MD', 'Maryland', 10, 20, 'NE'),
    S('MA', 'Massachusetts', 13, 22, 'NE'), S('MI', 'Michigan', 20, 4, 'Midwest'), S('MN', 'Minnesota', 10, 17, 'Midwest'),
    S('MS', 'Mississippi', 7, 1, 'South'), S('MO', 'Missouri', 11, 3, 'Midwest'), S('MT', 'Montana', 4, 5, 'West'),
    S('NE', 'Nebraska', 5, -19, 'Midwest'), S('NV', 'Nevada', 4, -7, 'West'), S('NH', 'New Hampshire', 4, -13, 'NE'),
    S('NJ', 'New Jersey', 16, 4, 'NE'), S('NM', 'New Mexico', 5, 7, 'West'), S('NY', 'New York', 36, 17, 'NE'),
    S('NC', 'North Carolina', 13, 1, 'South'), S('ND', 'North Dakota', 3, -8, 'Midwest'), S('OH', 'Ohio', 23, 4, 'Midwest'),
    S('OK', 'Oklahoma', 8, -13, 'South'), S('OR', 'Oregon', 7, 15, 'West'), S('PA', 'Pennsylvania', 25, 18, 'NE'),
    S('RI', 'Rhode Island', 4, 21, 'NE'), S('SC', 'South Carolina', 8, -3, 'South'), S('SD', 'South Dakota', 3, -3, 'Midwest'),
    S('TN', 'Tennessee', 11, 9, 'South'), S('TX', 'Texas', 29, -2, 'South'), S('UT', 'Utah', 5, -23, 'West'),
    S('VT', 'Vermont', 3, 8, 'NE'), S('VA', 'Virginia', 12, 0, 'South'), S('WA', 'Washington', 10, 14, 'West'),
    S('WV', 'West Virginia', 6, 15, 'South'), S('WI', 'Wisconsin', 11, 14, 'Midwest'), S('WY', 'Wyoming', 3, -15, 'West'),
  ],

  calendar: [
    // Democrats (all stages of each state\'s process, dated at the first stage that chose national delegates)
    C('1984-02-20', 'IA', 'D', 58, 'caucus'), C('1984-02-28', 'NH', 'D', 20, 'primary'), C('1984-03-04', 'ME', 'D', 27, 'caucus'),
    C('1984-03-10', 'WY', 'D', 12, 'caucus'), C('1984-03-13', 'AL', 'D', 52, 'primary'), C('1984-03-13', 'FL', 'D', 123, 'primary'),
    C('1984-03-13', 'GA', 'D', 84, 'primary'), C('1984-03-13', 'MA', 'D', 106, 'primary'), C('1984-03-13', 'RI', 'D', 22, 'primary'),
    C('1984-03-13', 'HI', 'D', 19, 'caucus'), C('1984-03-13', 'NV', 'D', 17, 'caucus'), C('1984-03-13', 'OK', 'D', 47, 'caucus'),
    C('1984-03-13', 'WA', 'D', 66, 'caucus'), C('1984-03-14', 'DE', 'D', 18, 'caucus'), C('1984-03-14', 'ND', 'D', 12, 'caucus'),
    C('1984-03-15', 'AK', 'D', 11, 'caucus'), C('1984-03-17', 'AR', 'D', 42, 'caucus'), C('1984-03-17', 'KY', 'D', 53, 'caucus'),
    C('1984-03-17', 'MI', 'D', 155, 'caucus'), C('1984-03-17', 'MS', 'D', 43, 'caucus'), C('1984-03-17', 'SC', 'D', 43, 'caucus'),
    C('1984-03-18', 'PR', 'D', 53, 'caucus', 'wta'), C('1984-03-20', 'IL', 'D', 194, 'primary', 'district'), C('1984-03-20', 'MN', 'D', 78, 'caucus'),
    C('1984-03-24', 'KS', 'D', 44, 'caucus'), C('1984-03-24', 'VA', 'D', 78, 'caucus'), C('1984-03-25', 'MT', 'D', 20, 'caucus'),
    C('1984-03-27', 'CT', 'D', 60, 'primary'), C('1984-04-03', 'NY', 'D', 285, 'primary'), C('1984-04-07', 'LA', 'D', 69, 'caucus'),
    C('1984-04-07', 'WI', 'D', 71, 'caucus'), C('1984-04-10', 'PA', 'D', 172, 'primary', 'district'), C('1984-04-14', 'AZ', 'D', 40, 'caucus'),
    C('1984-04-16', 'UT', 'D', 24, 'caucus'), C('1984-04-17', 'MO', 'D', 83, 'caucus'), C('1984-04-24', 'VT', 'D', 17, 'caucus'),
    C('1984-05-01', 'DC', 'D', 16, 'primary'), C('1984-05-01', 'TN', 'D', 76, 'primary'), C('1984-05-05', 'TX', 'D', 186, 'caucus'),
    C('1984-05-07', 'CO', 'D', 48, 'caucus'), C('1984-05-08', 'IN', 'D', 80, 'primary'), C('1984-05-08', 'MD', 'D', 70, 'primary', 'district'),
    C('1984-05-08', 'NC', 'D', 80, 'primary'), C('1984-05-08', 'OH', 'D', 176, 'primary'), C('1984-05-15', 'NE', 'D', 24, 'primary'),
    C('1984-05-15', 'OR', 'D', 47, 'primary'), C('1984-05-22', 'ID', 'D', 20, 'primary'), C('1984-06-05', 'CA', 'D', 333, 'primary', 'district'),
    C('1984-06-05', 'NJ', 'D', 107, 'primary', 'district'), C('1984-06-05', 'NM', 'D', 27, 'primary'), C('1984-06-05', 'SD', 'D', 15, 'primary'),
    C('1984-06-05', 'WV', 'D', 35, 'primary'),
    // Republicans (game estimates: Reagan was unopposed)
    C('1984-02-20', 'IA', 'R', 42, 'caucus'), C('1984-02-28', 'NH', 'R', 25, 'primary'), C('1984-03-04', 'ME', 'R', 24, 'caucus'),
    C('1984-03-10', 'WY', 'R', 22, 'caucus'), C('1984-03-13', 'FL', 'R', 58, 'primary'), C('1984-03-13', 'MA', 'R', 48, 'primary'),
    C('1984-03-13', 'WA', 'R', 42, 'caucus'), C('1984-03-13', 'GA', 'R', 41, 'primary'), C('1984-03-13', 'OK', 'R', 32, 'caucus'),
    C('1984-03-13', 'AL', 'R', 31, 'primary'), C('1984-03-13', 'NV', 'R', 19, 'primary'), C('1984-03-13', 'HI', 'R', 16, 'caucus'),
    C('1984-03-13', 'RI', 'R', 15, 'primary'), C('1984-03-14', 'ND', 'R', 19, 'caucus'), C('1984-03-14', 'DE', 'R', 14, 'caucus'),
    C('1984-03-15', 'AK', 'R', 22, 'caucus'), C('1984-03-17', 'MI', 'R', 92, 'primary'), C('1984-03-17', 'KY', 'R', 31, 'primary'),
    C('1984-03-17', 'SC', 'R', 28, 'primary'), C('1984-03-17', 'MS', 'R', 25, 'primary'), C('1984-03-17', 'AR', 'R', 22, 'caucus'),
    C('1984-03-18', 'PR', 'R', 16, 'primary'), C('1984-03-20', 'IL', 'R', 103, 'primary'), C('1984-03-20', 'MN', 'R', 39, 'caucus'),
    C('1984-03-24', 'VA', 'R', 58, 'caucus'), C('1984-03-24', 'KS', 'R', 40, 'primary'), C('1984-03-25', 'MT', 'R', 23, 'primary'),
    C('1984-03-27', 'CT', 'R', 40, 'primary'), C('1984-04-03', 'NY', 'R', 138, 'primary'), C('1984-04-07', 'WI', 'R', 39, 'primary'),
    C('1984-04-07', 'LA', 'R', 33, 'primary'), C('1984-04-10', 'PA', 'R', 93, 'primary'), C('1984-04-14', 'AZ', 'R', 32, 'caucus'),
    C('1984-04-16', 'UT', 'R', 24, 'caucus'), C('1984-04-17', 'MO', 'R', 42, 'caucus'), C('1984-04-24', 'VT', 'R', 22, 'primary'),
    C('1984-05-01', 'TN', 'R', 36, 'primary'), C('1984-05-01', 'DC', 'R', 16, 'primary'), C('1984-05-05', 'TX', 'R', 90, 'primary'),
    C('1984-05-07', 'CO', 'R', 35, 'caucus'), C('1984-05-08', 'OH', 'R', 87, 'primary'), C('1984-05-08', 'IN', 'R', 63, 'primary'),
    C('1984-05-08', 'NC', 'R', 45, 'primary'), C('1984-05-08', 'MD', 'R', 34, 'primary'), C('1984-05-15', 'OR', 'R', 33, 'primary'),
    C('1984-05-15', 'NE', 'R', 28, 'primary'), C('1984-05-22', 'ID', 'R', 24, 'primary'), C('1984-06-05', 'CA', 'R', 189, 'primary', 'wta'),
    C('1984-06-05', 'NJ', 'R', 75, 'primary'), C('1984-06-05', 'NM', 'R', 25, 'primary'), C('1984-06-05', 'SD', 'R', 25, 'primary'),
    C('1984-06-05', 'WV', 'R', 20, 'primary'),
// 2235
  ],

  debates: [
    { date: '1984-01-15', phase: 'primary', party: 'D', title: 'Dartmouth debate, Hanover', topics: ['economy', 'arms', 'centralam', 'direction'],
      note: 'All eight Democrats on one stage, with Ted Koppel and Phil Donahue. Glenn accused Mondale of "gobbledygook."' },
    { date: '1984-02-11', phase: 'primary', party: 'D', title: 'Des Moines Register debate', topics: ['economy', 'deficit', 'arms', 'direction'],
      note: 'All eight Democrats, nine days before the Iowa caucuses.' },
    { date: '1984-03-11', phase: 'primary', party: 'D', title: 'Atlanta debate', topics: ['direction', 'economy', 'deficit', 'centralam'],
      note: 'A League of Women Voters debate at the Fox Theatre, two days before Super Tuesday, with Hart surging after New Hampshire.',
      traps: [{ who: 'mondale', issue: 'direction', label: 'Borrow the burger ad: "Where\'s the beef?"', points: 12,
        feedback: 'You mock Hart\'s "new ideas" with a fast-food slogan, and the line is on every newscast. It really happened.' }] },
    { date: '1984-03-28', phase: 'primary', party: 'D', title: 'New York debate, Columbia University', topics: ['economy', 'arms', 'centralam', 'deficit'],
      note: 'Mondale, Hart and Jackson, moderated by Dan Rather of CBS News, a week before the New York primary.' },
    { date: '1984-10-07', phase: 'general', title: 'Reagan–Mondale debate, Louisville', topics: ['economy', 'deficit', 'direction', 'centralam'],
      traps: [{ who: 'reagan', issue: 'deficit', label: 'Read through every statistic in your closing statement', points: -8,
        feedback: 'You lose your place and ramble, and the papers ask whether the oldest president is showing his age. It really happened.' }] },
    { date: '1984-10-11', phase: 'vp', title: 'Bush–Ferraro debate, Philadelphia', topics: ['centralam', 'arms', 'economy'] },
    { date: '1984-10-21', phase: 'general', title: 'Reagan–Mondale debate, Kansas City', topics: ['arms', 'centralam', 'economy', 'deficit'],
      traps: [{ who: 'reagan', issue: 'arms', label: 'Joke that you won\'t exploit your opponent\'s "youth and inexperience"', points: 12,
        feedback: 'Even Mondale laughs. The age question is over. It really happened.' }] },
  ],

  // Real events. "real" says what the real candidates did.
  events: [
    { id: 'right-stuff', date: '1983-10-21', target: 'glenn', title: '"The Right Stuff" opens',
      text: 'A Hollywood film about the Mercury astronauts opens nationwide, with you as one of its heroes. Your staff hopes it turns into votes.',
      choices: [
        { label: 'Lean into it: attend premieres and talk about space', effects: { momentum: 2, money: 50 } },
        { label: 'Keep talking about policy', effects: { org: 2 } },
      ],
      real: [{ who: 'glenn', choice: 0, text: 'Glenn\'s campaign hoped the film would help, but it did poorly at the box office and did not lift him.' }] },
    { id: 'beirut', date: '1983-10-24', target: 'reagan', title: 'The Marine barracks in Beirut',
      text: 'A truck bomb kills 241 American servicemen at the Marine barracks in Beirut, Lebanon.',
      choices: [
        { label: 'Take responsibility and plan to pull the Marines out', effects: { momentum: -1 } },
        { label: 'Vow to keep the Marines in Lebanon', effects: { momentum: -2, nationalShift: -1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan took responsibility, and in February 1984 he ordered the Marines out to ships offshore.' }] },
    { id: 'grenada', date: '1983-10-25', target: 'reagan', title: 'Grenada',
      text: 'After a coup on the Caribbean island of Grenada, its neighbors ask for help, and hundreds of American medical students are there.',
      choices: [
        { label: 'Send in the troops', effects: { momentum: 3, nationalShift: 1 } },
        { label: 'Work through diplomacy', effects: { momentum: -1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'U.S. forces invaded on October 25. The operation was popular at home.' }] },
    { id: 'goodman', date: '1984-01-02', target: 'jackson', title: 'A Navy pilot in Syria',
      text: 'Syria is holding Navy flier Robert Goodman, shot down over Lebanon. You fly to Damascus to ask President Assad to free him.',
      choices: [
        { label: 'Bring him home yourself', effects: { momentum: 4, nationalShift: 0.5 } },
        { label: 'Hand the talks back to the State Department', effects: { momentum: 0 } },
      ],
      real: [{ who: 'jackson', choice: 0, text: 'Syria released Goodman to Jackson on January 3, 1984, and Reagan welcomed them both at the White House.' }] },
    { id: 'reagan-announces', date: '1984-01-29', target: 'reagan', title: 'Four more years?',
      text: 'Your aides want a decision on running again.',
      choices: [
        { label: 'Announce in a short prime-time address', effects: { momentum: 2 } },
        { label: 'Wait and keep governing', effects: { org: 2 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan announced in a televised address on January 29, 1984.' }] },
    { id: 'hymietown', date: '1984-02-14', target: 'jackson', title: '"Hymietown"',
      text: 'The Washington Post reports that you used an ethnic slur for Jews and called New York "Hymietown" in a private talk with a reporter.',
      choices: [
        { label: 'Admit it and apologize at a synagogue', effects: { momentum: -3 } },
        { label: 'Deny it', effects: { momentum: -5, nationalShift: -1 } },
      ],
      real: [{ who: 'jackson', choice: 1, text: 'Jackson first denied it, then admitted it and apologized at a New Hampshire synagogue on February 26.' }] },
    { id: 'hart-age', date: '1984-03-20', target: 'hart', title: 'Questions about your past',
      text: 'Reporters find that you changed your name from Hartpence and have given your age as a year younger than it is.',
      choices: [
        { label: 'Explain it plainly and move on', effects: { momentum: -2 } },
        { label: 'Call it a distraction from the issues', effects: { momentum: -3 } },
      ],
      real: [{ who: 'hart', choice: null, text: 'The stories raised questions about Hart\'s candor in the weeks after his New Hampshire win.' }] },
    { id: 'olympics', date: '1984-05-08', target: 'reagan', title: 'The Soviets boycott the Olympics',
      text: 'The Soviet Union says it will skip the Los Angeles Summer Olympics.',
      choices: [
        { label: 'Stay above it and celebrate the Games', effects: { momentum: 1, nationalShift: 0.5 } },
        { label: 'Condemn the Soviets', effects: { momentum: 1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'The Games went on without the Soviets, and the American medal haul added to the summer\'s patriotic mood.' }] },
    { id: 'morning', date: '1984-05-14', target: 'reagan', title: '"Morning in America"',
      text: 'Your ad team wants gentle, upbeat commercials about a country that is "prouder, stronger, better," with no mention of Mondale.',
      choices: [
        { label: 'Run the upbeat ads', effects: { nationalShift: 1 } },
        { label: 'Hit Mondale on taxes instead', effects: { momentum: 1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'The Tuesday Team\'s "Morning in America" ads became some of the best-known political ads ever made.' }] },
    { id: 'lance', date: '1984-07-14', target: 'mondale', title: 'Bert Lance',
      text: 'You named Bert Lance, Carter\'s old budget director who was once charged with bank fraud, to run the party. The convention is in an uproar.',
      choices: [
        { label: 'Keep him', effects: { momentum: -3 } },
        { label: 'Drop him now', effects: { momentum: -1, org: -1 } },
      ],
      real: [{ who: 'mondale', choice: 0, text: 'Mondale kept Lance as general chairman until Lance resigned on August 3.' }] },
    { id: 'raise-taxes', date: '1984-07-19', target: 'D', title: '"I will raise taxes"',
      text: 'In your acceptance speech you can tell the country the truth about the deficit.',
      choices: [
        { label: 'Say it: "Mr. Reagan will raise taxes, and so will I. He won\'t tell you. I just did."', effects: { momentum: 2, nationalShift: -2 } },
        { label: 'Promise to cut the deficit without saying how', effects: { momentum: -1 } },
      ],
      real: [{ who: 'mondale', choice: 0, text: 'Mondale made the promise on July 19, 1984. Republicans ran on it for the rest of the campaign.' }] },
    { id: 'bombing-joke', date: '1984-08-11', target: 'reagan', title: 'An open microphone',
      text: 'During a radio sound check you joke: "We begin bombing in five minutes." The tape leaks.',
      choices: [
        { label: 'Shrug it off as a joke', effects: { momentum: -1 } },
        { label: 'Apologize to the Soviets', effects: { momentum: -2 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'The White House called it a joke. It drew criticism abroad but did little harm at home.' }] },
    { id: 'ferraro-finances', date: '1984-08-21', target: 'D', requiresVp: 'ferraro', title: 'Ferraro\'s finances',
      text: 'Questions about your running mate\'s taxes and her husband\'s business dominate the news. She plans a press conference.',
      choices: [
        { label: 'Let her answer every question in public', effects: { momentum: -1 } },
        { label: 'Keep her off camera until it blows over', effects: { momentum: -3 } },
      ],
      real: [{ who: 'mondale', choice: 0, text: 'Ferraro answered questions for nearly two hours on August 21, but the story cut into her early boost.' }] },
    { id: 'age-question', date: '1984-10-09', target: 'reagan', title: 'Is the President too old?',
      text: 'After the Louisville debate, a Wall Street Journal headline asks whether the oldest president is showing his age.',
      choices: [
        { label: 'Prepare a light answer for the next debate', effects: { momentum: 1 } },
        { label: 'Ignore it', effects: { momentum: -2, nationalShift: -1 } },
      ],
      real: [{ who: 'reagan', choice: 0, text: 'Reagan saved a joke for the Kansas City debate, and the issue faded.' }] },
  ],
};
