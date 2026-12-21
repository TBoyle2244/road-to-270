// 1960 presidential election.
// Sources: Wikipedia "1960 United States presidential election" (state results; 537 electoral votes, 269 to win),
// "1960 Democratic Party presidential primaries", "1960 Democratic National Convention", "John Zacherle".
// Electoral votes follow the 1950 census, plus Alaska and Hawaii, newly admitted. DC could not vote until 1964.
// Nominations: 15 primaries (real dates); the other states chose delegates at state conventions (dates spread from
// March to June, game), and those delegates go uncommitted to the convention. Favorite-son slates (New Jersey,
// Florida, California) also go uncommitted. Delegates per state are game estimates in proportion to electoral
// votes; the totals (Democrats 1,521, 761 to win; Republicans 1,331, 666 to win) are real.
// Unpledged Democratic electors run as a third party: they carried Mississippi (8 votes). In Alabama, 6 of the 11
// Democratic electors were also unpledged and voted for Harry Byrd; the game counts Alabama for Kennedy.
// Candidate ratings, ideology, issue weights and appeal, and state leans are game estimates.
// lean: + favors Democrats, - favors Republicans, before home-state effects: the real Kennedy-Nixon margin, with the
// unpledged vote given back and the nominees' home pull removed, shifted 7 points toward Nixon.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1960,
  startDate: '1960-01-04',
  electionDay: '1960-11-08',
  conventions: { D: '1960-07-11', R: '1960-07-25' },
  houseControl: 'D',
  incumbentParty: 'R',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 761, R: 666 },
  thresholds: { D: 0, R: 0 },
  // Where uncommitted delegates lean at the convention (game): in 1960 the party leaders' delegations broke for
  // Kennedy after his primary wins, or for Johnson in the South.
  uncommittedIdeology: { D: -18, R: 20 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    uncommitted: 'Party leaders or a favorite son control the delegates, who go to the convention uncommitted and choose there.',
  },

  realNominees: { D: { name: 'John F. Kennedy', vp: 'Lyndon B. Johnson' }, R: { name: 'Richard Nixon', vp: 'Henry Cabot Lodge Jr.' } },
  realWinners: { AL: 'D', AK: 'R', AZ: 'R', AR: 'D', CA: 'R', CO: 'R', CT: 'D', DE: 'D', FL: 'R', GA: 'D', HI: 'D', ID: 'R', IL: 'D', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'D', ME: 'R', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'T', MO: 'D', MT: 'R', NE: 'R', NV: 'D', NH: 'R', NJ: 'D', NM: 'D', NY: 'D', NC: 'D', ND: 'R', OH: 'R', OK: 'R', OR: 'R', PA: 'D', RI: 'D', SC: 'D', SD: 'R', TN: 'R', TX: 'D', UT: 'R', VT: 'R', VA: 'R', WA: 'R', WV: 'D', WI: 'R', WY: 'R' },
  realElectoral: { D: 303, R: 219, T: 15 }, // the real electoral vote, including split and faithless electors
  historicalResult: 'In real life, John F. Kennedy beat Vice President Richard Nixon 303 to 219 electoral votes. He won the popular vote by about 113,000 votes out of 68 million, 49.7% to 49.6%. Fifteen electors voted for Senator Harry Byrd. Kennedy became the first Catholic president and, at 43, the youngest ever elected.',
  blurb: 'President Eisenhower cannot run again. His vice president, Richard Nixon, is the clear Republican choice. The Democrats have a crowd: Senator John F. Kennedy, young and Catholic, running in the primaries; Hubert Humphrey; Senate leader Lyndon Johnson and Stuart Symington, waiting for the convention; and Adlai Stevenson, who has lost twice.',

  // Issue weights and appeal are game estimates, based on the issues the campaigns fought over.
  issueSource: 'the 1960 campaigns (game estimates)',
  issues: [
    { id: 'coldwar', name: 'The Cold War', weight: 1.4, salience: { NE: 1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'missilegap', label: 'Close the missile gap: we are falling behind the Soviets', lean: -20, appeal: { D: 2, R: 0, general: 1.5 }, regions: { West: 0.5 } },
      { id: 'experience', label: 'Experience that stands up to Khrushchev', lean: 25, appeal: { D: 0, R: 2, general: 1.5 }, regions: { Midwest: 0.5 } } ] },
    { id: 'economy', name: 'The economy', weight: 1.2, salience: { NE: 1, South: 1, Midwest: 1.2, West: 1 }, options: [
      { id: 'getmoving', label: 'Get the country moving again: faster growth and new jobs', lean: -25, appeal: { D: 2, R: -0.5, general: 1.5 }, regions: { Midwest: 1, NE: 0.5 } },
      { id: 'prosperity', label: 'Keep the peace and prosperity of the Eisenhower years', lean: 25, appeal: { D: -0.5, R: 2, general: 1 }, regions: { West: 0.5 } } ] },
    { id: 'religion', name: 'A Catholic president?', weight: 0.9, salience: { NE: 0.8, South: 1.4, Midwest: 1.1, West: 1 }, options: [
      { id: 'separation', label: 'Faith is private: I believe in absolute separation of church and state', lean: -10, appeal: { D: 1.5, R: 0.5, general: 1 }, regions: { NE: 0.5 } },
      { id: 'silent', label: 'Say nothing about religion', lean: 10, appeal: { D: 0, R: 0.5, general: 0 }, regions: { South: 0.5 } } ] },
    { id: 'civilrights', name: 'Civil rights', weight: 0.8, salience: { NE: 1, South: 1.4, Midwest: 1, West: 0.9 }, options: [
      { id: 'strong', label: 'Strong federal action for civil rights', lean: -35, appeal: { D: 1, R: 0.5, general: 0.5 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'gradual', label: 'Move gradually and respect the states', lean: 30, appeal: { D: 0.5, R: 0, general: 0 }, regions: { South: 1.5 } } ] },
    { id: 'farm', name: 'Farms', weight: 0.5, salience: { NE: 0.7, South: 1, Midwest: 1.5, West: 1.1 }, options: [
      { id: 'supports', label: 'Raise farm price supports', lean: -20, appeal: { D: 1.5, R: 0, general: 0.5 }, regions: { Midwest: 1 } },
      { id: 'market', label: 'Let farmers sell freely on the market', lean: 30, appeal: { D: -0.5, R: 1.5, general: 0 }, regions: { West: 0.5 } } ] },
  ],

  debateQuestions: {
    coldwar: 'Who is better prepared to deal with Khrushchev?',
    economy: 'Is the American economy growing fast enough?',
    religion: 'Should a president\'s religion matter to voters?',
    civilrights: 'What should the next president do about civil rights?',
    farm: 'What would you do for America\'s farmers?',
  },

  candidates: [
    { id: 'kennedy60', stances: { coldwar: 'missilegap', economy: 'getmoving', religion: 'separation', civilrights: 'strong', farm: 'supports' }, name: 'John F. Kennedy', party: 'D', home: 'MA', title: 'U.S. Senator, Massachusetts', ideology: -20,
      ratings: { money: 85, charisma: 85, organization: 85, debate: 75 }, historicalExit: null },
    { id: 'humphrey60', stances: { coldwar: 'missilegap', economy: 'getmoving', religion: 'silent', civilrights: 'strong', farm: 'supports' }, name: 'Hubert Humphrey', party: 'D', home: 'MN', title: 'U.S. Senator, Minnesota', ideology: -45,
      ratings: { money: 25, charisma: 60, organization: 45, debate: 65 }, historicalExit: '1960-05-10' },
    { id: 'johnson60', stances: { coldwar: 'experience', economy: 'getmoving', religion: 'silent', civilrights: 'gradual', farm: 'supports' }, name: 'Lyndon B. Johnson', party: 'D', home: 'TX', title: 'Senate Majority Leader, Texas', ideology: -5, entryDate: '1960-07-05',
      ratings: { money: 60, charisma: 45, organization: 75, debate: 50 }, historicalExit: null },
    { id: 'symington', stances: { coldwar: 'missilegap', economy: 'getmoving', religion: 'silent', civilrights: 'strong', farm: 'supports' }, name: 'Stuart Symington', party: 'D', home: 'MO', title: 'U.S. Senator, Missouri', ideology: -15, entryDate: '1960-03-24',
      ratings: { money: 45, charisma: 45, organization: 40, debate: 45 }, historicalExit: null },
    { id: 'stevenson60', stances: { coldwar: 'experience', economy: 'getmoving', religion: 'silent', civilrights: 'strong', farm: 'supports' }, name: 'Adlai Stevenson', party: 'D', home: 'IL', title: 'Former Governor of Illinois and two-time nominee', ideology: -30,
      ratings: { money: 20, charisma: 55, organization: 20, debate: 65 }, historicalExit: null },
    { id: 'nixon60', stances: { coldwar: 'experience', economy: 'prosperity', religion: 'silent', civilrights: 'strong', farm: 'market' }, name: 'Richard Nixon', party: 'R', home: 'CA', title: 'Vice President of the United States', ideology: 15,
      ratings: { money: 85, charisma: 55, organization: 85, debate: 65 }, historicalExit: null },
    { id: 'rockefeller60', stances: { coldwar: 'missilegap', economy: 'getmoving', religion: 'silent', civilrights: 'strong', farm: 'supports' }, name: 'Nelson Rockefeller', party: 'R', home: 'NY', title: 'Governor of New York (what-if: he declined to run)', ideology: -10,
      ratings: { money: 90, charisma: 55, organization: 35, debate: 55 }, historicalExit: '1960-06-30' },
    { id: 'goldwater60', stances: { coldwar: 'experience', economy: 'prosperity', religion: 'silent', civilrights: 'gradual', farm: 'market' }, name: 'Barry Goldwater', party: 'R', home: 'AZ', title: 'U.S. Senator, Arizona', ideology: 65,
      ratings: { money: 25, charisma: 50, organization: 25, debate: 50 }, historicalExit: null },
  ],

  staff: [
    { id: 'rfk60', skill: 5, name: 'Robert F. Kennedy', role: 'manager', with: 'kennedy60' },
    { id: 'osorensen60', skill: 4, name: 'Ted Sorensen', role: 'press', with: 'kennedy60' },
    { id: 'lharris', skill: 4, name: 'Louis Harris', role: 'pollster', with: 'kennedy60' },
    { id: 'lobrien60', skill: 4, name: 'Larry O\'Brien', role: 'organizer', with: 'kennedy60' },
    { id: 'rfinch', skill: 4, name: 'Robert Finch', role: 'manager', with: 'nixon60' },
    { id: 'hrhaldeman', skill: 3, name: 'H. R. Haldeman', role: 'organizer', with: 'nixon60' },
    { id: 'hklein', skill: 3, name: 'Herb Klein', role: 'press', with: 'nixon60' },
    { id: 'g-manager1', skill: 3, name: 'A veteran party pro (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former newspaperman (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A survey researcher (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field director (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A small-donor fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'truman', name: 'Harry Truman', title: 'Former President', party: 'D', home: 'MO', weight: 5, ideology: -15, real: 'Backed Symington, then campaigned for Kennedy' },
    { id: 'eroosevelt', name: 'Eleanor Roosevelt', title: 'Former First Lady', party: 'D', home: 'NY', weight: 4, ideology: -45, real: 'Backed Stevenson at the convention, then Kennedy' },
    { id: 'sinatra', name: 'Frank Sinatra', title: 'Singer and actor', party: 'D', home: 'CA', weight: 3, ideology: -20, real: 'Campaigned and sang for Kennedy' },
    { id: 'ike', name: 'Dwight D. Eisenhower', title: 'President of the United States', party: 'R', home: 'PA', weight: 5, ideology: 15, real: 'Endorsed Nixon and campaigned for him in the final weeks' },
    { id: 'jrobinson', name: 'Jackie Robinson', title: 'Baseball star', party: 'R', home: 'NY', weight: 3, ideology: 0, real: 'Campaigned for Nixon' },
    { id: 'goldwaterE', name: 'Barry Goldwater', title: 'U.S. Senator, Arizona', party: 'R', home: 'AZ', weight: 3, ideology: 65, real: 'Withdrew his name at the convention and urged conservatives to back Nixon' },
  ],

  thirdParty: [
    { id: 'unpledged', name: 'Unpledged electors', title: 'Southern Democrats against Kennedy', home: 'MS', ideology: 60, carries: true,
      share: 0.01, byState: { LA: 20.99, MS: 38.99 }, draws: { D: 0.7, R: 0.3 },
      real: 'Carried Mississippi; with Alabama\'s unpledged electors and one Oklahoma elector, 15 electoral votes went to Harry Byrd',
      guide: 'Segregationist Democrats in Mississippi and Louisiana ran slates of electors pledged to no one. They carried Mississippi, and 15 electors voted for Senator Harry Byrd.',
      guideHurts: 'They pull mostly from the Democrat in the Deep South.' },
  ],

  independent: {
    ballotDeadline: '1960-09-15',
    candidates: [
      { id: 'zacherley', name: 'John Zacherle ("Zacherley")', title: 'TV horror host and rock-and-roll singer (ran in 1960, as a stunt)', home: 'NY', ideology: 0, baseShare: 24,
        stances: { coldwar: 'missilegap', economy: 'getmoving', religion: 'separation', civilrights: 'strong', farm: 'supports' },
        blurb: 'The "Cool Ghoul" of late-night horror movies, a teen idol with the novelty hit "Dinner with Drac." In 1960 he staged a mock presidential campaign to promote his move to a New York TV station. Here the teenagers\' favorite takes it all the way.',
        strengths: 'Strengths: famous with young viewers, funny, and owes no party anything. Weaknesses: most of his fans are too young to vote, and he has no organization at all.',
        realNote: 'He really staged a campaign in 1960, as a TV promotion. It never reached a ballot.',
        ratings: { money: 30, charisma: 85, organization: 10, debate: 50 } },
    ],
    vpShortlist: [
      { id: 'ind-gov60', debate: 55, name: 'A former governor who left his party (game)', home: 'OR', ideology: 0 },
      { id: 'ind-anchor60', debate: 60, name: 'A retired radio newsman (game)', home: 'NY', ideology: -5 },
      { id: 'ind-general60', debate: 45, name: 'A retired Army general (game)', home: 'TX', ideology: 15 },
    ],
  },

  guide: {
    delegateRules: 'Only 15 states held primaries in 1960. Party leaders picked most delegates at state conventions: they go to the convention uncommitted and choose there, which is why Johnson and Symington stayed out of the primaries. New Jersey, Florida and California ran favorite sons, whose delegates also go uncommitted. Democrats need 761; Republicans 666.',
    lateEntrants: 'Stuart Symington enters on March 24 and Lyndon Johnson on July 5, a week before the convention.',
    matching: 'There was no federal matching money in 1960.',
    spendingReal: 'no limit',
    debatesIntro: 'the Kennedy–Humphrey debate in West Virginia, and the first televised presidential debates in history: four Kennedy–Nixon debates from September 26 to October 21.',
    eventsSpan: '1960',
    whoseEvents: 'Play as Kennedy and you face your religion in West Virginia and Houston and a call to Coretta Scott King; play as Nixon and you face Eisenhower\'s "give me a week," a hospital bed and your 50-state pledge.',
    historyExample: 'Nixon refused TV makeup for the first debate and looked pale and tired; radio listeners thought he did fine.',
    realMoment: 'The first Kennedy–Nixon debate includes a choice that really happened about how Nixon looked on camera.',
    realMomentHurts: 'History says looks mattered.',
    historyRepeat: 'Humphrey can win West Virginia, Johnson can stop Kennedy at the convention, and Nixon can carry Illinois and Texas.',
    whoFirst: 'John F. Kennedy and Richard Nixon are the real nominees, and it is the closest race in the game. Zacherley (Independent) really ran, as a TV stunt.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  rules: {
    moneyScale: 1,
    primary: { matching: false },
    general: { privateFundraising: true },
    summary: [
      'There was no public money and no limit on how much anyone could give or spend.',
      'Kennedy\'s father paid for much of his primary campaign; opponents said he was buying West Virginia.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'lbjVp', debate: 50, name: 'Lyndon B. Johnson', home: 'TX', ideology: -5 },
      { id: 'symingtonVp', debate: 45, name: 'Stuart Symington', home: 'MO', ideology: -15 },
      { id: 'humphreyVp60', debate: 65, name: 'Hubert Humphrey', home: 'MN', ideology: -45 },
    ],
    R: [
      { id: 'lodge60', debate: 55, name: 'Henry Cabot Lodge Jr.', home: 'MA', ideology: -5 },
      { id: 'morton', debate: 50, name: 'Thruston Morton', home: 'KY', ideology: 15 },
      { id: 'rockefellerVp60', debate: 55, name: 'Nelson Rockefeller', home: 'NY', ideology: -10 },
    ],
  },

  states: [
    S('AL', 'Alabama', 11, 7, 'South'), S('AK', 'Alaska', 3, -7, 'West'), S('AZ', 'Arizona', 4, -16, 'West'),
    S('AR', 'Arkansas', 8, 0, 'South'), S('CA', 'California', 32, 0, 'West'), S('CO', 'Colorado', 6, -15, 'West'),
    S('CT', 'Connecticut', 8, -2, 'NE'), S('DE', 'Delaware', 3, -7, 'NE'), S('FL', 'Florida', 10, -10, 'South'),
    S('GA', 'Georgia', 12, 18, 'South'), S('HI', 'Hawaii', 3, -5, 'West'), S('ID', 'Idaho', 4, -13, 'West'),
    S('IL', 'Illinois', 27, -7, 'Midwest'), S('IN', 'Indiana', 13, -17, 'Midwest'), S('IA', 'Iowa', 10, -20, 'Midwest'),
    S('KS', 'Kansas', 8, -28, 'Midwest'), S('KY', 'Kentucky', 10, -14, 'South'), S('LA', 'Louisiana', 10, 23, 'South'),
    S('ME', 'Maine', 5, -23, 'NE'), S('MD', 'Maryland', 9, -2, 'NE'), S('MA', 'Massachusetts', 16, 6, 'NE'),
    S('MI', 'Michigan', 20, -5, 'Midwest'), S('MN', 'Minnesota', 11, -6, 'Midwest'), S('MS', 'Mississippi', 8, 20, 'South'),
    S('MO', 'Missouri', 13, -6, 'Midwest'), S('MT', 'Montana', 4, -8, 'West'), S('NE', 'Nebraska', 6, -31, 'Midwest'),
    S('NV', 'Nevada', 3, -3, 'West'), S('NH', 'New Hampshire', 4, -16, 'NE'), S('NJ', 'New Jersey', 16, -8, 'NE'),
    S('NM', 'New Mexico', 4, -4, 'West'), S('NY', 'New York', 45, -4, 'NE'), S('NC', 'North Carolina', 14, -3, 'South'),
    S('ND', 'North Dakota', 4, -18, 'Midwest'), S('OH', 'Ohio', 25, -14, 'Midwest'), S('OK', 'Oklahoma', 8, -25, 'South'),
    S('OR', 'Oregon', 6, -10, 'West'), S('PA', 'Pennsylvania', 32, -7, 'NE'), S('RI', 'Rhode Island', 4, 18, 'NE'),
    S('SC', 'South Carolina', 8, -5, 'South'), S('SD', 'South Dakota', 4, -23, 'Midwest'), S('TN', 'Tennessee', 11, -14, 'South'),
    S('TX', 'Texas', 24, -5, 'South'), S('UT', 'Utah', 4, -15, 'West'), S('VT', 'Vermont', 3, -26, 'NE'),
    S('VA', 'Virginia', 12, -12, 'South'), S('WA', 'Washington', 9, -7, 'West'), S('WV', 'West Virginia', 8, -2, 'South'),
    S('WI', 'Wisconsin', 12, -11, 'Midwest'), S('WY', 'Wyoming', 3, -15, 'West')
  ],

  calendar: [
    C('1960-03-01', 'AK', 'D', 8, 'caucus', 'uncommitted'), C('1960-03-05', 'GA', 'D', 34, 'caucus', 'uncommitted'), C('1960-03-06', 'AR', 'D', 23, 'caucus', 'uncommitted'),
    C('1960-03-08', 'NH', 'D', 11, 'primary'), C('1960-03-11', 'CO', 'D', 17, 'caucus', 'uncommitted'), C('1960-03-16', 'DE', 'D', 8, 'caucus', 'uncommitted'),
    C('1960-03-17', 'AL', 'D', 31, 'caucus', 'uncommitted'), C('1960-03-21', 'HI', 'D', 8, 'caucus', 'uncommitted'), C('1960-03-22', 'AZ', 'D', 11, 'caucus', 'uncommitted'),
    C('1960-03-27', 'CT', 'D', 23, 'caucus', 'uncommitted'), C('1960-04-03', 'MO', 'D', 37, 'caucus', 'uncommitted'), C('1960-04-04', 'KY', 'D', 28, 'caucus', 'uncommitted'),
    C('1960-04-05', 'WI', 'D', 34, 'primary'), C('1960-04-09', 'ME', 'D', 14, 'caucus', 'uncommitted'), C('1960-04-10', 'IA', 'D', 28, 'caucus', 'uncommitted'),
    C('1960-04-12', 'IL', 'D', 76, 'primary'), C('1960-04-14', 'MN', 'D', 31, 'caucus', 'uncommitted'), C('1960-04-15', 'KS', 'D', 23, 'caucus', 'uncommitted'),
    C('1960-04-19', 'NJ', 'D', 45, 'primary', 'uncommitted'), C('1960-04-20', 'LA', 'D', 28, 'caucus', 'uncommitted'), C('1960-04-25', 'MI', 'D', 57, 'caucus', 'uncommitted'),
    C('1960-04-26', 'ID', 'D', 11, 'caucus', 'uncommitted'), C('1960-04-26', 'MA', 'D', 45, 'primary'), C('1960-04-26', 'PA', 'D', 91, 'primary'),
    C('1960-05-02', 'NM', 'D', 11, 'caucus', 'uncommitted'), C('1960-05-03', 'IN', 'D', 37, 'primary'), C('1960-05-03', 'OH', 'D', 71, 'primary'),
    C('1960-05-07', 'NY', 'D', 127, 'caucus', 'uncommitted'), C('1960-05-08', 'MT', 'D', 11, 'caucus', 'uncommitted'), C('1960-05-10', 'NE', 'D', 17, 'primary'),
    C('1960-05-10', 'WV', 'D', 23, 'primary'), C('1960-05-12', 'RI', 'D', 11, 'caucus', 'uncommitted'), C('1960-05-13', 'ND', 'D', 11, 'caucus', 'uncommitted'),
    C('1960-05-17', 'MD', 'D', 25, 'primary'), C('1960-05-18', 'NV', 'D', 8, 'caucus', 'uncommitted'), C('1960-05-19', 'MS', 'D', 23, 'caucus', 'uncommitted'),
    C('1960-05-20', 'OR', 'D', 17, 'primary'), C('1960-05-23', 'OK', 'D', 23, 'caucus', 'uncommitted'), C('1960-05-24', 'FL', 'D', 28, 'primary', 'uncommitted'),
    C('1960-05-24', 'NC', 'D', 40, 'caucus', 'uncommitted'), C('1960-06-01', 'SC', 'D', 23, 'caucus', 'uncommitted'), C('1960-06-05', 'WY', 'D', 8, 'caucus', 'uncommitted'),
    C('1960-06-06', 'TX', 'D', 68, 'caucus', 'uncommitted'), C('1960-06-07', 'CA', 'D', 97, 'primary', 'uncommitted'), C('1960-06-07', 'SD', 'D', 11, 'primary'),
    C('1960-06-11', 'VA', 'D', 34, 'caucus', 'uncommitted'), C('1960-06-16', 'WA', 'D', 25, 'caucus', 'uncommitted'), C('1960-06-17', 'TN', 'D', 31, 'caucus', 'uncommitted'),
    C('1960-06-22', 'UT', 'D', 11, 'caucus', 'uncommitted'), C('1960-06-27', 'VT', 'D', 8, 'caucus', 'uncommitted'), C('1960-03-01', 'AK', 'R', 7, 'caucus', 'uncommitted'),
    C('1960-03-05', 'GA', 'R', 30, 'caucus', 'uncommitted'), C('1960-03-06', 'AR', 'R', 20, 'caucus', 'uncommitted'), C('1960-03-08', 'NH', 'R', 10, 'primary'),
    C('1960-03-11', 'CO', 'R', 15, 'caucus', 'uncommitted'), C('1960-03-16', 'DE', 'R', 7, 'caucus', 'uncommitted'), C('1960-03-17', 'AL', 'R', 27, 'caucus', 'uncommitted'),
    C('1960-03-21', 'HI', 'R', 7, 'caucus', 'uncommitted'), C('1960-03-22', 'AZ', 'R', 10, 'caucus', 'uncommitted'), C('1960-03-27', 'CT', 'R', 20, 'caucus', 'uncommitted'),
    C('1960-04-03', 'MO', 'R', 32, 'caucus', 'uncommitted'), C('1960-04-04', 'KY', 'R', 25, 'caucus', 'uncommitted'), C('1960-04-05', 'WI', 'R', 30, 'primary'),
    C('1960-04-09', 'ME', 'R', 12, 'caucus', 'uncommitted'), C('1960-04-10', 'IA', 'R', 25, 'caucus', 'uncommitted'), C('1960-04-12', 'IL', 'R', 67, 'primary'),
    C('1960-04-14', 'MN', 'R', 27, 'caucus', 'uncommitted'), C('1960-04-15', 'KS', 'R', 20, 'caucus', 'uncommitted'), C('1960-04-19', 'NJ', 'R', 40, 'primary'),
    C('1960-04-20', 'LA', 'R', 25, 'caucus', 'uncommitted'), C('1960-04-25', 'MI', 'R', 50, 'caucus', 'uncommitted'), C('1960-04-26', 'ID', 'R', 10, 'caucus', 'uncommitted'),
    C('1960-04-26', 'MA', 'R', 40, 'primary'), C('1960-04-26', 'PA', 'R', 79, 'primary'), C('1960-05-02', 'NM', 'R', 10, 'caucus', 'uncommitted'),
    C('1960-05-03', 'IN', 'R', 32, 'primary'), C('1960-05-03', 'OH', 'R', 62, 'primary'), C('1960-05-07', 'NY', 'R', 112, 'caucus', 'uncommitted'),
    C('1960-05-08', 'MT', 'R', 10, 'caucus', 'uncommitted'), C('1960-05-10', 'NE', 'R', 15, 'primary'), C('1960-05-10', 'WV', 'R', 20, 'primary'),
    C('1960-05-12', 'RI', 'R', 10, 'caucus', 'uncommitted'), C('1960-05-13', 'ND', 'R', 10, 'caucus', 'uncommitted'), C('1960-05-17', 'MD', 'R', 22, 'primary'),
    C('1960-05-18', 'NV', 'R', 7, 'caucus', 'uncommitted'), C('1960-05-19', 'MS', 'R', 20, 'caucus', 'uncommitted'), C('1960-05-20', 'OR', 'R', 15, 'primary'),
    C('1960-05-23', 'OK', 'R', 20, 'caucus', 'uncommitted'), C('1960-05-24', 'FL', 'R', 25, 'primary'), C('1960-05-24', 'NC', 'R', 35, 'caucus', 'uncommitted'),
    C('1960-06-01', 'SC', 'R', 20, 'caucus', 'uncommitted'), C('1960-06-05', 'WY', 'R', 7, 'caucus', 'uncommitted'), C('1960-06-06', 'TX', 'R', 59, 'caucus', 'uncommitted'),
    C('1960-06-07', 'CA', 'R', 79, 'primary'), C('1960-06-07', 'SD', 'R', 10, 'primary'), C('1960-06-11', 'VA', 'R', 30, 'caucus', 'uncommitted'),
    C('1960-06-16', 'WA', 'R', 22, 'caucus', 'uncommitted'), C('1960-06-17', 'TN', 'R', 27, 'caucus', 'uncommitted'), C('1960-06-22', 'UT', 'R', 10, 'caucus', 'uncommitted'),
    C('1960-06-27', 'VT', 'R', 7, 'caucus', 'uncommitted')
  ],

  debates: [
    { date: '1960-05-04', phase: 'primary', party: 'D', title: 'Kennedy–Humphrey debate, Charleston, West Virginia', topics: ['economy', 'religion', 'farm', 'coldwar'], participants: ['kennedy60', 'humphrey60'],
      note: 'Televised statewide six days before the West Virginia primary.' },
    { date: '1960-09-26', phase: 'general', title: 'First debate, Chicago (CBS)', topics: ['economy', 'farm', 'civilrights', 'coldwar'],
      note: 'The first televised presidential debate. About 70 million people watched.',
      traps: [{ who: 'nixon60', issue: 'economy', label: 'Turn down TV makeup and go on sweating, pale and underweight', points: -15,
        feedback: 'Nixon had just left the hospital and refused makeup. On TV he looked ill next to a tanned Kennedy. It really happened.' }] },
    { date: '1960-10-07', phase: 'general', title: 'Second debate, Washington (NBC)', topics: ['coldwar', 'civilrights', 'economy'] },
    { date: '1960-10-13', phase: 'general', title: 'Third debate, New York and Los Angeles (ABC)', topics: ['coldwar', 'economy', 'religion'],
      note: 'The candidates were 3,000 miles apart, on a split screen.' },
    { date: '1960-10-21', phase: 'general', title: 'Fourth debate, New York (ABC)', topics: ['coldwar', 'economy', 'farm'] },
  ],

  events: [
    { id: 'wv-religion', date: '1960-05-08', target: 'kennedy60', title: 'West Virginia',
      text: 'West Virginia is 95% Protestant, and voters keep asking whether a Catholic president would take orders from the Pope.',
      choices: [
        { label: 'Take it head on, in a statewide TV broadcast', effects: { momentum: 3, money: -400 } },
        { label: 'Stick to jobs and coal', effects: { momentum: -1 } },
      ],
      real: [{ who: 'kennedy60', choice: 0, text: 'Kennedy confronted the religion question on West Virginia TV and won the primary on May 10 with 61%. Humphrey dropped out that night.' }] },
    { id: 'give-week', date: '1960-08-24', target: 'nixon60', title: '"Give me a week"',
      text: 'At a press conference, President Eisenhower was asked for one major idea of yours he had adopted. "If you give me a week, I might think of one," he said.',
      choices: [
        { label: 'Laugh it off and say the president was joking', effects: { momentum: -2 } },
        { label: 'Ask Ike to campaign for you right away', effects: { momentum: 1, org: -1 } },
      ],
      real: [{ who: 'nixon60', choice: 0, text: 'Eisenhower said it on August 24, 1960. The Kennedy campaign used it in an ad. Ike did not campaign hard for Nixon until the final weeks.' }] },
    { id: 'knee', date: '1960-08-29', target: 'nixon60', title: 'A hospital bed',
      text: 'You banged your knee on a car door in North Carolina. It is infected, and doctors want you in the hospital for two weeks.',
      choices: [
        { label: 'Stay in the hospital, then campaign twice as hard to keep your 50-state pledge', effects: { momentum: -2, org: -2 } },
        { label: 'Leave early against doctors\' orders', effects: { momentum: -1 } },
      ],
      real: [{ who: 'nixon60', choice: 0, text: 'Nixon spent August 29 to September 9 in Walter Reed hospital, then pushed himself so hard he was worn out for the first debate.' }] },
    { id: 'houston', date: '1960-09-12', target: 'kennedy60', title: 'The Houston ministers',
      text: 'Hundreds of Protestant ministers in Houston want you to explain how your Catholic faith would affect your presidency.',
      choices: [
        { label: 'Go and say you believe in an America where the separation of church and state is absolute', effects: { momentum: 3 } },
        { label: 'Decline: your religion is not an issue', effects: { momentum: -2 } },
      ],
      real: [{ who: 'kennedy60', choice: 0, text: 'Kennedy spoke to the Greater Houston Ministerial Association on September 12, 1960, and took their questions. His campaign showed the film across the country.' }] },
    { id: 'king-call', date: '1960-10-26', target: 'kennedy60', title: 'Dr. King in jail',
      text: 'Dr. Martin Luther King Jr. has been sentenced to four months of hard labor in Georgia. His wife, Coretta, is pregnant and afraid for his life.',
      choices: [
        { label: 'Call Coretta Scott King to offer your support', effects: { momentum: 2, flag: 'king-call' } },
        { label: 'Stay out of it to protect your Southern support', effects: { momentum: -1 } },
      ],
      real: [{ who: 'kennedy60', choice: 0, text: 'Kennedy called Mrs. King; Robert Kennedy called the judge, and King was released. Black voters swung strongly to Kennedy.' }] },
    { id: 'fifty-states', date: '1960-11-05', target: 'nixon60', title: 'The 50-state pledge',
      text: 'You promised at your convention to campaign in all 50 states. You still have not been to Alaska, and the last weekend is here.',
      choices: [
        { label: 'Keep your word: fly to Alaska', effects: { momentum: -1 } },
        { label: 'Break the pledge and spend the weekend in Illinois and Texas', effects: { momentum: 1 } },
      ],
      real: [{ who: 'nixon60', choice: 0, text: 'Nixon flew to Alaska on the final weekend to keep his pledge. He won Alaska and lost Illinois and Texas by a combined 55,000 votes.' }] },

    // Zacherley's run (only when you play him).
    { id: 'zach-record', date: '1960-04-01', target: 'zacherley', title: 'A campaign record', game: true,
      text: 'Your record label wants to put out your campaign platform as an album.',
      choices: [
        { label: 'Record it: "Zacherley for President"', effects: { momentum: 2, money: 800 } },
        { label: 'Keep it off the radio and look serious', effects: { org: 2 } },
      ] },
    { id: 'zach-dance', date: '1960-06-15', target: 'zacherley', title: 'Bandstand', game: true,
      text: 'A teen dance show wants you on the air.',
      choices: [
        { label: 'Go on and dance', effects: { momentum: 2 } },
        { label: 'Talk issues with parents\' groups instead', effects: { org: 2, momentum: 1 } },
      ] },
  ],
};
