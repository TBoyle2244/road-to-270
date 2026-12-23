// 1952 presidential election.
// Sources: Wikipedia "1952 United States presidential election" (state results; 531 electoral votes, 266 to win),
// "1952 Republican Party presidential primaries" (dates and winners; 1,206 delegates, 604 to win), "1952 Democratic
// Party presidential primaries" (Truman's withdrawal, Kefauver's primaries), "Checkers speech", "Douglas MacArthur".
// Electoral votes follow the 1950 census: 48 states, no DC.
// Nominations: the real primaries are listed with real dates (the Democrats' Florida and Maryland dates are close but
// approximate); other states chose delegates at state conventions (dates spread from March to June, game), and those
// delegates go uncommitted. Delegates per state are game estimates in proportion to electoral votes; the totals are
// real (Republicans 1,206; Democrats 1,230, 616 to win).
// Candidate ratings, ideology, issue weights and appeal, and state leans are game estimates.
// lean: + favors Democrats, - favors Republicans, before home-state effects: the real Stevenson-Eisenhower margin with
// the nominees' home pull removed, shifted 17 points toward Stevenson.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1952,
  startDate: '1952-01-07',
  electionDay: '1952-11-04',
  conventions: { D: '1952-07-21', R: '1952-07-07' },
  houseControl: 'D',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 616, R: 604 },
  thresholds: { D: 0, R: 0 },
  // Where uncommitted delegates lean at the convention (game): Republican delegations broke for Eisenhower after the
  // Fair Play fight; Democratic leaders wanted Stevenson, not Kefauver.
  uncommittedIdeology: { D: -20, R: 15 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Party leaders or a favorite son control the delegates, who go to the convention uncommitted and choose there.',
  },

  realNominees: { D: { name: 'Adlai Stevenson', vp: 'John Sparkman' }, R: { name: 'Dwight D. Eisenhower', vp: 'Richard Nixon' } },
  realWinners: { AL: 'D', AZ: 'R', AR: 'D', CA: 'R', CO: 'R', CT: 'R', DE: 'R', FL: 'R', GA: 'D', ID: 'R', IL: 'R', IN: 'R', IA: 'R', KS: 'R', KY: 'D', LA: 'D', ME: 'R', MD: 'R', MA: 'R', MI: 'R', MN: 'R', MS: 'D', MO: 'R', MT: 'R', NE: 'R', NV: 'R', NH: 'R', NJ: 'R', NM: 'R', NY: 'R', NC: 'D', ND: 'R', OH: 'R', OK: 'R', OR: 'R', PA: 'R', RI: 'R', SC: 'D', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'R', VA: 'R', WA: 'R', WV: 'D', WI: 'R', WY: 'R' },
  historicalResult: 'In real life, General Eisenhower beat Governor Adlai Stevenson 442 to 89 electoral votes and 55.2% to 44.3%, ending 20 years of Democratic presidents. He even won four Southern states.',
  blurb: 'The Korean War is stalemated, prices are up, and scandals are dogging President Truman. General Dwight Eisenhower, the hero of D-Day, is commanding NATO in Paris while his supporters enter him in the primaries against Senator Robert Taft, "Mr. Republican." Senator Estes Kefauver, the crime-hunter, is challenging Truman for the Democrats.',

  // Issue weights and appeal are game estimates, based on the campaign's "Korea, communism and corruption."
  issueSource: 'the 1952 campaigns (game estimates)',
  issues: [
    { id: 'korea', name: 'The Korean War', weight: 1.4, salience: { NE: 1, South: 1, Midwest: 1.1, West: 1.1 }, options: [
      { id: 'hold', label: 'Hold the line in Korea and keep talking', lean: -25, appeal: { D: 1.5, R: -1, general: 0 }, regions: { NE: 0.5 } },
      { id: 'endit', label: 'End the war: a general who will go to Korea himself', lean: 30, appeal: { D: 0, R: 2, general: 2 }, regions: { Midwest: 0.5, West: 0.5 } } ] },
    { id: 'communism', name: 'Communism at home', weight: 1, salience: { NE: 1, South: 1, Midwest: 1.2, West: 1 }, options: [
      { id: 'liberties', label: 'Fight communism without trampling civil liberties', lean: -30, appeal: { D: 1.5, R: -0.5, general: 0 }, regions: { NE: 1 } },
      { id: 'cleanout', label: 'Clean the communists out of the government', lean: 40, appeal: { D: -0.5, R: 2, general: 1 }, regions: { Midwest: 1 } } ] },
    { id: 'corruption', name: 'Corruption in Washington', weight: 1, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'reform', label: 'Clean up the government and move on', lean: -10, appeal: { D: 1.5, R: 0.5, general: 0.5 }, regions: {} },
      { id: 'mess', label: 'Clean up "the mess in Washington" with a new party in charge', lean: 30, appeal: { D: -1, R: 2, general: 1.5 }, regions: { Midwest: 0.5 } } ] },
    { id: 'newdeal', name: 'The New Deal', weight: 0.9, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'protect', label: 'Protect the New Deal and the Fair Deal', lean: -35, appeal: { D: 2.5, R: -1, general: 1 }, regions: { NE: 0.5, South: 0.5 } },
      { id: 'cut', label: 'Cut taxes and roll back big government', lean: 40, appeal: { D: -1, R: 2, general: 0 }, regions: { Midwest: 1, West: 0.5 } } ] },
    { id: 'civilrights', name: 'Civil rights', weight: 0.5, salience: { NE: 1, South: 1.5, Midwest: 1, West: 0.9 }, options: [
      { id: 'fepc', label: 'A federal fair-employment law', lean: -35, appeal: { D: 0.5, R: 0, general: 0 }, regions: { NE: 1 } },
      { id: 'states', label: 'Leave it to the states', lean: 30, appeal: { D: 0.5, R: 0.5, general: 0 }, regions: { South: 1.5 } } ] },
  ],

  debateQuestions: {
    korea: 'How would you end the war in Korea?',
    communism: 'Are there communists in the government?',
    corruption: 'What would you do about corruption in Washington?',
    newdeal: 'Should the New Deal programs stay?',
    civilrights: 'Should Washington ban job discrimination?',
  },

  candidates: [
    { id: 'truman52', stances: { korea: 'hold', communism: 'liberties', corruption: 'reform', newdeal: 'protect', civilrights: 'fepc' }, name: 'Harry Truman', party: 'D', home: 'MO', title: 'President of the United States', ideology: -30, incumbent: true,
      ratings: { money: 60, charisma: 45, organization: 85, debate: 45 }, historicalExit: '1952-03-29' },
    { id: 'kefauver52', stances: { korea: 'hold', communism: 'liberties', corruption: 'reform', newdeal: 'protect', civilrights: 'fepc' }, name: 'Estes Kefauver', party: 'D', home: 'TN', title: 'U.S. Senator, Tennessee', ideology: -30,
      ratings: { money: 40, charisma: 70, organization: 50, debate: 55 }, historicalExit: null },
    { id: 'russell', stances: { korea: 'endit', communism: 'cleanout', corruption: 'reform', newdeal: 'protect', civilrights: 'states' }, name: 'Richard Russell', party: 'D', home: 'GA', title: 'U.S. Senator, Georgia', ideology: 30,
      ratings: { money: 40, charisma: 40, organization: 55, debate: 50 }, historicalExit: null },
    { id: 'harriman52', stances: { korea: 'hold', communism: 'liberties', corruption: 'reform', newdeal: 'protect', civilrights: 'fepc' }, name: 'W. Averell Harriman', party: 'D', home: 'NY', title: 'Mutual Security Director', ideology: -40,
      ratings: { money: 70, charisma: 30, organization: 40, debate: 40 }, historicalExit: null },
    { id: 'kerr', stances: { korea: 'hold', communism: 'cleanout', corruption: 'reform', newdeal: 'protect', civilrights: 'states' }, name: 'Robert S. Kerr', party: 'D', home: 'OK', title: 'U.S. Senator, Oklahoma', ideology: 0,
      ratings: { money: 60, charisma: 40, organization: 40, debate: 45 }, historicalExit: null },
    { id: 'stevenson52', stances: { korea: 'hold', communism: 'liberties', corruption: 'reform', newdeal: 'protect', civilrights: 'states' }, name: 'Adlai Stevenson', party: 'D', home: 'IL', title: 'Governor of Illinois', ideology: -20, entryDate: '1952-07-14',
      ratings: { money: 55, charisma: 60, organization: 60, debate: 75 }, historicalExit: null },
    { id: 'eisenhower52', stances: { korea: 'endit', communism: 'cleanout', corruption: 'mess', newdeal: 'protect', civilrights: 'states' }, name: 'Dwight D. Eisenhower', party: 'R', home: 'NY', title: 'General of the Army, NATO commander', ideology: 10,
      ratings: { money: 80, charisma: 90, organization: 70, debate: 55 }, historicalExit: null },
    { id: 'taft', stances: { korea: 'endit', communism: 'cleanout', corruption: 'mess', newdeal: 'cut', civilrights: 'states' }, name: 'Robert A. Taft', party: 'R', home: 'OH', title: 'U.S. Senator, Ohio', ideology: 55,
      ratings: { money: 70, charisma: 35, organization: 85, debate: 55 }, historicalExit: null },
    { id: 'warren', stances: { korea: 'hold', communism: 'liberties', corruption: 'mess', newdeal: 'protect', civilrights: 'fepc' }, name: 'Earl Warren', party: 'R', home: 'CA', title: 'Governor of California', ideology: -5,
      ratings: { money: 45, charisma: 50, organization: 40, debate: 50 }, historicalExit: null },
    { id: 'stassen52', stances: { korea: 'hold', communism: 'liberties', corruption: 'mess', newdeal: 'protect', civilrights: 'fepc' }, name: 'Harold Stassen', party: 'R', home: 'MN', title: 'Former Governor of Minnesota', ideology: 0,
      ratings: { money: 30, charisma: 40, organization: 30, debate: 50 }, historicalExit: null },
  ],

  // Truman withdrew on March 29; Stevenson, his choice, was drafted at the convention (see js/engine/handoff.js).
  handoff: { date: '1952-07-14', from: 'truman52', to: 'stevenson52', title: 'Not running again',
    guide: 'On March 29, 1952, President Truman said he would not run again. He had wanted Governor Adlai Stevenson to run, and the convention drafted Stevenson in July. Play as Truman and you decide: if you step aside, Stevenson takes over your campaign at once.',
    guideHelps: 'The new candidate gets +3 momentum and the president\'s delegates, money and staff.',
    guideHurts: 'The new candidate has missed the primaries.' },

  staff: [
    { id: 'hlodge', skill: 4, name: 'Henry Cabot Lodge Jr.', role: 'manager', with: 'eisenhower52' },
    { id: 'hbrownell', skill: 4, name: 'Herbert Brownell', role: 'organizer', with: 'eisenhower52' },
    { id: 'rreeves', skill: 5, name: 'Rosser Reeves', role: 'admaker', with: 'eisenhower52' },
    { id: 'jhagerty52', skill: 4, name: 'James Hagerty', role: 'press', with: 'eisenhower52' },
    { id: 'wmitchell52', skill: 4, name: 'Stephen Mitchell', role: 'manager' },
    { id: 'g-manager1', skill: 3, name: 'A big-city party boss (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former newspaperman (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A Gallup-trained pollster (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field director (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A small-donor fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'truman52e', name: 'Harry Truman', title: 'President of the United States', party: 'D', home: 'MO', weight: 4, ideology: -30, real: 'Urged Stevenson to run and campaigned for him in the fall' },
    { id: 'eroosevelt52', name: 'Eleanor Roosevelt', title: 'Former First Lady', party: 'D', home: 'NY', weight: 4, ideology: -45, real: 'Addressed the convention and backed the ticket' },
    { id: 'dewey52', name: 'Thomas Dewey', title: 'Governor of New York', party: 'R', home: 'NY', weight: 5, ideology: 0, real: 'Led the Eastern Republicans behind Eisenhower' },
    { id: 'mccarthy52', name: 'Joseph McCarthy', title: 'U.S. Senator, Wisconsin', party: 'R', home: 'WI', weight: 3, ideology: 60, real: 'Backed the Republican ticket and attacked Stevenson' },
  ],

  independent: {
    ballotDeadline: '1952-09-15',
    candidates: [
      { id: 'macarthur', name: 'Douglas MacArthur', title: 'General of the Army (ran in 1952)', home: 'NY', ideology: 45, baseShare: 22,
        stances: { korea: 'endit', communism: 'cleanout', corruption: 'mess', newdeal: 'cut', civilrights: 'states' },
        blurb: 'The hero of the Pacific, fired by President Truman in 1951 for defying him over Korea, came home to ticker-tape parades. He gave the keynote at the 1952 Republican convention, and small conservative parties put his name on the ballot in a few states. Here he runs in earnest.',
        strengths: 'Strengths: a legendary war hero with a fiercely loyal following and a gift for speeches. Weaknesses: aloof, 72 years old, and his fight with Truman scares voters who want peace.',
        realNote: 'He really was on the ballot for minor parties in a few states but did not campaign, and got about 17,000 votes.',
        ratings: { money: 55, charisma: 75, organization: 20, debate: 60 } },
    ],
    vpShortlist: [
      { id: 'ind-gov52', debate: 55, name: 'A former governor who left his party (game)', home: 'TX', ideology: 30 },
      { id: 'ind-anchor52', debate: 60, name: 'A famous radio commentator (game)', home: 'NY', ideology: 20 },
    ],
  },

  guide: {
    delegateRules: '13 states held primaries in 1952, and Kefauver won most of the Democratic ones. Party leaders picked the other delegates at state conventions: they go to the convention uncommitted and choose there. California was winner-take-all for Republicans. Democrats need 616; Republicans 604.',
    lateEntrants: 'Adlai Stevenson does not run; the convention drafts him in July, after President Truman steps aside.',
    matching: 'There was no federal matching money in 1952.',
    spendingReal: 'no limit',
    debatesIntro: 'no debates. Televised debates began in 1960.',
    eventsSpan: '1952',
    whoseEvents: 'Play as Eisenhower and you face your running mate\'s secret fund, Senator McCarthy and Korea; play as Stevenson and you face your draft, "talk sense" and a hole in your shoe; play as Truman, Kefauver or Taft and you face their real moments.',
    historyExample: 'Nixon saved his place on the ticket with the "Checkers" speech, the first great political TV moment.',
    historyRepeat: 'Taft can win the convention, Kefauver can win the nomination he earned in the primaries, and Truman can run again.',
    whoFirst: 'Dwight Eisenhower and Adlai Stevenson are the real nominees. Eisenhower is a heavy favorite in the fall. Douglas MacArthur (Independent) really was on a few ballots.',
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
      '1952 brought the first TV ad campaign: "Eisenhower Answers America," short spots made by Rosser Reeves.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'sparkman', debate: 50, name: 'John Sparkman', home: 'AL', ideology: 0 },
      { id: 'kefauverVp52', debate: 55, name: 'Estes Kefauver', home: 'TN', ideology: -30 },
      { id: 'kerrVp', debate: 45, name: 'Robert S. Kerr', home: 'OK', ideology: 0 },
    ],
    R: [
      { id: 'nixonVp52', debate: 65, name: 'Richard Nixon', home: 'CA', ideology: 25 },
      { id: 'tafVp', debate: 55, name: 'Robert A. Taft', home: 'OH', ideology: 55 },
      { id: 'warrenVp', debate: 50, name: 'Earl Warren', home: 'CA', ideology: -5 },
    ],
  },

  states: [
    S('AL', 'Alabama', 11, 47, 'South'), S('AZ', 'Arizona', 4, 0, 'West'), S('AR', 'Arkansas', 8, 29, 'South'),
    S('CA', 'California', 32, 2, 'West'), S('CO', 'Colorado', 6, -4, 'West'), S('CT', 'Connecticut', 8, 7, 'NE'),
    S('DE', 'Delaware', 3, 15, 'NE'), S('FL', 'Florida', 10, 7, 'South'), S('GA', 'Georgia', 12, 56, 'South'),
    S('ID', 'Idaho', 4, -14, 'West'), S('IL', 'Illinois', 27, -1, 'Midwest'), S('IN', 'Indiana', 13, -2, 'Midwest'),
    S('IA', 'Iowa', 10, -13, 'Midwest'), S('KS', 'Kansas', 8, -23, 'Midwest'), S('KY', 'Kentucky', 10, 17, 'South'),
    S('LA', 'Louisiana', 10, 23, 'South'), S('ME', 'Maine', 5, -13, 'NE'), S('MD', 'Maryland', 9, 7, 'NE'),
    S('MA', 'Massachusetts', 16, 10, 'NE'), S('MI', 'Michigan', 20, 4, 'Midwest'), S('MN', 'Minnesota', 11, 4, 'Midwest'),
    S('MS', 'Mississippi', 8, 38, 'South'), S('MO', 'Missouri', 13, 13, 'Midwest'), S('MT', 'Montana', 4, -2, 'West'),
    S('NE', 'Nebraska', 6, -23, 'Midwest'), S('NV', 'Nevada', 3, -6, 'West'), S('NH', 'New Hampshire', 4, -3, 'NE'),
    S('NJ', 'New Jersey', 16, 4, 'NE'), S('NM', 'New Mexico', 4, 6, 'West'), S('NY', 'New York', 45, 13, 'NE'),
    S('NC', 'North Carolina', 14, 25, 'South'), S('ND', 'North Dakota', 4, -28, 'Midwest'), S('OH', 'Ohio', 25, 1, 'Midwest'),
    S('OK', 'Oklahoma', 8, 8, 'South'), S('OR', 'Oregon', 6, -5, 'West'), S('PA', 'Pennsylvania', 32, 13, 'NE'),
    S('RI', 'Rhode Island', 4, 17, 'NE'), S('SC', 'South Carolina', 8, 18, 'South'), S('SD', 'South Dakota', 4, -24, 'Midwest'),
    S('TN', 'Tennessee', 11, 17, 'South'), S('TX', 'Texas', 24, 11, 'South'), S('UT', 'Utah', 4, -1, 'West'),
    S('VT', 'Vermont', 3, -24, 'NE'), S('VA', 'Virginia', 12, 4, 'South'), S('WA', 'Washington', 9, 7, 'West'),
    S('WV', 'West Virginia', 8, 21, 'South'), S('WI', 'Wisconsin', 12, -7, 'Midwest'), S('WY', 'Wyoming', 3, -9, 'West')
  ],

  calendar: [
    C('1952-03-01', 'AL', 'D', 25, 'caucus', 'uncommitted'), C('1952-03-05', 'IA', 'D', 23, 'caucus', 'uncommitted'), C('1952-03-06', 'AZ', 'D', 9, 'caucus', 'uncommitted'),
    C('1952-03-11', 'CT', 'D', 19, 'caucus', 'uncommitted'), C('1952-03-11', 'NH', 'D', 9, 'primary'), C('1952-03-16', 'GA', 'D', 28, 'caucus', 'uncommitted'),
    C('1952-03-17', 'AR', 'D', 19, 'caucus', 'uncommitted'), C('1952-03-18', 'MN', 'D', 25, 'primary', 'uncommitted'), C('1952-03-21', 'ID', 'D', 9, 'caucus', 'uncommitted'),
    C('1952-03-22', 'CO', 'D', 14, 'caucus', 'uncommitted'), C('1952-03-27', 'DE', 'D', 7, 'caucus', 'uncommitted'), C('1952-04-01', 'NE', 'D', 14, 'primary'),
    C('1952-04-01', 'WI', 'D', 28, 'primary'), C('1952-04-04', 'LA', 'D', 23, 'caucus', 'uncommitted'), C('1952-04-08', 'IL', 'D', 63, 'primary'),
    C('1952-04-09', 'MI', 'D', 46, 'caucus', 'uncommitted'), C('1952-04-10', 'IN', 'D', 30, 'caucus', 'uncommitted'), C('1952-04-14', 'MS', 'D', 19, 'caucus', 'uncommitted'),
    C('1952-04-15', 'KY', 'D', 23, 'caucus', 'uncommitted'), C('1952-04-15', 'NJ', 'D', 37, 'primary'), C('1952-04-20', 'ME', 'D', 12, 'caucus', 'uncommitted'),
    C('1952-04-22', 'PA', 'D', 74, 'primary'), C('1952-04-25', 'MO', 'D', 30, 'caucus', 'uncommitted'), C('1952-04-26', 'KS', 'D', 19, 'caucus', 'uncommitted'),
    C('1952-04-29', 'MA', 'D', 37, 'primary'), C('1952-05-02', 'NY', 'D', 104, 'caucus', 'uncommitted'), C('1952-05-03', 'MT', 'D', 9, 'caucus', 'uncommitted'),
    C('1952-05-05', 'MD', 'D', 21, 'primary'), C('1952-05-06', 'FL', 'D', 23, 'primary'), C('1952-05-06', 'OH', 'D', 58, 'primary', 'uncommitted'),
    C('1952-05-07', 'RI', 'D', 9, 'caucus', 'uncommitted'), C('1952-05-08', 'ND', 'D', 9, 'caucus', 'uncommitted'), C('1952-05-13', 'NV', 'D', 7, 'caucus', 'uncommitted'),
    C('1952-05-13', 'WV', 'D', 19, 'primary'), C('1952-05-16', 'OR', 'D', 14, 'primary'), C('1952-05-18', 'OK', 'D', 19, 'caucus', 'uncommitted'),
    C('1952-05-19', 'NC', 'D', 32, 'caucus', 'uncommitted'), C('1952-05-24', 'NM', 'D', 9, 'caucus', 'uncommitted'), C('1952-06-01', 'TX', 'D', 56, 'caucus', 'uncommitted'),
    C('1952-06-03', 'CA', 'D', 74, 'primary', 'wta'), C('1952-06-03', 'SD', 'D', 9, 'primary'), C('1952-06-06', 'VA', 'D', 28, 'caucus', 'uncommitted'),
    C('1952-06-11', 'WA', 'D', 21, 'caucus', 'uncommitted'), C('1952-06-12', 'TN', 'D', 25, 'caucus', 'uncommitted'), C('1952-06-17', 'UT', 'D', 9, 'caucus', 'uncommitted'),
    C('1952-06-22', 'VT', 'D', 7, 'caucus', 'uncommitted'), C('1952-06-23', 'SC', 'D', 19, 'caucus', 'uncommitted'), C('1952-06-27', 'WY', 'D', 7, 'caucus', 'uncommitted'),
    C('1952-03-01', 'AL', 'R', 25, 'caucus', 'uncommitted'), C('1952-03-05', 'GA', 'R', 27, 'caucus', 'uncommitted'), C('1952-03-06', 'AZ', 'R', 9, 'caucus', 'uncommitted'),
    C('1952-03-11', 'CT', 'R', 18, 'caucus', 'uncommitted'), C('1952-03-11', 'NH', 'R', 9, 'primary'), C('1952-03-16', 'FL', 'R', 23, 'caucus', 'uncommitted'),
    C('1952-03-17', 'AR', 'R', 18, 'caucus', 'uncommitted'), C('1952-03-18', 'MN', 'R', 25, 'primary'), C('1952-03-21', 'IA', 'R', 23, 'caucus', 'uncommitted'),
    C('1952-03-22', 'CO', 'R', 14, 'caucus', 'uncommitted'), C('1952-03-27', 'DE', 'R', 7, 'caucus', 'uncommitted'), C('1952-04-01', 'NE', 'R', 14, 'primary'),
    C('1952-04-01', 'WI', 'R', 27, 'primary'), C('1952-04-03', 'MO', 'R', 30, 'caucus', 'uncommitted'), C('1952-04-04', 'KY', 'R', 23, 'caucus', 'uncommitted'),
    C('1952-04-08', 'IL', 'R', 61, 'primary'), C('1952-04-09', 'MD', 'R', 20, 'caucus', 'uncommitted'), C('1952-04-10', 'ID', 'R', 9, 'caucus', 'uncommitted'),
    C('1952-04-14', 'MI', 'R', 45, 'caucus', 'uncommitted'), C('1952-04-15', 'KS', 'R', 18, 'caucus', 'uncommitted'), C('1952-04-15', 'NJ', 'R', 36, 'primary'),
    C('1952-04-20', 'LA', 'R', 23, 'caucus', 'uncommitted'), C('1952-04-22', 'PA', 'R', 73, 'primary'), C('1952-04-25', 'ME', 'R', 11, 'caucus', 'uncommitted'),
    C('1952-04-26', 'IN', 'R', 30, 'caucus', 'uncommitted'), C('1952-04-29', 'MA', 'R', 36, 'primary'), C('1952-05-02', 'NM', 'R', 9, 'caucus', 'uncommitted'),
    C('1952-05-06', 'OH', 'R', 57, 'primary'), C('1952-05-07', 'NY', 'R', 102, 'caucus', 'uncommitted'), C('1952-05-08', 'MT', 'R', 9, 'caucus', 'uncommitted'),
    C('1952-05-12', 'RI', 'R', 9, 'caucus', 'uncommitted'), C('1952-05-13', 'ND', 'R', 9, 'caucus', 'uncommitted'), C('1952-05-13', 'WV', 'R', 18, 'primary'),
    C('1952-05-16', 'OR', 'R', 14, 'primary'), C('1952-05-18', 'NV', 'R', 7, 'caucus', 'uncommitted'), C('1952-05-19', 'MS', 'R', 18, 'caucus', 'uncommitted'),
    C('1952-05-23', 'OK', 'R', 18, 'caucus', 'uncommitted'), C('1952-05-24', 'NC', 'R', 32, 'caucus', 'uncommitted'), C('1952-06-01', 'SC', 'R', 18, 'caucus', 'uncommitted'),
    C('1952-06-03', 'CA', 'R', 73, 'primary', 'wta'), C('1952-06-03', 'SD', 'R', 9, 'primary'), C('1952-06-05', 'WY', 'R', 7, 'caucus', 'uncommitted'),
    C('1952-06-06', 'TX', 'R', 55, 'caucus', 'uncommitted'), C('1952-06-11', 'VA', 'R', 27, 'caucus', 'uncommitted'), C('1952-06-16', 'WA', 'R', 20, 'caucus', 'uncommitted'),
    C('1952-06-17', 'TN', 'R', 25, 'caucus', 'uncommitted'), C('1952-06-22', 'UT', 'R', 9, 'caucus', 'uncommitted'), C('1952-06-27', 'VT', 'R', 7, 'caucus', 'uncommitted')
  ],

  debates: [],

  events: [
    { id: 'nh-truman', date: '1952-03-11', target: 'kefauver52', title: 'New Hampshire',
      text: 'You are challenging a sitting president of your own party in New Hampshire.',
      choices: [
        { label: 'Shake every hand in the state, coonskin cap and all', effects: { momentum: 4 } },
        { label: 'Keep it polite and run a quiet campaign', effects: { momentum: 1 } },
      ],
      real: [{ who: 'kefauver52', choice: 0, text: 'Kefauver beat Truman in New Hampshire, 19,800 to 15,927. Truman withdrew less than three weeks later.' }] },
    { id: 'truman-out', date: '1952-03-29', target: 'truman52', title: 'The Jefferson-Jackson dinner',
      text: 'You lost New Hampshire, the war is stalemated and your approval is below 30%. Your party is waiting to hear if you will run.',
      choices: [
        { label: '"I shall not be a candidate for reelection"', effects: { handoff: true } },
        { label: 'Run anyway', effects: { momentum: -2 } },
      ],
      real: [{ who: 'truman52', choice: 0, text: 'Truman announced at the Jefferson-Jackson Day dinner on March 29, 1952, that he would not run.' }] },
    { id: 'fair-play', date: '1952-07-07', target: 'taft', title: 'The Texas delegates',
      text: 'Your allies picked Texas, Georgia and Louisiana delegates at conventions Eisenhower\'s side calls rigged. His backers want a "Fair Play" rule to unseat them.',
      choices: [
        { label: 'Fight the rule on the convention floor', effects: { momentum: -2 } },
        { label: 'Split the disputed delegates with Eisenhower', effects: { momentum: 1, org: -3 } },
      ],
      real: [{ who: 'taft', choice: 0, text: 'Taft fought and lost the Fair Play vote, 658 to 548. Eisenhower won the nomination on the first ballot.' }] },
    { id: 'draft', date: '1952-07-21', target: 'stevenson52', title: 'The draft',
      text: 'You have said for months that you want to stay governor of Illinois. Now the delegates are chanting your name.',
      choices: [
        { label: 'Accept the draft', effects: { momentum: 3 } },
        { label: 'Say no and mean it', effects: { momentum: -3 } },
      ],
      real: [{ who: 'stevenson52', choice: 0, text: 'Stevenson was nominated on the third ballot on July 26, 1952, the last time a major party needed more than one.' }] },
    { id: 'talk-sense', date: '1952-07-26', target: 'stevenson52', title: 'Talk sense',
      text: 'Your acceptance speech can rally the party or level with the voters.',
      choices: [
        { label: '"Let\'s talk sense to the American people"', effects: { momentum: 2 } },
        { label: 'Give the crowd red meat against the Republicans', effects: { momentum: 1, org: 2 } },
      ],
      real: [{ who: 'stevenson52', choice: 0, text: 'Stevenson\'s acceptance speech made him a hero to liberals and intellectuals, but critics called him an "egghead."' }] },
    { id: 'hole-shoe', date: '1952-09-02', target: 'stevenson52', title: 'A hole in your shoe',
      text: 'A photographer caught a hole worn through the sole of your shoe as you sat on a stage in Michigan.',
      choices: [
        { label: 'Laugh about it: "better a hole in the shoe than a hole in the head"', effects: { momentum: 2 } },
        { label: 'Ask the papers not to run the photo', effects: { momentum: -1 } },
      ],
      real: [{ who: 'stevenson52', choice: 0, text: 'The photo won a Pulitzer Prize, and the shoe with a hole in it became a campaign pin.' }] },
    { id: 'checkers', date: '1952-09-23', target: 'eisenhower52', title: 'Your running mate\'s fund', requiresVp: true,
      text: 'A newspaper reports that your running mate had a secret fund paid for by wealthy backers. Advisers want them off the ticket.',
      choices: [
        { label: 'Let them go on national TV to explain, then decide', effects: { momentum: 1 } },
        { label: 'Drop them from the ticket', effects: { momentum: -2 } },
      ],
      real: [{ who: 'eisenhower52', choice: 0, text: 'This happened to Richard Nixon. His "Checkers" speech on September 23, 1952, drew 60 million viewers and a flood of support. Eisenhower kept him: "You\'re my boy."' }] },
    { id: 'marshall', date: '1952-10-03', target: 'eisenhower52', title: 'Milwaukee',
      text: 'Your speech in Wisconsin defends General George Marshall, your mentor, against Senator McCarthy\'s attacks. McCarthy will be on stage.',
      choices: [
        { label: 'Cut the defense of Marshall to keep the peace with McCarthy', effects: { momentum: 0, org: 2 } },
        { label: 'Give the speech as written', effects: { momentum: 1, org: -2 } },
      ],
      real: [{ who: 'eisenhower52', choice: 0, text: 'Eisenhower dropped the paragraph praising Marshall. It was one of the low points of his campaign, and he regretted it.' }] },
    { id: 'go-korea', date: '1952-10-24', target: 'eisenhower52', title: 'Detroit',
      text: 'The war in Korea is the issue voters care about most.',
      choices: [
        { label: 'Promise: "I shall go to Korea"', effects: { momentum: 3 } },
        { label: 'Promise a new plan for peace', effects: { momentum: 1 } },
      ],
      real: [{ who: 'eisenhower52', choice: 0, text: 'Eisenhower said "I shall go to Korea" in Detroit on October 24, 1952. It sealed his landslide, and he went that December.' }] },

    // MacArthur's run (only when you play him).
    { id: 'old-soldiers', date: '1952-04-20', target: 'macarthur', title: 'Old soldiers never die', game: true,
      text: 'You told Congress last year that old soldiers just fade away. Your fans are begging you not to.',
      choices: [
        { label: 'Tour the country with a ticker-tape parade in every city', effects: { momentum: 3, money: -800 } },
        { label: 'Give one great speech on national radio and TV', effects: { momentum: 2 } },
      ] },
    { id: 'mac-korea', date: '1952-09-10', target: 'macarthur', title: 'Your plan for Korea', game: true,
      text: 'Reporters want to know if you would still bomb China.',
      choices: [
        { label: 'Say you would do what it takes to win', effects: { momentum: 1, org: 1 } },
        { label: 'Promise peace first', effects: { momentum: 2 } },
      ] },
  ],
};
