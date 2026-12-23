// 1948 presidential election.
// Sources: Wikipedia "1948 United States presidential election" (state results), "1948 Republican Party presidential
// primaries" (dates, winners, 1,092 delegates, 547 to win, convention ballots), "Oregon 1948 Dewey-Stassen debate",
// "Dixiecrat", "Progressive Party (United States, 1948)", "Draft Eisenhower movement". Electoral votes follow the 1940
// census: 48 states, 531 votes, 266 to win.
// Nominations: Truman faced no serious primary opposition, so every Democratic contest is a state convention here
// (game dates) whose delegates go uncommitted. Republican primaries are real (the Nebraska date is approximate);
// favorite-son primaries (Illinois, Massachusetts, South Dakota) go uncommitted, as do the convention states. Delegates
// per state are game estimates in proportion to electoral votes; the totals are real (Democrats 1,234, 618 to win).
// Two third parties: Strom Thurmond's States' Rights Democrats (the Dixiecrats), who can carry states, and Henry
// Wallace's Progressives. Campaigns reached voters by radio and train; ads here are radio ads.
// Candidate ratings, ideology, issue weights and appeal, and state leans are game estimates.
// lean: + favors Democrats, - favors Republicans, before home-state effects: the real Truman-Dewey margin, with most of
// Thurmond's and Wallace's votes given back to Truman and the nominees' home pull removed, shifted 4 points toward Dewey.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1948,
  startDate: '1948-01-05',
  electionDay: '1948-11-02',
  conventions: { D: '1948-07-12', R: '1948-06-21' },
  houseControl: 'R',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 618, R: 547 },
  thresholds: { D: 0, R: 0 },
  uncommittedIdeology: { D: -25, R: 10 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Party leaders or a favorite son control the delegates, who go to the convention uncommitted and choose there.',
  },

  realNominees: { D: { name: 'Harry Truman', vp: 'Alben Barkley' }, R: { name: 'Thomas Dewey', vp: 'Earl Warren' } },
  realWinners: { AL: 'T', AZ: 'D', AR: 'D', CA: 'D', CO: 'D', CT: 'R', DE: 'R', FL: 'D', GA: 'D', ID: 'D', IL: 'D', IN: 'R', IA: 'D', KS: 'R', KY: 'D', LA: 'T', ME: 'R', MD: 'R', MA: 'D', MI: 'R', MN: 'D', MS: 'T', MO: 'D', MT: 'D', NE: 'R', NV: 'D', NH: 'R', NJ: 'R', NM: 'D', NY: 'R', NC: 'D', ND: 'R', OH: 'D', OK: 'D', OR: 'R', PA: 'R', RI: 'D', SC: 'T', SD: 'R', TN: 'D', TX: 'D', UT: 'D', VT: 'R', VA: 'D', WA: 'D', WV: 'D', WI: 'D', WY: 'D' },
  realElectoral: { D: 303, R: 189, T: 39 }, // one Tennessee elector voted for Thurmond
  historicalResult: 'In real life, President Truman beat Governor Thomas Dewey 303 to 189 electoral votes and 49.6% to 45.1%, the greatest upset in presidential history. Every major poll had Dewey winning, and the Chicago Tribune printed "DEWEY DEFEATS TRUMAN." Strom Thurmond carried four Deep South states; Henry Wallace carried none.',
  blurb: 'Harry Truman became president when Franklin Roosevelt died in 1945, and almost everyone expects him to lose. Republicans control Congress, prices are soaring, and his own party is splitting: Southern segregationists are angry about civil rights, and the left is following Henry Wallace. Governor Thomas Dewey of New York, who lost to Roosevelt in 1944, wants another try.',

  // Issue weights and appeal are game estimates, based on the issues the campaigns fought over.
  issueSource: 'the 1948 campaigns (game estimates)',
  issues: [
    { id: 'prices', name: 'High prices', weight: 1.3, salience: { NE: 1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'fairdeal', label: 'Price controls and public housing: the Fair Deal', lean: -30, appeal: { D: 2, R: -1, general: 1.5 }, regions: { NE: 0.5, Midwest: 0.5 } },
      { id: 'freemarket', label: 'Let the free market bring prices down', lean: 35, appeal: { D: -1, R: 2, general: 0 }, regions: { West: 0.5 } } ] },
    { id: 'labor', name: 'Labor unions', weight: 1, salience: { NE: 1.1, South: 0.8, Midwest: 1.2, West: 1 }, options: [
      { id: 'repeal', label: 'Repeal the Taft-Hartley Act', lean: -35, appeal: { D: 2, R: -1.5, general: 1 }, regions: { Midwest: 1, NE: 0.5 } },
      { id: 'keepth', label: 'Keep Taft-Hartley: rein in the unions', lean: 40, appeal: { D: -1, R: 2, general: 0 }, regions: { South: 1 } } ] },
    { id: 'coldwar', name: 'The Soviets', weight: 1, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'contain', label: 'Contain the Soviets: the Marshall Plan and the Berlin Airlift', lean: -10, appeal: { D: 2, R: 1.5, general: 1.5 }, regions: {} },
      { id: 'peace', label: 'Peace with the Soviet Union, not a Cold War', lean: -60, appeal: { D: -1, R: -2, general: -1 }, regions: { NE: 0.5 } } ] },
    { id: 'civilrights', name: 'Civil rights', weight: 0.9, salience: { NE: 1, South: 1.6, Midwest: 1, West: 0.9 }, options: [
      { id: 'cr', label: 'Civil rights: end poll taxes and lynching, integrate the armed forces', lean: -35, appeal: { D: 0.5, R: 1, general: 0.5 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'statesrights', label: 'States\' rights and segregation', lean: 40, appeal: { D: 0.5, R: -0.5, general: -1 }, regions: { South: 3 } } ] },
    { id: 'congress', name: 'The Republican Congress', weight: 0.7, salience: { NE: 1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'donothing', label: 'Blame the "do-nothing" 80th Congress', lean: -30, appeal: { D: 2, R: -1, general: 1 }, regions: { Midwest: 0.5 } },
      { id: 'unity', label: 'Rise above politics and unite the country', lean: 25, appeal: { D: 0, R: 1.5, general: 1 }, regions: { NE: 0.5 } } ] },
  ],

  debateQuestions: {
    prices: 'Prices have doubled since the war. What would you do?',
    labor: 'Should the Taft-Hartley labor law stay?',
    coldwar: 'Should the Communist Party be outlawed?',
    civilrights: 'Should Washington act on civil rights?',
    congress: 'Has this Congress done its job?',
  },

  candidates: [
    { id: 'truman48', stances: { prices: 'fairdeal', labor: 'repeal', coldwar: 'contain', civilrights: 'cr', congress: 'donothing' }, name: 'Harry Truman', party: 'D', home: 'MO', title: 'President of the United States', ideology: -25, incumbent: true,
      ratings: { money: 40, charisma: 55, organization: 70, debate: 50 }, historicalExit: null },
    { id: 'russell48', stances: { prices: 'fairdeal', labor: 'keepth', coldwar: 'contain', civilrights: 'statesrights', congress: 'unity' }, name: 'Richard Russell', party: 'D', home: 'GA', title: 'U.S. Senator, Georgia', ideology: 35, entryDate: '1948-07-01',
      ratings: { money: 25, charisma: 35, organization: 35, debate: 50 }, historicalExit: null },
    { id: 'dewey', stances: { prices: 'freemarket', labor: 'keepth', coldwar: 'contain', civilrights: 'cr', congress: 'unity' }, name: 'Thomas Dewey', party: 'R', home: 'NY', title: 'Governor of New York', ideology: 5,
      ratings: { money: 85, charisma: 40, organization: 90, debate: 60 }, historicalExit: null },
    { id: 'taft48', stances: { prices: 'freemarket', labor: 'keepth', coldwar: 'contain', civilrights: 'statesrights', congress: 'unity' }, name: 'Robert A. Taft', party: 'R', home: 'OH', title: 'U.S. Senator, Ohio', ideology: 55,
      ratings: { money: 60, charisma: 30, organization: 70, debate: 50 }, historicalExit: null },
    { id: 'stassen48', stances: { prices: 'freemarket', labor: 'keepth', coldwar: 'contain', civilrights: 'cr', congress: 'unity' }, name: 'Harold Stassen', party: 'R', home: 'MN', title: 'Former Governor of Minnesota', ideology: -5,
      ratings: { money: 40, charisma: 55, organization: 50, debate: 55 }, historicalExit: null },
    { id: 'warren48', stances: { prices: 'fairdeal', labor: 'keepth', coldwar: 'contain', civilrights: 'cr', congress: 'unity' }, name: 'Earl Warren', party: 'R', home: 'CA', title: 'Governor of California', ideology: -5,
      ratings: { money: 40, charisma: 50, organization: 35, debate: 50 }, historicalExit: null },
    { id: 'vandenberg', stances: { prices: 'freemarket', labor: 'keepth', coldwar: 'contain', civilrights: 'cr', congress: 'unity' }, name: 'Arthur Vandenberg', party: 'R', home: 'MI', title: 'U.S. Senator, Michigan', ideology: 10,
      ratings: { money: 30, charisma: 45, organization: 25, debate: 55 }, historicalExit: null },
  ],

  staff: [
    { id: 'hbrownell48', skill: 4, name: 'Herbert Brownell', role: 'manager', with: 'dewey' },
    { id: 'jhagerty48', skill: 4, name: 'James Hagerty', role: 'press', with: 'dewey' },
    { id: 'gallup', skill: 3, name: 'A pollster who stopped polling early (game)', role: 'pollster' },
    { id: 'cclifford', skill: 5, name: 'Clark Clifford', role: 'manager', with: 'truman48' },
    { id: 'jhoward', skill: 4, name: 'J. Howard McGrath', role: 'organizer', with: 'truman48' },
    { id: 'g-press', skill: 3, name: 'A former newspaperman (game)', role: 'press' },
    { id: 'g-admaker', skill: 3, name: 'A radio ad producer (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field director (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A whistle-stop advance man (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A small-donor fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'humphrey48', name: 'Hubert Humphrey', title: 'Mayor of Minneapolis', party: 'D', home: 'MN', weight: 3, ideology: -50, real: 'Gave the convention speech that won a strong civil rights plank' },
    { id: 'cio', name: 'Philip Murray', title: 'President of the CIO', party: 'D', home: 'PA', weight: 4, ideology: -30, real: 'The CIO backed Truman, not Wallace' },
    { id: 'vandenbergE', name: 'Arthur Vandenberg', title: 'U.S. Senator, Michigan', party: 'R', home: 'MI', weight: 4, ideology: 10, real: 'Backed Dewey and the bipartisan foreign policy' },
    { id: 'warrenE', name: 'Earl Warren', title: 'Governor of California', party: 'R', home: 'CA', weight: 4, ideology: -5, real: 'Became Dewey\'s running mate' },
  ],

  thirdParty: [
    { id: 'thurmond-t', name: 'Strom Thurmond', title: 'States\' Rights Democratic Party (Dixiecrats)', home: 'SC', ideology: 75, startDate: '1948-07-17', playable: 'thurmond48', carries: true,
      share: 0.01, byState: { AL: 79.75, AR: 16.52, CA: 0.03, FL: 15.54, GA: 20.33, KY: 1.27, LA: 49.07, MD: 0.42, MS: 87.17, NC: 8.8, SC: 71.97, TN: 13.41, TX: 9.11, VA: 10.35 }, draws: { D: 0.9, R: 0.1 },
      real: 'Won 2.4% and carried Alabama, Louisiana, Mississippi and South Carolina, 39 electoral votes',
      guide: 'Southern Democrats walked out over Truman\'s civil rights plank and nominated Governor Strom Thurmond of South Carolina on July 17, 1948. He carried four Deep South states, where he ran as the official Democratic ticket. Here he can carry any state where he out-polls both parties.',
      guideHurts: 'He pulls almost entirely from the Democrat, in the South.' },
    { id: 'hwallace-t', name: 'Henry Wallace', title: 'Progressive Party', home: 'NY', ideology: -75, startDate: '1948-01-01', playable: 'hwallace',
      share: 0.5, byState: { AL: 0.71, AZ: 1.87, AR: 0.31, CA: 4.73, CO: 1.19, CT: 1.55, DE: 0.75, FL: 2.01, GA: 0.39, ID: 2.31, IL: 0.29, IN: 0.58, IA: 1.17, KS: 0.58, KY: 0.19, LA: 0.73, ME: 0.71, MD: 1.67, MA: 1.81, MI: 2.2, MN: 2.3, MS: 0.12, MO: 0.25, MT: 3.26, NV: 2.36, NH: 0.85, NJ: 2.19, NM: 0.55, NY: 8.25, NC: 0.49, ND: 3.8, OH: 1.28, OR: 2.86, PA: 1.48, RI: 0.8, SC: 0.11, SD: 1.12, TN: 0.34, TX: 0.31, UT: 0.97, VT: 1.04, VA: 0.49, WA: 3.51, WV: 0.44, WI: 1.98, WY: 0.92 }, draws: { D: 0.9, R: 0.1 },
      real: 'Won 2.4%, with 8% in New York, and carried no state',
      guide: 'Former Vice President Henry Wallace ran on the Progressive ticket for peace with the Soviet Union. He won 8% in New York, enough to give the state to Dewey.',
      guideHurts: 'He pulls almost entirely from the Democrat, in the North.' },
  ],

  independent: {
    ballotDeadline: '1948-09-15',
    candidates: [
      { id: 'ike48', name: 'Dwight D. Eisenhower', title: 'General of the Army, hero of D-Day (What-if)', home: 'NY', ideology: 5, baseShare: 11,
        stances: { prices: 'fairdeal', labor: 'keepth', coldwar: 'contain', civilrights: 'cr', congress: 'unity' },
        blurb: 'The most admired man in America. In 1948, draft movements in both parties wanted him as their nominee; even Truman\'s allies tried to replace the president with him. He said no to both. Here he says yes, and runs above party.',
        strengths: 'Strengths: a war hero both parties wanted, trusted by nearly everyone. Weaknesses: no party, no organization and no record on domestic issues.',
        realNote: 'He never ran in 1948. He turned down the Republicans in January and the Democrats in July. He ran and won as a Republican in 1952.',
        ratings: { money: 60, charisma: 92, organization: 15, debate: 45 } },
      { id: 'thurmond48', name: 'Strom Thurmond', title: 'Governor of South Carolina (ran in 1948)', home: 'SC', ideology: 75, baseShare: 22,
        stances: { prices: 'freemarket', labor: 'keepth', coldwar: 'contain', civilrights: 'statesrights', congress: 'unity' },
        blurb: 'The segregationist governor of South Carolina, nominated by Southern Democrats who walked out of their party\'s convention over civil rights.',
        strengths: 'Strengths: the official Democratic line on the ballot in much of the Deep South. Weaknesses: almost no support outside the South.',
        realNote: 'He really ran. He won four states and 39 electoral votes.',
        ratings: { money: 35, charisma: 50, organization: 40, debate: 45 } },
      { id: 'hwallace', name: 'Henry Wallace', title: 'Former Vice President (ran in 1948)', home: 'NY', ideology: -75, baseShare: 22,
        stances: { prices: 'fairdeal', labor: 'repeal', coldwar: 'peace', civilrights: 'cr', congress: 'donothing' },
        blurb: 'Franklin Roosevelt\'s vice president from 1941 to 1945, fired from Truman\'s cabinet in 1946 for opposing the Cold War. He refused to speak to segregated crowds in the South.',
        strengths: 'Strengths: a famous New Dealer with passionate young supporters and the boldest civil rights stand in the race. Weaknesses: Communist Party backing scares voters away.',
        realNote: 'He really ran on the Progressive ticket and won 2.4%, carrying no state.',
        ratings: { money: 40, charisma: 50, organization: 35, debate: 50 } },
    ],
    vpShortlist: [
      { id: 'fwright', debate: 45, name: 'Fielding Wright', home: 'MS', ideology: 75, real: true },
      { id: 'gtaylor', debate: 50, name: 'Glen Taylor', home: 'ID', ideology: -60, real: true },
      { id: 'ind-gov48', debate: 55, name: 'A former governor who left his party (game)', home: 'OR', ideology: 0 },
    ],
  },

  guide: {
    delegateRules: 'Party leaders picked most delegates at state conventions in 1948: they go to the convention uncommitted and choose there. Truman faced no real primary race. The Republicans had a dozen primaries, where Dewey and Stassen fought; California was winner-take-all. Democrats need 618; Republicans 547.',
    lateEntrants: 'Richard Russell enters in July as the South\'s protest against Truman. Strom Thurmond starts his third party on July 17.',
    matching: 'There was no federal matching money in 1948.',
    spendingReal: 'no limit',
    debatesIntro: 'one, on radio: Dewey against Stassen in Oregon on May 17, about outlawing the Communist Party. There were no general-election debates.',
    eventsSpan: '1948',
    whoseEvents: 'Play as Truman and you face civil rights, the Berlin blockade, the special session and the whistle-stop tour; play as Dewey and you face a safe campaign and a train that backed into a crowd.',
    historyExample: 'Truman traveled nearly 22,000 miles by train and gave hundreds of speeches; crowds yelled "Give \'em hell, Harry!"',
    historyRepeat: 'Dewey can hold his lead, Thurmond can carry more of the South, and Wallace can cost Truman more of the North.',
    whoFirst: 'Harry Truman and Thomas Dewey are the real nominees; almost everyone expected Dewey to win. Dwight Eisenhower (Independent) is a what-if; Strom Thurmond and Henry Wallace really ran.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23 },

  rules: {
    moneyScale: 1,
    adMedium: 'radio',
    primary: { matching: false },
    general: { privateFundraising: true },
    summary: [
      'There was no public money and no limit on how much anyone could give or spend.',
      'Campaigns reached voters by radio and by train. Truman\'s campaign was so short of money that it sometimes could not pay for radio time.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'barkley', debate: 60, name: 'Alben Barkley', home: 'KY', ideology: -20 },
      { id: 'douglas48', debate: 60, name: 'William O. Douglas', home: 'WA', ideology: -40 },
    ],
    R: [
      { id: 'warrenVp48', debate: 50, name: 'Earl Warren', home: 'CA', ideology: -5 },
      { id: 'stassenVp48', debate: 55, name: 'Harold Stassen', home: 'MN', ideology: -5 },
      { id: 'halleck', debate: 50, name: 'Charles Halleck', home: 'IN', ideology: 35 },
    ],
  },

  states: [
    S('AL', 'Alabama', 11, 41, 'South'), S('AZ', 'Arizona', 4, 7, 'West'), S('AR', 'Arkansas', 9, 50, 'South'),
    S('CA', 'California', 25, 0, 'West'), S('CO', 'Colorado', 6, 2, 'West'), S('CT', 'Connecticut', 8, -2, 'NE'),
    S('DE', 'Delaware', 3, -3, 'NE'), S('FL', 'Florida', 8, 25, 'South'), S('GA', 'Georgia', 12, 55, 'South'),
    S('ID', 'Idaho', 4, 1, 'West'), S('IL', 'Illinois', 28, -5, 'Midwest'), S('IN', 'Indiana', 13, -6, 'Midwest'),
    S('IA', 'Iowa', 10, -2, 'Midwest'), S('KS', 'Kansas', 8, -15, 'Midwest'), S('KY', 'Kentucky', 11, 12, 'South'),
    S('LA', 'Louisiana', 10, 51, 'South'), S('ME', 'Maine', 5, -16, 'NE'), S('MD', 'Maryland', 8, -2, 'NE'),
    S('MA', 'Massachusetts', 16, 11, 'NE'), S('MI', 'Michigan', 19, -6, 'Midwest'), S('MN', 'Minnesota', 11, 13, 'Midwest'),
    S('MS', 'Mississippi', 9, 73, 'South'), S('MO', 'Missouri', 15, 5, 'Midwest'), S('MT', 'Montana', 4, 9, 'West'),
    S('NE', 'Nebraska', 6, -14, 'Midwest'), S('NV', 'Nevada', 3, 1, 'West'), S('NH', 'New Hampshire', 4, -7, 'NE'),
    S('NJ', 'New Jersey', 16, -5, 'NE'), S('NM', 'New Mexico', 4, 10, 'West'), S('NY', 'New York', 47, 10, 'NE'),
    S('NC', 'North Carolina', 14, 29, 'South'), S('ND', 'North Dakota', 4, -12, 'Midwest'), S('OH', 'Ohio', 25, -5, 'Midwest'),
    S('OK', 'Oklahoma', 10, 22, 'South'), S('OR', 'Oregon', 6, -5, 'West'), S('PA', 'Pennsylvania', 35, -5, 'NE'),
    S('RI', 'Rhode Island', 4, 15, 'NE'), S('SC', 'South Carolina', 8, 74, 'South'), S('SD', 'South Dakota', 4, -10, 'Midwest'),
    S('TN', 'Tennessee', 12, 19, 'South'), S('TX', 'Texas', 23, 45, 'South'), S('UT', 'Utah', 4, 6, 'West'),
    S('VT', 'Vermont', 3, -26, 'NE'), S('VA', 'Virginia', 11, 12, 'South'), S('WA', 'Washington', 8, 9, 'West'),
    S('WV', 'West Virginia', 8, 11, 'South'), S('WI', 'Wisconsin', 12, 0, 'Midwest'), S('WY', 'Wyoming', 3, 1, 'West')
  ],

  calendar: [
    C('1948-03-01', 'AL', 'D', 26, 'caucus', 'uncommitted'), C('1948-03-04', 'IN', 'D', 30, 'caucus', 'uncommitted'), C('1948-03-05', 'FL', 'D', 19, 'caucus', 'uncommitted'),
    C('1948-03-06', 'AZ', 'D', 9, 'caucus', 'uncommitted'), C('1948-03-09', 'KY', 'D', 26, 'caucus', 'uncommitted'), C('1948-03-10', 'IA', 'D', 23, 'caucus', 'uncommitted'),
    C('1948-03-11', 'CO', 'D', 14, 'caucus', 'uncommitted'), C('1948-03-15', 'IL', 'D', 65, 'caucus', 'uncommitted'), C('1948-03-16', 'DE', 'D', 7, 'caucus', 'uncommitted'),
    C('1948-03-17', 'AR', 'D', 21, 'caucus', 'uncommitted'), C('1948-03-20', 'KS', 'D', 19, 'caucus', 'uncommitted'), C('1948-03-21', 'GA', 'D', 28, 'caucus', 'uncommitted'),
    C('1948-03-22', 'CA', 'D', 57, 'caucus', 'uncommitted'), C('1948-03-25', 'LA', 'D', 23, 'caucus', 'uncommitted'), C('1948-03-26', 'ID', 'D', 9, 'caucus', 'uncommitted'),
    C('1948-03-27', 'CT', 'D', 19, 'caucus', 'uncommitted'), C('1948-04-01', 'NH', 'D', 9, 'caucus', 'uncommitted'), C('1948-04-02', 'MS', 'D', 21, 'caucus', 'uncommitted'),
    C('1948-04-03', 'MD', 'D', 19, 'caucus', 'uncommitted'), C('1948-04-06', 'NM', 'D', 9, 'caucus', 'uncommitted'), C('1948-04-07', 'NC', 'D', 33, 'caucus', 'uncommitted'),
    C('1948-04-08', 'MI', 'D', 44, 'caucus', 'uncommitted'), C('1948-04-11', 'NY', 'D', 109, 'caucus', 'uncommitted'), C('1948-04-12', 'NE', 'D', 14, 'caucus', 'uncommitted'),
    C('1948-04-13', 'MO', 'D', 35, 'caucus', 'uncommitted'), C('1948-04-14', 'MA', 'D', 37, 'caucus', 'uncommitted'), C('1948-04-17', 'NJ', 'D', 37, 'caucus', 'uncommitted'),
    C('1948-04-18', 'MT', 'D', 9, 'caucus', 'uncommitted'), C('1948-04-19', 'ME', 'D', 12, 'caucus', 'uncommitted'), C('1948-04-22', 'NV', 'D', 7, 'caucus', 'uncommitted'),
    C('1948-04-23', 'ND', 'D', 9, 'caucus', 'uncommitted'), C('1948-04-24', 'MN', 'D', 26, 'caucus', 'uncommitted'), C('1948-05-03', 'WA', 'D', 19, 'caucus', 'uncommitted'),
    C('1948-05-04', 'TN', 'D', 28, 'caucus', 'uncommitted'), C('1948-05-05', 'OR', 'D', 14, 'caucus', 'uncommitted'), C('1948-05-08', 'WV', 'D', 19, 'caucus', 'uncommitted'),
    C('1948-05-09', 'UT', 'D', 9, 'caucus', 'uncommitted'), C('1948-05-10', 'RI', 'D', 9, 'caucus', 'uncommitted'), C('1948-05-14', 'VT', 'D', 7, 'caucus', 'uncommitted'),
    C('1948-05-15', 'SD', 'D', 9, 'caucus', 'uncommitted'), C('1948-05-16', 'OK', 'D', 23, 'caucus', 'uncommitted'), C('1948-05-19', 'WI', 'D', 28, 'caucus', 'uncommitted'),
    C('1948-05-20', 'TX', 'D', 53, 'caucus', 'uncommitted'), C('1948-05-21', 'PA', 'D', 81, 'caucus', 'uncommitted'), C('1948-05-24', 'WY', 'D', 7, 'caucus', 'uncommitted'),
    C('1948-05-25', 'VA', 'D', 26, 'caucus', 'uncommitted'), C('1948-05-26', 'SC', 'D', 19, 'caucus', 'uncommitted'), C('1948-05-27', 'OH', 'D', 58, 'caucus', 'uncommitted'),
    C('1948-03-01', 'AL', 'R', 23, 'caucus', 'uncommitted'), C('1948-03-05', 'GA', 'R', 25, 'caucus', 'uncommitted'), C('1948-03-06', 'AZ', 'R', 8, 'caucus', 'uncommitted'),
    C('1948-03-09', 'NH', 'R', 8, 'primary'), C('1948-03-10', 'ID', 'R', 8, 'caucus', 'uncommitted'), C('1948-03-11', 'CT', 'R', 16, 'caucus', 'uncommitted'),
    C('1948-03-15', 'KS', 'R', 16, 'caucus', 'uncommitted'), C('1948-03-16', 'FL', 'R', 16, 'caucus', 'uncommitted'), C('1948-03-17', 'AR', 'R', 19, 'caucus', 'uncommitted'),
    C('1948-03-21', 'IA', 'R', 21, 'caucus', 'uncommitted'), C('1948-03-22', 'CO', 'R', 12, 'caucus', 'uncommitted'), C('1948-03-26', 'IN', 'R', 27, 'caucus', 'uncommitted'),
    C('1948-03-27', 'DE', 'R', 6, 'caucus', 'uncommitted'), C('1948-04-02', 'ND', 'R', 8, 'caucus', 'uncommitted'), C('1948-04-03', 'MN', 'R', 23, 'caucus', 'uncommitted'),
    C('1948-04-04', 'KY', 'R', 23, 'caucus', 'uncommitted'), C('1948-04-06', 'WI', 'R', 25, 'primary'), C('1948-04-08', 'MS', 'R', 19, 'caucus', 'uncommitted'),
    C('1948-04-09', 'MD', 'R', 16, 'caucus', 'uncommitted'), C('1948-04-13', 'IL', 'R', 58, 'primary', 'uncommitted'), C('1948-04-13', 'NC', 'R', 29, 'caucus', 'uncommitted'),
    C('1948-04-13', 'NE', 'R', 12, 'primary'), C('1948-04-14', 'MI', 'R', 39, 'caucus', 'uncommitted'), C('1948-04-18', 'NM', 'R', 8, 'caucus', 'uncommitted'),
    C('1948-04-19', 'MO', 'R', 31, 'caucus', 'uncommitted'), C('1948-04-20', 'LA', 'R', 21, 'caucus', 'uncommitted'), C('1948-04-20', 'NJ', 'R', 33, 'primary'),
    C('1948-04-24', 'MT', 'R', 8, 'caucus', 'uncommitted'), C('1948-04-25', 'ME', 'R', 10, 'caucus', 'uncommitted'), C('1948-04-27', 'MA', 'R', 33, 'primary', 'uncommitted'),
    C('1948-04-27', 'PA', 'R', 72, 'primary'), C('1948-05-01', 'RI', 'R', 8, 'caucus', 'uncommitted'), C('1948-05-04', 'OH', 'R', 51, 'primary'),
    C('1948-05-05', 'WA', 'R', 16, 'caucus', 'uncommitted'), C('1948-05-06', 'TN', 'R', 25, 'caucus', 'uncommitted'), C('1948-05-07', 'NV', 'R', 6, 'caucus', 'uncommitted'),
    C('1948-05-11', 'UT', 'R', 8, 'caucus', 'uncommitted'), C('1948-05-11', 'WV', 'R', 16, 'primary'), C('1948-05-12', 'OK', 'R', 21, 'caucus', 'uncommitted'),
    C('1948-05-16', 'VT', 'R', 6, 'caucus', 'uncommitted'), C('1948-05-17', 'SC', 'R', 16, 'caucus', 'uncommitted'), C('1948-05-21', 'OR', 'R', 12, 'primary'),
    C('1948-05-21', 'WY', 'R', 6, 'caucus', 'uncommitted'), C('1948-05-22', 'TX', 'R', 47, 'caucus', 'uncommitted'), C('1948-05-23', 'NY', 'R', 97, 'caucus', 'uncommitted'),
    C('1948-05-27', 'VA', 'R', 23, 'caucus', 'uncommitted'), C('1948-06-01', 'CA', 'R', 53, 'primary', 'wta'), C('1948-06-01', 'SD', 'R', 8, 'primary', 'uncommitted')
  ],

  debates: [
    { date: '1948-05-17', phase: 'primary', party: 'R', title: 'Radio debate, Portland, Oregon', topics: ['coldwar', 'labor', 'prices'], participants: ['dewey', 'stassen48'],
      note: 'The first recorded debate between presidential candidates, broadcast nationally on radio four days before the Oregon primary. The question: should the Communist Party be outlawed?' },
  ],

  events: [
    { id: 'cr-message', date: '1948-02-02', target: 'truman48', title: 'A message on civil rights',
      text: 'Your committee on civil rights wants laws against lynching and poll taxes. Southern Democrats warn they will leave the party.',
      choices: [
        { label: 'Send Congress the first civil rights message ever', effects: { momentum: 1, flag: 'civilrights' } },
        { label: 'Wait until after the election', effects: { momentum: -1 } },
      ],
      real: [{ who: 'truman48', choice: 0, text: 'Truman sent his civil rights message to Congress on February 2, 1948. Southern governors began planning a revolt.' }] },
    { id: 'berlin', date: '1948-06-26', target: 'truman48', title: 'The Berlin blockade',
      text: 'The Soviets have cut off West Berlin. Two million people will run out of food and coal.',
      choices: [
        { label: 'Supply the city by air', effects: { momentum: 3 } },
        { label: 'Negotiate with Stalin', effects: { momentum: -1 } },
      ],
      real: [{ who: 'truman48', choice: 0, text: 'The Berlin Airlift began on June 26, 1948, and kept the city alive for nearly a year.' }] },
    { id: 'turnip-day', date: '1948-07-15', target: 'truman48', title: 'Turnip Day',
      text: 'It is nearly 2 a.m. when you take the convention stage. Your party is split and the delegates are gloomy.',
      choices: [
        { label: 'Call the Republican Congress back into session to pass its own platform', effects: { momentum: 3 } },
        { label: 'Give a calm, presidential speech', effects: { momentum: 0 } },
      ],
      real: [{ who: 'truman48', choice: 0, text: 'Truman called Congress back on July 26, "Turnip Day" in Missouri. It passed almost nothing, and he ran against the "do-nothing Congress."' }] },
    { id: 'eo9981', date: '1948-07-26', target: 'truman48', title: 'The armed forces',
      text: 'Black leaders are threatening a campaign of resistance to the draft unless the military is desegregated.',
      choices: [
        { label: 'Order the armed forces desegregated', effects: { momentum: 1, org: 1 } },
        { label: 'Study it after the election', effects: { momentum: -1 } },
      ],
      real: [{ who: 'truman48', choice: 0, text: 'Truman signed Executive Order 9981 on July 26, 1948, ending segregation in the military.' }] },
    { id: 'whistle-stop', date: '1948-09-17', target: 'truman48', title: 'The whistle-stop tour',
      text: 'You are far behind in every poll, and your campaign is short of money for radio time.',
      choices: [
        { label: 'Take a train across the country and speak at every stop', effects: { momentum: 4, org: -2, money: -500 } },
        { label: 'Give a few big radio speeches from Washington', effects: { momentum: 1, money: -800 } },
      ],
      real: [{ who: 'truman48', choice: 0, text: 'Truman traveled nearly 22,000 miles by train from September to November. Crowds shouted "Give \'em hell, Harry!"' }] },
    { id: 'safe', date: '1948-09-20', target: 'dewey', title: 'Play it safe?',
      text: 'Every poll says you are winning comfortably. Your advisers say: don\'t make mistakes.',
      choices: [
        { label: 'Give dignified speeches about unity and avoid specifics', effects: { momentum: -2, org: 2 } },
        { label: 'Fight for every vote and hit Truman hard', effects: { momentum: 1 } },
      ],
      real: [{ who: 'dewey', choice: 0, text: 'Dewey ran a cautious campaign of high-minded generalities. One newspaper summed it up: "Our future lies ahead."' }] },
    { id: 'lunatic', date: '1948-10-12', target: 'dewey', title: 'The engineer',
      text: 'Your campaign train just lurched backward into the crowd at a stop in Illinois.',
      choices: [
        { label: 'Snap at the engineer over the loudspeaker', effects: { momentum: -2 } },
        { label: 'Make a joke and check that no one is hurt', effects: { momentum: 1 } },
      ],
      real: [{ who: 'dewey', choice: 0, text: 'Dewey said, "That\'s the first lunatic I\'ve had on my train." Truman\'s campaign used it to paint him as cold and snobbish.' }] },

    // Third-party and what-if runs (only when you play them).
    { id: 'birmingham', date: '1948-07-17', target: 'thurmond48', title: 'Birmingham',
      text: 'Southern delegates who walked out of the Democratic convention are meeting in Birmingham to nominate their own ticket.',
      choices: [
        { label: 'Accept their nomination', effects: { momentum: 3 } },
        { label: 'Stay loyal to the party', effects: { momentum: -5 } },
      ],
      real: [{ who: 'thurmond48', choice: 0, text: 'Thurmond accepted the States\' Rights Democratic nomination in Birmingham on July 17, 1948.' }] },
    { id: 'south-tour', date: '1948-08-30', target: 'hwallace', title: 'The Southern tour',
      text: 'You plan to campaign across the South and refuse to speak to segregated crowds.',
      choices: [
        { label: 'Go anyway, even through hostile crowds', effects: { momentum: 2, org: -1 } },
        { label: 'Skip the South', effects: {} },
      ],
      real: [{ who: 'hwallace', choice: 0, text: 'Wallace toured the South in late August 1948 with integrated audiences and was pelted with eggs and tomatoes in North Carolina.' }] },
    { id: 'ike-yes', date: '1948-07-05', target: 'ike48', title: 'Both parties call', game: true,
      text: 'Democrats who want to dump Truman and Republicans who fear Dewey are both begging you to run.',
      choices: [
        { label: 'Run as an independent, above party', effects: { momentum: 3 } },
        { label: 'Tour the country as a nonpartisan hero first', effects: { org: 4 } },
      ] },
    { id: 'ike-radio', date: '1948-09-15', target: 'ike48', title: 'A national broadcast', game: true,
      text: 'Every network will carry your speech.',
      choices: [
        { label: 'Talk about duty and unity', effects: { momentum: 2 } },
        { label: 'Lay out a detailed program', effects: { momentum: 1, org: 2 } },
      ] },
  ],
};
