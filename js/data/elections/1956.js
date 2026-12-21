// 1956 presidential election.
// Sources: Wikipedia "1956 United States presidential election" (state results; 531 electoral votes, 266 to win),
// National Archives "1956 Electoral College Results", "1956 Democratic Party presidential primaries",
// "1956 Republican Party presidential primaries" (primary dates), "1956 Democratic National Convention" (ballots),
// "1956 Republican National Convention", "1956 Democratic Party vice presidential candidate selection".
// Electoral votes follow the 1950 census: 48 states. Alaska and Hawaii were not yet states, and DC could not vote.
// Nominations: 17 state primaries (real dates); the other states chose delegates at state conventions (dates spread
// from March to June, game), and those delegates go uncommitted to the convention. Favorite-son and unpledged slates
// (Democrats: New Jersey, Massachusetts, Ohio; Republicans: Ohio, West Virginia, Montana, South Dakota) also go
// uncommitted. Delegates per state are game estimates in proportion to electoral votes; the totals (Democrats 1,372
// votes, 687 to win; Republicans 1,323, 662 to win) are real.
// Harriman's entry (June 9, when he said he would actively seek the nomination, around Eisenhower's second illness) and
// Lyndon Johnson's favorite-son entry (August 1, game timing) are approximate.
// Unpledged electors (Mississippi, South Carolina, Alabama, Louisiana) and T. Coleman Andrews's States' Rights ticket
// (Virginia, Tennessee, Arkansas, Texas) run as one third party. One Alabama elector voted for Walter B. Jones; the game
// counts Alabama for Stevenson.
// Candidate ratings, ideology, issue weights and appeal, and state leans are game estimates.
// lean: + favors Democrats, - favors Republicans, before home-state effects: the real Stevenson-Eisenhower margin, with
// the third-party vote given back in the South and the nominees' home pull removed, shifted 21 points toward
// Stevenson so the fall is playable.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1956,
  startDate: '1956-01-02',
  electionDay: '1956-11-06',
  conventions: { D: '1956-08-13', R: '1956-08-20' },
  houseControl: 'D',
  incumbentParty: 'R',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 687, R: 662 },
  thresholds: { D: 0, R: 0 },
  // Where uncommitted delegates lean at the convention (game): in 1956 most party leaders' delegations went to
  // Stevenson; the South held out with favorite sons.
  uncommittedIdeology: { D: -22, R: 12 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    uncommitted: 'Party leaders, a favorite son or an unpledged slate control the delegates, who go to the convention uncommitted and choose there.',
  },

  realNominees: { D: { name: 'Adlai Stevenson', vp: 'Estes Kefauver' }, R: { name: 'Dwight D. Eisenhower', vp: 'Richard Nixon' } },
  realWinners: { AL: 'D', AZ: 'R', AR: 'D', CA: 'R', CO: 'R', CT: 'R', DE: 'R', FL: 'R', GA: 'D', ID: 'R', IL: 'R', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'R', ME: 'R', MD: 'R', MA: 'R', MI: 'R', MN: 'R', MS: 'D', MO: 'D', MT: 'R', NE: 'R', NV: 'R', NH: 'R', NJ: 'R', NM: 'R', NY: 'R', NC: 'D', ND: 'R', OH: 'R', OK: 'R', OR: 'R', PA: 'R', RI: 'R', SC: 'D', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'R', VA: 'R', WA: 'R', WV: 'R', WI: 'R', WY: 'R' },
  realElectoral: { D: 73, R: 457 }, // the real electoral vote: one Alabama elector voted for Walter B. Jones
  historicalResult: 'In real life, President Eisenhower beat Adlai Stevenson again, 457 to 73 electoral votes and 57.4% to 42.0%. Stevenson carried only seven states, all in the South and border South. One Alabama elector voted for a local judge, Walter B. Jones. Eisenhower became the first Republican since Reconstruction to carry Louisiana.',
  blurb: 'It is a rematch of 1952, but nobody is sure President Eisenhower will run: he had a heart attack in September 1955. Adlai Stevenson, the 1952 nominee, wants another chance, and Senator Estes Kefauver, in his coonskin cap, wants to beat him in the primaries. New York\'s Governor Averell Harriman waits for the convention.',

  // Issue weights and appeal are game estimates, based on the issues the campaigns fought over.
  issueSource: 'the 1956 campaigns (game estimates)',
  issues: [
    { id: 'peace', name: 'Peace and the H-bomb', weight: 1.3, salience: { NE: 1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'testban', label: 'Stop H-bomb tests and end the draft', lean: -30, appeal: { D: 2, R: -0.5, general: 0.5 }, regions: { NE: 0.5, West: 0.5 } },
      { id: 'strength', label: 'Peace through strength: the man who won the war keeps the peace', lean: 25, appeal: { D: 0, R: 2, general: 2 }, regions: { Midwest: 0.5, South: 0.5 } } ] },
    { id: 'economy', name: 'The economy', weight: 1.2, salience: { NE: 1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'newamerica', label: 'A New America: help the people prosperity left behind', lean: -25, appeal: { D: 2, R: -0.5, general: 1 }, regions: { South: 0.5, Midwest: 0.5 } },
      { id: 'prosperity', label: 'Peace, prosperity and progress: never better off', lean: 20, appeal: { D: -0.5, R: 2, general: 1.5 }, regions: { NE: 0.5, West: 0.5 } } ] },
    { id: 'health', name: 'The president\'s health', weight: 0.9, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'fulltime', label: 'The country needs a full-time president, and Nixon is a heartbeat away', lean: -15, appeal: { D: 1.5, R: -0.5, general: 0.5 }, regions: { NE: 0.5 } },
      { id: 'fit', label: 'The president is fit, and his team keeps the work going', lean: 15, appeal: { D: 0, R: 1.5, general: 1 }, regions: { Midwest: 0.5 } } ] },
    { id: 'civilrights', name: 'Civil rights', weight: 0.7, salience: { NE: 1, South: 1.5, Midwest: 1, West: 0.9 }, options: [
      { id: 'enforce', label: 'Carry out Brown v. Board of Education and protect the vote', lean: -30, appeal: { D: 0.5, R: 1, general: 0.5 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'moderation', label: 'Moderation: let the South change in its own time', lean: 30, appeal: { D: 1, R: 0, general: 0 }, regions: { South: 1.5 } } ] },
    { id: 'farm', name: 'Farms', weight: 0.7, salience: { NE: 0.6, South: 1, Midwest: 1.5, West: 1.1 }, options: [
      { id: 'parity', label: 'Bring back 90% price supports for farmers', lean: -20, appeal: { D: 1.5, R: 0, general: 0.5 }, regions: { Midwest: 1 } },
      { id: 'soilbank', label: 'Flexible supports and the soil bank', lean: 25, appeal: { D: -0.5, R: 1.5, general: 0 }, regions: { West: 0.5 } } ] },
  ],

  debateQuestions: {
    peace: 'Should the United States stop testing the hydrogen bomb?',
    economy: 'Is everyone sharing in the prosperity of the 1950s?',
    health: 'Should the president\'s health be an issue in this campaign?',
    civilrights: 'What should be done about the Supreme Court\'s school ruling?',
    farm: 'Why are farm incomes falling, and what would you do?',
  },

  candidates: [
    { id: 'stevenson56', stances: { peace: 'testban', economy: 'newamerica', health: 'fulltime', civilrights: 'moderation', farm: 'parity' }, name: 'Adlai Stevenson', party: 'D', home: 'IL', title: 'Former Governor of Illinois and 1952 nominee', ideology: -25,
      ratings: { money: 70, charisma: 60, organization: 70, debate: 75 }, historicalExit: null },
    { id: 'kefauver56', stances: { peace: 'testban', economy: 'newamerica', health: 'fulltime', civilrights: 'enforce', farm: 'parity' }, name: 'Estes Kefauver', party: 'D', home: 'TN', title: 'U.S. Senator, Tennessee', ideology: -30,
      ratings: { money: 35, charisma: 70, organization: 50, debate: 60 }, historicalExit: '1956-07-31' },
    { id: 'harriman56', stances: { peace: 'strength', economy: 'newamerica', health: 'fulltime', civilrights: 'enforce', farm: 'parity' }, name: 'Averell Harriman', party: 'D', home: 'NY', title: 'Governor of New York', ideology: -40, entryDate: '1956-06-09',
      ratings: { money: 75, charisma: 40, organization: 55, debate: 45 }, historicalExit: null },
    { id: 'johnson56', stances: { peace: 'strength', economy: 'newamerica', health: 'fit', civilrights: 'moderation', farm: 'parity' }, name: 'Lyndon B. Johnson', party: 'D', home: 'TX', title: 'Senate Majority Leader, Texas (favorite son)', ideology: -5, entryDate: '1956-08-01',
      ratings: { money: 55, charisma: 45, organization: 60, debate: 45 }, historicalExit: null },
    { id: 'eisenhower56', stances: { peace: 'strength', economy: 'prosperity', health: 'fit', civilrights: 'enforce', farm: 'soilbank' }, name: 'Dwight D. Eisenhower', party: 'R', home: 'PA', title: 'President of the United States', ideology: 10, incumbent: true,
      ratings: { money: 95, charisma: 90, organization: 90, debate: 55 }, historicalExit: null },
    { id: 'knowland56', stances: { peace: 'strength', economy: 'prosperity', health: 'fit', civilrights: 'enforce', farm: 'soilbank' }, name: 'William Knowland', party: 'R', home: 'CA', title: 'Senate Republican Leader, California (what-if: ready to run only if Eisenhower retired)', ideology: 45,
      ratings: { money: 50, charisma: 40, organization: 40, debate: 50 }, historicalExit: '1956-03-01' },
  ],

  staff: [
    { id: 'jfinnegan', skill: 3, name: 'James Finnegan', role: 'manager', with: 'stevenson56' },
    { id: 'aschlesinger', skill: 4, name: 'Arthur Schlesinger Jr.', role: 'press', with: 'stevenson56' },
    { id: 'lhall', skill: 4, name: 'Leonard Hall', role: 'manager', with: 'eisenhower56' },
    { id: 'jhagerty', skill: 5, name: 'James Hagerty', role: 'press', with: 'eisenhower56' },
    { id: 'bbdo', skill: 4, name: 'BBDO (ad agency)', role: 'admaker', with: 'eisenhower56' },
    { id: 'g-manager1', skill: 3, name: 'A veteran party pro (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former newspaperman (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A survey researcher (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field director (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A small-donor fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'truman56', name: 'Harry Truman', title: 'Former President', party: 'D', home: 'MO', weight: 5, ideology: -15, real: 'Backed Harriman at the convention, then campaigned for Stevenson' },
    { id: 'eroosevelt56', name: 'Eleanor Roosevelt', title: 'Former First Lady', party: 'D', home: 'NY', weight: 4, ideology: -45, real: 'Backed Stevenson at the convention' },
    { id: 'reuther', name: 'Walter Reuther', title: 'President of the United Auto Workers', party: 'D', home: 'MI', weight: 3, ideology: -40, real: 'Backed Stevenson' },
    { id: 'dewey56', name: 'Thomas E. Dewey', title: 'Former Governor of New York', party: 'R', home: 'NY', weight: 3, ideology: 0, real: 'Backed Eisenhower' },
    { id: 'acpowell', name: 'Adam Clayton Powell Jr.', title: 'U.S. Representative, New York (a Democrat)', party: 'R', home: 'NY', weight: 3, ideology: -30, real: 'Crossed party lines to back Eisenhower' },
    { id: 'hoover56', name: 'Herbert Hoover', title: 'Former President', party: 'R', home: 'CA', weight: 3, ideology: 40, real: 'Backed Eisenhower' },
  ],

  thirdParty: [
    { id: 'statesrights56', name: 'States\' Rights and unpledged electors', title: 'Southern segregationists against both parties', home: 'SC', ideology: 65, carries: true,
      share: 0.004, byState: { SC: 29.45, MS: 17.31, LA: 7.21, VA: 6.16, AL: 4.09, TN: 2.11, AR: 1.72, TX: 0.75 }, draws: { D: 0.6, R: 0.4 },
      real: 'Carried no state; 29% in South Carolina and 17% in Mississippi',
      guide: 'Segregationists angry at the Supreme Court\'s school ruling ran slates of unpledged electors in the Deep South, and T. Coleman Andrews ran on a States\' Rights ticket in Virginia, Tennessee, Arkansas and Texas.',
      guideHurts: 'They pull mostly from the Democrat in the Deep South, and some from Eisenhower in Virginia.' },
  ],

  independent: {
    ballotDeadline: '1956-09-15',
    candidates: [
      { id: 'lanigan', name: 'Ted Lanigan', title: 'Host of the hottest TV quiz show (game character)', home: 'NY', ideology: 0, baseShare: 18,
        stances: { peace: 'strength', economy: 'newamerica', health: 'fulltime', civilrights: 'enforce', farm: 'parity' },
        blurb: 'Every Tuesday night, 50 million Americans watch him hand out cash prizes from a glass isolation booth. Now the friendliest face on television wants to be president.',
        strengths: 'Strengths: everyone with a TV set knows him, and he is a natural on camera. Weaknesses: no party, no organization, and Eisenhower is very popular.',
        realNote: 'He is invented for the game. Big-money quiz shows really were the craze of 1956.',
        ratings: { money: 45, charisma: 85, organization: 10, debate: 55 } },
    ],
    vpShortlist: [
      { id: 'ind-gov56', debate: 55, name: 'A former governor who left his party (game)', home: 'OR', ideology: 0 },
      { id: 'ind-anchor56', debate: 60, name: 'A retired radio newsman (game)', home: 'NY', ideology: -5 },
      { id: 'ind-general56', debate: 45, name: 'A retired Army general (game)', home: 'TX', ideology: 15 },
    ],
  },

  guide: {
    delegateRules: 'Only 17 states held primaries in 1956. Party leaders picked most delegates at state conventions: they go to the convention uncommitted and choose there. Favorite sons ran in Ohio and Massachusetts, and New Jersey sent an uncommitted slate. Democrats need 687; Republicans 662.',
    lateEntrants: 'Averell Harriman starts actively running on June 9, after the primaries, and Lyndon Johnson enters as Texas\'s favorite son on August 1.',
    matching: 'There was no federal matching money in 1956.',
    spendingReal: 'no limit',
    debatesIntro: 'one: Stevenson against Kefauver in Miami on May 21, the first televised presidential debate. There were no fall debates in 1956.',
    eventsSpan: '1956',
    whoseEvents: 'Play as Eisenhower and you decide whether to run again, face surgery, a move to drop Nixon, and Suez and Hungary in the last week; play as Stevenson and you face Minnesota, an open vote for your running mate and the H-bomb.',
    historyExample: 'Stevenson let the convention pick his running mate. Young John F. Kennedy came within about 15 votes before Kefauver won.',
    realMoment: 'Stevenson\'s acceptance week includes a real choice about who picks his running mate.',
    realMomentHurts: 'History says the open vote made Kennedy a national figure.',
    historyRepeat: 'Kefauver can sweep the primaries, Harriman can win the convention with Truman\'s help, and Stevenson can hold the South.',
    whoFirst: 'Dwight D. Eisenhower and Adlai Stevenson are the real nominees, in a rematch of 1952. Ted Lanigan (Independent) is invented for the game.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23 },

  rules: {
    moneyScale: 1,
    primary: { matching: false },
    general: { privateFundraising: true },
    summary: [
      'There was no public money and no limit on how much anyone could give or spend.',
      'Candidates raised money from donors, unions and party committees, with no federal limits.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'kefauverVp', debate: 60, name: 'Estes Kefauver', home: 'TN', ideology: -30 },
      { id: 'jfkVp56', debate: 65, name: 'John F. Kennedy', home: 'MA', ideology: -20 },
      { id: 'goreVp56', debate: 55, name: 'Albert Gore Sr.', home: 'TN', ideology: -20 },
      { id: 'wagnerVp', debate: 50, name: 'Robert F. Wagner Jr.', home: 'NY', ideology: -30 },
      { id: 'humphreyVp56', debate: 65, name: 'Hubert Humphrey', home: 'MN', ideology: -45 },
    ],
    R: [
      { id: 'nixon56', debate: 65, name: 'Richard Nixon', home: 'CA', ideology: 20, keepWith: 'eisenhower56' },
      { id: 'herter', debate: 50, name: 'Christian Herter', home: 'MA', ideology: -5 },
      { id: 'knowlandVp', debate: 50, name: 'William Knowland', home: 'CA', ideology: 45 },
    ],
  },

  states: [
    S('AL', 'Alabama', 11, 39, 'South'), S('AZ', 'Arizona', 4, -1, 'West'), S('AR', 'Arkansas', 8, 28, 'South'),
    S('CA', 'California', 32, 10, 'West'), S('CO', 'Colorado', 6, 1, 'West'), S('CT', 'Connecticut', 8, -4, 'NE'),
    S('DE', 'Delaware', 3, 13, 'NE'), S('FL', 'Florida', 10, 6, 'South'), S('GA', 'Georgia', 12, 55, 'South'),
    S('ID', 'Idaho', 4, -1, 'West'), S('IL', 'Illinois', 27, -6, 'Midwest'), S('IN', 'Indiana', 13, -1, 'Midwest'),
    S('IA', 'Iowa', 10, 1, 'Midwest'), S('KS', 'Kansas', 8, -12, 'Midwest'), S('KY', 'Kentucky', 10, 12, 'South'),
    S('LA', 'Louisiana', 10, 9, 'South'), S('ME', 'Maine', 5, -19, 'NE'), S('MD', 'Maryland', 9, 3, 'NE'),
    S('MA', 'Massachusetts', 16, 4, 'NE'), S('MI', 'Michigan', 20, 8, 'Midwest'), S('MN', 'Minnesota', 11, 11, 'Midwest'),
    S('MS', 'Mississippi', 8, 58, 'South'), S('MO', 'Missouri', 13, 19, 'Midwest'), S('MT', 'Montana', 4, 7, 'West'),
    S('NE', 'Nebraska', 6, -12, 'Midwest'), S('NV', 'Nevada', 3, 5, 'West'), S('NH', 'New Hampshire', 4, -9, 'NE'),
    S('NJ', 'New Jersey', 16, -7, 'NE'), S('NM', 'New Mexico', 4, 5, 'West'), S('NY', 'New York', 45, 1, 'NE'),
    S('NC', 'North Carolina', 14, 22, 'South'), S('ND', 'North Dakota', 4, -5, 'Midwest'), S('OH', 'Ohio', 25, -3, 'Midwest'),
    S('OK', 'Oklahoma', 8, 11, 'South'), S('OR', 'Oregon', 6, 11, 'West'), S('PA', 'Pennsylvania', 32, 16, 'NE'),
    S('RI', 'Rhode Island', 4, 6, 'NE'), S('SC', 'South Carolina', 8, 47, 'South'), S('SD', 'South Dakota', 4, 2, 'Midwest'),
    S('TN', 'Tennessee', 11, 21, 'South'), S('TX', 'Texas', 24, 10, 'South'), S('UT', 'Utah', 4, -8, 'West'),
    S('VT', 'Vermont', 3, -21, 'NE'), S('VA', 'Virginia', 12, 5, 'South'), S('WA', 'Washington', 9, 13, 'West'),
    S('WV', 'West Virginia', 8, 13, 'South'), S('WI', 'Wisconsin', 12, -5, 'Midwest'), S('WY', 'Wyoming', 3, 1, 'West')
  ],

  calendar: [
    C('1956-03-05', 'GA', 'D', 31, 'caucus', 'uncommitted'), C('1956-03-06', 'AR', 'D', 21, 'caucus', 'uncommitted'), C('1956-03-11', 'CO', 'D', 16, 'caucus', 'uncommitted'),
    C('1956-03-13', 'NH', 'D', 10, 'primary'), C('1956-03-16', 'DE', 'D', 8, 'caucus', 'uncommitted'), C('1956-03-17', 'AL', 'D', 28, 'caucus', 'uncommitted'),
    C('1956-03-20', 'MN', 'D', 28, 'primary'), C('1956-03-22', 'AZ', 'D', 10, 'caucus', 'uncommitted'), C('1956-03-27', 'CT', 'D', 21, 'caucus', 'uncommitted'),
    C('1956-04-03', 'MO', 'D', 34, 'caucus', 'uncommitted'), C('1956-04-03', 'WI', 'D', 31, 'primary'), C('1956-04-04', 'KY', 'D', 26, 'caucus', 'uncommitted'),
    C('1956-04-09', 'ME', 'D', 13, 'caucus', 'uncommitted'), C('1956-04-10', 'IL', 'D', 70, 'primary'), C('1956-04-10', 'IA', 'D', 26, 'caucus', 'uncommitted'),
    C('1956-04-15', 'KS', 'D', 21, 'caucus', 'uncommitted'), C('1956-04-17', 'NJ', 'D', 41, 'primary', 'uncommitted'), C('1956-04-20', 'LA', 'D', 26, 'caucus', 'uncommitted'),
    C('1956-04-24', 'MA', 'D', 41, 'primary', 'uncommitted'), C('1956-04-24', 'PA', 'D', 83, 'primary'), C('1956-04-25', 'MI', 'D', 52, 'caucus', 'uncommitted'),
    C('1956-04-26', 'ID', 'D', 10, 'caucus', 'uncommitted'), C('1956-05-02', 'NM', 'D', 10, 'caucus', 'uncommitted'), C('1956-05-07', 'MD', 'D', 23, 'primary'),
    C('1956-05-07', 'NY', 'D', 115, 'caucus', 'uncommitted'), C('1956-05-08', 'IN', 'D', 34, 'primary'), C('1956-05-08', 'OH', 'D', 65, 'primary', 'uncommitted'),
    C('1956-05-08', 'WV', 'D', 21, 'primary'), C('1956-05-12', 'RI', 'D', 10, 'caucus', 'uncommitted'), C('1956-05-13', 'ND', 'D', 10, 'caucus', 'uncommitted'),
    C('1956-05-15', 'NE', 'D', 16, 'primary'), C('1956-05-18', 'NV', 'D', 8, 'caucus', 'uncommitted'), C('1956-05-18', 'OR', 'D', 16, 'primary'),
    C('1956-05-19', 'MS', 'D', 21, 'caucus', 'uncommitted'), C('1956-05-23', 'OK', 'D', 21, 'caucus', 'uncommitted'), C('1956-05-24', 'NC', 'D', 36, 'caucus', 'uncommitted'),
    C('1956-05-29', 'FL', 'D', 26, 'primary'), C('1956-06-01', 'SC', 'D', 21, 'caucus', 'uncommitted'), C('1956-06-05', 'CA', 'D', 82, 'primary'),
    C('1956-06-05', 'MT', 'D', 10, 'primary'), C('1956-06-05', 'SD', 'D', 10, 'primary'), C('1956-06-05', 'WY', 'D', 8, 'caucus', 'uncommitted'),
    C('1956-06-06', 'TX', 'D', 62, 'caucus', 'uncommitted'), C('1956-06-11', 'VA', 'D', 31, 'caucus', 'uncommitted'), C('1956-06-16', 'WA', 'D', 23, 'caucus', 'uncommitted'),
    C('1956-06-17', 'TN', 'D', 28, 'caucus', 'uncommitted'), C('1956-06-22', 'UT', 'D', 10, 'caucus', 'uncommitted'), C('1956-06-27', 'VT', 'D', 8, 'caucus', 'uncommitted'),
    C('1956-03-05', 'GA', 'R', 30, 'caucus', 'uncommitted'), C('1956-03-06', 'AR', 'R', 20, 'caucus', 'uncommitted'), C('1956-03-11', 'CO', 'R', 15, 'caucus', 'uncommitted'),
    C('1956-03-13', 'NH', 'R', 10, 'primary'), C('1956-03-16', 'DE', 'R', 7, 'caucus', 'uncommitted'), C('1956-03-17', 'AL', 'R', 27, 'caucus', 'uncommitted'),
    C('1956-03-20', 'MN', 'R', 27, 'primary'), C('1956-03-22', 'AZ', 'R', 10, 'caucus', 'uncommitted'), C('1956-03-27', 'CT', 'R', 20, 'caucus', 'uncommitted'),
    C('1956-04-03', 'MO', 'R', 32, 'caucus', 'uncommitted'), C('1956-04-03', 'WI', 'R', 30, 'primary'), C('1956-04-04', 'KY', 'R', 25, 'caucus', 'uncommitted'),
    C('1956-04-09', 'ME', 'R', 12, 'caucus', 'uncommitted'), C('1956-04-10', 'IL', 'R', 67, 'primary'), C('1956-04-10', 'IA', 'R', 25, 'caucus', 'uncommitted'),
    C('1956-04-15', 'KS', 'R', 20, 'caucus', 'uncommitted'), C('1956-04-17', 'NJ', 'R', 40, 'primary'), C('1956-04-20', 'LA', 'R', 25, 'caucus', 'uncommitted'),
    C('1956-04-24', 'MA', 'R', 40, 'primary'), C('1956-04-24', 'PA', 'R', 81, 'primary'), C('1956-04-25', 'MI', 'R', 50, 'caucus', 'uncommitted'),
    C('1956-04-26', 'ID', 'R', 10, 'caucus', 'uncommitted'), C('1956-05-02', 'NM', 'R', 10, 'caucus', 'uncommitted'), C('1956-05-07', 'MD', 'R', 22, 'primary'),
    C('1956-05-07', 'NY', 'R', 113, 'caucus', 'uncommitted'), C('1956-05-08', 'IN', 'R', 32, 'primary'), C('1956-05-08', 'OH', 'R', 62, 'primary', 'uncommitted'),
    C('1956-05-08', 'WV', 'R', 20, 'primary', 'uncommitted'), C('1956-05-12', 'RI', 'R', 10, 'caucus', 'uncommitted'), C('1956-05-13', 'ND', 'R', 10, 'caucus', 'uncommitted'),
    C('1956-05-15', 'NE', 'R', 15, 'primary'), C('1956-05-18', 'NV', 'R', 7, 'caucus', 'uncommitted'), C('1956-05-18', 'OR', 'R', 15, 'primary'),
    C('1956-05-19', 'MS', 'R', 20, 'caucus', 'uncommitted'), C('1956-05-23', 'OK', 'R', 20, 'caucus', 'uncommitted'), C('1956-05-24', 'NC', 'R', 35, 'caucus', 'uncommitted'),
    C('1956-05-29', 'FL', 'R', 25, 'primary'), C('1956-06-01', 'SC', 'R', 20, 'caucus', 'uncommitted'), C('1956-06-05', 'CA', 'R', 81, 'primary'),
    C('1956-06-05', 'MT', 'R', 10, 'primary', 'uncommitted'), C('1956-06-05', 'SD', 'R', 10, 'primary', 'uncommitted'), C('1956-06-05', 'WY', 'R', 7, 'caucus', 'uncommitted'),
    C('1956-06-06', 'TX', 'R', 60, 'caucus', 'uncommitted'), C('1956-06-11', 'VA', 'R', 30, 'caucus', 'uncommitted'), C('1956-06-16', 'WA', 'R', 22, 'caucus', 'uncommitted'),
    C('1956-06-17', 'TN', 'R', 27, 'caucus', 'uncommitted'), C('1956-06-22', 'UT', 'R', 10, 'caucus', 'uncommitted'), C('1956-06-27', 'VT', 'R', 7, 'caucus', 'uncommitted')
  ],

  debates: [
    { date: '1956-05-21', phase: 'primary', party: 'D', title: 'Stevenson–Kefauver debate, Miami', topics: ['peace', 'economy', 'civilrights', 'farm'], participants: ['stevenson56', 'kefauver56'],
      note: 'The first televised presidential debate: one hour on ABC, eight days before the Florida primary. The two agreed on most things.' },
  ],

  events: [
    { id: 'run-again', date: '1956-02-29', target: 'eisenhower56', title: 'Will you run?',
      text: 'Five months after your heart attack, your doctors say you can serve another term. The country is waiting to hear whether you will.',
      choices: [
        { label: 'Go on TV and say yes', effects: { momentum: 3 } },
        { label: 'Keep them guessing a little longer', effects: { momentum: -2, org: -1 } },
      ],
      real: [{ who: 'eisenhower56', choice: 0, text: 'Eisenhower announced on February 29, 1956, that he would run again, and explained his decision to the country on TV and radio that night.' }] },
    { id: 'minnesota', date: '1956-03-21', target: 'stevenson56', title: 'Minnesota',
      text: 'Kefauver has beaten you in New Hampshire and now in Minnesota, where the party leaders were all for you. He shakes every hand in sight; you hate it.',
      choices: [
        { label: 'Change your style: shake hands at factory gates and shopping centers', effects: { momentum: 2, money: -300 } },
        { label: 'Stay above it and make thoughtful speeches', effects: { momentum: -2 } },
      ],
      real: [{ who: 'stevenson56', choice: 0, text: 'After losing Minnesota on March 20, Stevenson campaigned hand to hand like Kefauver, and went on to win Oregon, Florida and California.' }] },
    { id: 'ileitis', date: '1956-06-09', target: 'eisenhower56', title: 'Surgery',
      text: 'You are rushed to Walter Reed with a blocked intestine. Doctors want to operate tonight, and people are asking again whether you should run.',
      choices: [
        { label: 'Have the operation and stay in the race', effects: { momentum: -2, org: -1 } },
        { label: 'Have the operation and let the party consider someone else', effects: { momentum: -6, org: -3 } },
      ],
      real: [{ who: 'eisenhower56', choice: 0, text: 'Eisenhower had surgery for ileitis on June 9, 1956, recovered over the summer and stayed in the race.' }] },
    { id: 'dump-nixon', date: '1956-07-23', target: 'eisenhower56', title: 'Drop Nixon?',
      text: 'Harold Stassen, your disarmament adviser, says Nixon will cost the ticket votes and wants Christian Herter for vice president instead.',
      choices: [
        { label: 'Stand by Nixon', effects: { momentum: 1 } },
        { label: 'Leave it to the convention', effects: { momentum: -1, org: -1 } },
      ],
      real: [{ who: 'eisenhower56', choice: 0, text: 'Stassen\'s effort went nowhere. Herter agreed to nominate Nixon, and the convention renominated him with all but one vote.' }] },
    { id: 'kefauver-out', date: '1956-07-30', target: 'kefauver56', title: 'Out of money',
      text: 'You lost Florida and California, your money is gone, and Stevenson is far ahead in delegates.',
      choices: [
        { label: 'Withdraw and back Stevenson, for party unity', effects: { momentum: -3 } },
        { label: 'Stay in and fight on to Chicago', effects: { momentum: -1, money: -500 } },
      ],
      real: [{ who: 'kefauver56', choice: 0, text: 'Kefauver withdrew on July 31, 1956, and endorsed Stevenson. Two weeks later the convention made him the vice-presidential nominee.' }] },
    { id: 'truman-harriman', date: '1956-08-11', target: 'stevenson56', title: 'Truman says no',
      text: 'On the eve of the convention, former President Truman announces he is for Averell Harriman. He says you cannot win.',
      choices: [
        { label: 'Answer him with the delegates you have', effects: { momentum: 1 } },
        { label: 'Fly to see Truman and ask him to reconsider', effects: { momentum: -1, org: 1 } },
      ],
      real: [{ who: 'stevenson56', choice: 0, text: 'Truman backed Harriman, but Stevenson won on the first ballot with 905½ votes to Harriman\'s 210. Truman then campaigned for him.' }] },
    { id: 'open-vp', date: '1956-08-16', target: 'stevenson56', title: 'Your running mate',
      text: 'You have the nomination. Tradition says you now pick your running mate.',
      choices: [
        { label: 'Throw it open: let the delegates choose', effects: { momentum: 2 } },
        { label: 'Pick him yourself', effects: { org: 1 } },
      ],
      real: [{ who: 'stevenson56', choice: 0, text: 'Stevenson let the convention choose. John F. Kennedy led on the second ballot before Kefauver won.' }] },
    { id: 'h-bomb', date: '1956-10-15', target: 'stevenson56', title: 'The H-bomb',
      text: 'You want the United States to stop testing hydrogen bombs if the Soviets do the same. Republicans call it dangerous. Your advisers want you to drop it.',
      choices: [
        { label: 'Make it the center of a national TV speech', effects: { momentum: -1 } },
        { label: 'Drop it and talk about the economy', effects: { momentum: 1 } },
      ],
      real: [{ who: 'stevenson56', choice: 0, text: 'Stevenson kept pressing for a test ban. When the Soviet premier praised the idea in October, it hurt him. A treaty ending tests in the air came seven years later, in 1963.' }] },
    { id: 'suez', date: '1956-10-30', target: 'eisenhower56', title: 'Suez and Hungary',
      text: 'Soviet tanks are crushing a revolt in Hungary, and Israel, Britain and France have invaded Egypt. The election is a week away.',
      choices: [
        { label: 'Condemn the invasion of Egypt, even by our allies, and press them to withdraw', effects: { momentum: 3 } },
        { label: 'Stand with Britain and France', effects: { momentum: -2 } },
      ],
      real: [{ who: 'eisenhower56', choice: 0, text: 'Eisenhower forced the British, French and Israelis to withdraw from Egypt. In a crisis, voters rallied to the general, and he won by an even larger margin than in 1952.' }] },

    // Ted Lanigan's run (only when you play him).
    { id: 'lanigan-booth', date: '1956-04-03', target: 'lanigan', title: 'The isolation booth', game: true,
      text: 'Your network wants you to announce your run live on the show, from inside the glass booth.',
      choices: [
        { label: 'Announce it on the air', effects: { momentum: 3 } },
        { label: 'Hold a serious press conference instead', effects: { org: 2 } },
      ] },
    { id: 'lanigan-rigged', date: '1956-09-20', target: 'lanigan', title: 'A tip about the show', game: true,
      text: 'A former contestant says some quiz shows give their champions the answers in advance. Reporters want to know about yours.',
      choices: [
        { label: 'Open the show\'s books to reporters', effects: { momentum: -1, org: 1 } },
        { label: 'Call it a smear and move on', effects: { momentum: 1 } },
      ] },
  ],
};
