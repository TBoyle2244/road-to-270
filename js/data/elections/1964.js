// 1964 presidential election.
// Sources: Wikipedia "1964 United States presidential election" (state results), "1964 Republican Party presidential
// primaries", "1964 Republican National Convention" (delegates by state), "1964 Democratic Party presidential
// primaries", "Dizzy Gillespie 1964 presidential campaign". Electoral votes follow the 1960 census; 1964 was the first
// election in which the District of Columbia voted.
// Nominations: 16 primaries; the other states chose delegates at state conventions (dates spread from March to June,
// game). Favorite-son and unpledged primaries send uncommitted delegates. Republican delegates per state are real
// (Puerto Rico and the Virgin Islands, 8, left out; 655 of 1,308 was the real majority). Democratic counts are game
// estimates in proportion to electoral votes; 2,316 is the real total.
// Alabama: Johnson was not on the ballot; the unpledged Democratic electors' 30.6% is used as his vote.
// Candidate ratings, ideology, issue weights and appeal, and state leans are game estimates.
// lean: + favors Democrats, - favors Republicans, before home-state effects: the real Johnson-Goldwater margin with the
// nominees' home pull removed, shifted 32 points toward Goldwater.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1964,
  startDate: '1964-01-03',
  electionDay: '1964-11-03',
  conventions: { D: '1964-08-24', R: '1964-07-13' },
  houseControl: 'D',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 1159, R: 655 },
  thresholds: { D: 0, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'A favorite-son or unpledged slate: the delegates go uncommitted and choose at the convention.',
  },

  realNominees: { D: { name: 'Lyndon B. Johnson', vp: 'Hubert Humphrey' }, R: { name: 'Barry Goldwater', vp: 'William E. Miller' } },
  realWinners: { AL: 'R', AK: 'D', AZ: 'R', AR: 'D', CA: 'D', CO: 'D', CT: 'D', DE: 'D', DC: 'D', FL: 'D', GA: 'R', HI: 'D', ID: 'D', IL: 'D', IN: 'D', IA: 'D', KS: 'D', KY: 'D', LA: 'R', ME: 'D', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'R', MO: 'D', MT: 'D', NE: 'D', NV: 'D', NH: 'D', NJ: 'D', NM: 'D', NY: 'D', NC: 'D', ND: 'D', OH: 'D', OK: 'D', OR: 'D', PA: 'D', RI: 'D', SC: 'R', SD: 'D', TN: 'D', TX: 'D', UT: 'D', VT: 'D', VA: 'D', WA: 'D', WV: 'D', WI: 'D', WY: 'D' },
  historicalResult: 'In real life, President Johnson beat Barry Goldwater 486 to 52 electoral votes and 61.1% to 38.5%, the largest share of the popular vote since 1820. Goldwater carried only Arizona and five Deep South states, the first Republican to win them since Reconstruction.',
  blurb: 'Lyndon Johnson has been president for six weeks since John F. Kennedy was killed in Dallas. He wants a Great Society and a civil rights law. The Republicans are split between Nelson Rockefeller\'s moderates and the conservative movement behind Senator Barry Goldwater. George Wallace is testing Johnson in the Northern primaries.',

  // Issue weights and appeal are game estimates, based on the issues the campaigns fought over.
  issueSource: 'the 1964 campaigns (game estimates)',
  issues: [
    { id: 'civilrights', name: 'Civil rights', weight: 1.3, salience: { NE: 1, South: 1.5, Midwest: 1, West: 0.9 }, options: [
      { id: 'cra', label: 'Pass and enforce the Civil Rights Act', lean: -35, appeal: { D: 2, R: 0, general: 1 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'statesrights', label: 'Oppose the Civil Rights Act as federal overreach', lean: 45, appeal: { D: -1, R: 1, general: -0.5 }, regions: { South: 2.5 } } ] },
    { id: 'nuclear', name: 'War and peace', weight: 1.3, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'restraint', label: 'Peace through strength and restraint: the test-ban treaty, no wider war', lean: -25, appeal: { D: 2, R: -0.5, general: 2 }, regions: { NE: 0.5 } },
      { id: 'victory', label: 'Victory over communism: let commanders use every weapon', lean: 40, appeal: { D: -1.5, R: 1.5, general: -1 }, regions: { South: 0.5, West: 0.5 } } ] },
    { id: 'greatsociety', name: 'The Great Society', weight: 1, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'warpoverty', label: 'A war on poverty and health care for the elderly', lean: -35, appeal: { D: 2.5, R: -1, general: 1 }, regions: { NE: 1 } },
      { id: 'limited', label: 'Cut the federal government down to size', lean: 40, appeal: { D: -1, R: 2, general: 0 }, regions: { West: 1, South: 0.5 } } ] },
    { id: 'socialsecurity', name: 'Social Security', weight: 0.7, salience: { NE: 1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'protect', label: 'Protect Social Security as it is', lean: -15, appeal: { D: 1.5, R: 0.5, general: 1.5 }, regions: { Midwest: 0.5 } },
      { id: 'voluntary', label: 'Make Social Security voluntary', lean: 45, appeal: { D: -1.5, R: 0.5, general: -1.5 }, regions: { West: 0.5 } } ] },
    { id: 'vietnam', name: 'Vietnam', weight: 0.5, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'advisers', label: 'Help South Vietnam, but no American ground war', lean: -15, appeal: { D: 1.5, R: 0, general: 1 }, regions: {} },
      { id: 'escalate', label: 'Bomb North Vietnam and win the war', lean: 35, appeal: { D: -0.5, R: 1.5, general: 0 }, regions: { South: 0.5 } } ] },
  ],

  debateQuestions: {
    civilrights: 'Should the federal government force an end to segregation?',
    nuclear: 'Can Americans trust you with the bomb?',
    greatsociety: 'Should Washington fight a war on poverty?',
    socialsecurity: 'What would you do with Social Security?',
    vietnam: 'How far would you go to defend South Vietnam?',
  },

  candidates: [
    { id: 'johnson64', stances: { civilrights: 'cra', nuclear: 'restraint', greatsociety: 'warpoverty', socialsecurity: 'protect', vietnam: 'advisers' }, name: 'Lyndon B. Johnson', party: 'D', home: 'TX', title: 'President of the United States', ideology: -25, incumbent: true,
      ratings: { money: 90, charisma: 60, organization: 95, debate: 50 }, historicalExit: null },
    { id: 'wallace64', stances: { civilrights: 'statesrights', nuclear: 'victory', greatsociety: 'limited', socialsecurity: 'protect', vietnam: 'escalate' }, name: 'George Wallace', party: 'D', home: 'AL', title: 'Governor of Alabama', ideology: 55, entryDate: '1964-03-06',
      ratings: { money: 30, charisma: 65, organization: 25, debate: 55 }, historicalExit: '1964-07-19' },
    { id: 'goldwater', stances: { civilrights: 'statesrights', nuclear: 'victory', greatsociety: 'limited', socialsecurity: 'voluntary', vietnam: 'escalate' }, name: 'Barry Goldwater', party: 'R', home: 'AZ', title: 'U.S. Senator, Arizona', ideology: 70,
      ratings: { money: 70, charisma: 60, organization: 90, debate: 50 }, historicalExit: null },
    { id: 'rockefeller64', stances: { civilrights: 'cra', nuclear: 'restraint', greatsociety: 'limited', socialsecurity: 'protect', vietnam: 'advisers' }, name: 'Nelson Rockefeller', party: 'R', home: 'NY', title: 'Governor of New York', ideology: -10,
      ratings: { money: 95, charisma: 50, organization: 60, debate: 55 }, historicalExit: '1964-06-15' },
    { id: 'lodge', stances: { civilrights: 'cra', nuclear: 'restraint', greatsociety: 'limited', socialsecurity: 'protect', vietnam: 'advisers' }, name: 'Henry Cabot Lodge Jr.', party: 'R', home: 'MA', title: 'Ambassador to South Vietnam', ideology: -10,
      ratings: { money: 40, charisma: 55, organization: 25, debate: 50 }, historicalExit: '1964-06-12' },
    { id: 'scranton', stances: { civilrights: 'cra', nuclear: 'restraint', greatsociety: 'limited', socialsecurity: 'protect', vietnam: 'advisers' }, name: 'William Scranton', party: 'R', home: 'PA', title: 'Governor of Pennsylvania', ideology: -5, entryDate: '1964-06-12',
      ratings: { money: 60, charisma: 55, organization: 45, debate: 55 }, historicalExit: null },
    { id: 'mcsmith', stances: { civilrights: 'cra', nuclear: 'restraint', greatsociety: 'limited', socialsecurity: 'protect', vietnam: 'advisers' }, name: 'Margaret Chase Smith', party: 'R', home: 'ME', title: 'U.S. Senator, Maine', ideology: 5, entryDate: '1964-01-27',
      ratings: { money: 10, charisma: 45, organization: 15, debate: 50 }, historicalExit: null },
  ],

  staff: [
    { id: 'dkitchel', skill: 3, name: 'Denison Kitchel', role: 'manager', with: 'goldwater' },
    { id: 'cwhite', skill: 5, name: 'F. Clifton White', role: 'organizer', with: 'goldwater' },
    { id: 'bmoyers', skill: 4, name: 'Bill Moyers', role: 'press', with: 'johnson64' },
    { id: 'lobrien64', skill: 5, name: 'Larry O\'Brien', role: 'organizer', with: 'johnson64' },
    { id: 'ddb', skill: 5, name: 'Doyle Dane Bernbach (ad agency)', role: 'admaker', with: 'johnson64' },
    { id: 'g-manager1', skill: 3, name: 'A veteran party pro (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young conservative activist (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former wire-service reporter (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A survey researcher (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field director (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A direct-mail fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'meany64', name: 'George Meany', title: 'President of the AFL-CIO', party: 'D', home: 'NY', weight: 4, ideology: -15, real: 'The AFL-CIO backed Johnson' },
    { id: 'rfk64', name: 'Robert F. Kennedy', title: 'Attorney General', party: 'D', home: 'NY', weight: 4, ideology: -35, real: 'Backed Johnson and ran for the Senate in New York' },
    { id: 'hford', name: 'Henry Ford II', title: 'Head of Ford Motor Company', party: 'D', home: 'MI', weight: 3, ideology: 0, real: 'Led business leaders for Johnson' },
    { id: 'nixon64', name: 'Richard Nixon', title: 'Former Vice President', party: 'R', home: 'NY', weight: 4, ideology: 25, real: 'Introduced Goldwater at the convention and campaigned for him' },
    { id: 'thurmond64', name: 'Strom Thurmond', title: 'U.S. Senator, South Carolina', party: 'R', home: 'SC', weight: 4, ideology: 75, real: 'Left the Democrats for the Republicans on September 16, 1964, to back Goldwater' },
    { id: 'eisenhower64', name: 'Dwight D. Eisenhower', title: 'Former President', party: 'R', home: 'KS', weight: 5, ideology: 20, real: 'Stayed neutral in the primaries, then backed Goldwater' },
  ],

  independent: {
    ballotDeadline: '1964-09-15',
    candidates: [
      { id: 'gillespie', name: 'Dizzy Gillespie', title: 'Jazz trumpeter (ran in 1964)', home: 'NJ', ideology: -40, baseShare: 24,
        stances: { civilrights: 'cra', nuclear: 'restraint', greatsociety: 'warpoverty', socialsecurity: 'protect', vietnam: 'advisers' },
        blurb: 'The bebop trumpet star really ran as a write-in in 1964. He promised to rename the White House the Blues House, with Duke Ellington as Secretary of State and Miles Davis running the CIA, and his campaign pushed for civil rights and an end to the war. Here it catches fire.',
        strengths: 'Strengths: world fame, wit and a following among young people and civil rights supporters. Weaknesses: no party, no organization, and no ballot lines.',
        realNote: 'He really ran as a write-in candidate. His votes were not counted officially.',
        ratings: { money: 30, charisma: 85, organization: 10, debate: 50 } },
    ],
    vpShortlist: [
      { id: 'ind-gov64', debate: 55, name: 'A former governor who left his party (game)', home: 'OR', ideology: 0 },
      { id: 'ind-minister64', debate: 60, name: 'A civil rights minister (game)', home: 'GA', ideology: -40 },
      { id: 'ind-anchor64', debate: 55, name: 'A retired network newsman (game)', home: 'NY', ideology: -5 },
    ],
  },

  guide: {
    delegateRules: '16 states held primaries in 1964; the rest chose delegates at state conventions, where Goldwater\'s organization was strongest. California was winner-take-all, and favorite-son or unpledged slates (Ohio, Florida and others) send uncommitted delegates who choose at the convention. Democrats need 1,159; Republicans 655.',
    lateEntrants: 'Margaret Chase Smith enters on January 27; George Wallace in March; William Scranton on June 12, after Rockefeller loses California.',
    matching: 'There was no federal matching money in 1964.',
    spendingReal: 'no limit',
    debatesIntro: 'no debates. Johnson, far ahead, turned them down.',
    eventsSpan: '1964',
    whoseEvents: 'Play as Johnson and you face the Civil Rights Act, the Gulf of Tonkin, the Daisy ad and Akron; play as Goldwater and you face Social Security, the civil rights vote, "extremism" and an actor\'s TV speech; play as Rockefeller, Lodge or Wallace and you face their real moments.',
    historyExample: 'Goldwater said in New Hampshire that Social Security should be voluntary, and Johnson never let voters forget it.',
    historyRepeat: 'Rockefeller can hold California, Scranton can rally the moderates in time, and Goldwater can keep it closer than 486 to 52.',
    whoFirst: 'Lyndon Johnson and Barry Goldwater are the real nominees. Johnson is a heavy favorite. Dizzy Gillespie (Independent) really ran, as a write-in.',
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
      'There was no public money and no limit on how much anyone could give or spend.',
      'Goldwater\'s campaign raised money from over a million small donors, many by direct mail, a first for a presidential campaign.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'humphrey64', debate: 65, name: 'Hubert Humphrey', home: 'MN', ideology: -35 },
      { id: 'emccarthy64', debate: 55, name: 'Eugene McCarthy', home: 'MN', ideology: -40 },
      { id: 'tdodd', debate: 50, name: 'Thomas Dodd', home: 'CT', ideology: -15 },
    ],
    R: [
      { id: 'wmiller', debate: 55, name: 'William E. Miller', home: 'NY', ideology: 50 },
      { id: 'scrantonVp', debate: 55, name: 'William Scranton', home: 'PA', ideology: -5 },
      { id: 'judd', debate: 55, name: 'Walter Judd', home: 'MN', ideology: 40 },
    ],
  },

  states: [
    S('AL', 'Alabama', 10, -77, 'South'), S('AK', 'Alaska', 3, 2, 'West'), S('AZ', 'Arizona', 5, -25, 'West'),
    S('AR', 'Arkansas', 6, -25, 'South'), S('CA', 'California', 40, -12, 'West'), S('CO', 'Colorado', 6, -7, 'West'),
    S('CT', 'Connecticut', 8, 4, 'NE'), S('DE', 'Delaware', 3, -10, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 14, -36, 'South'), S('GA', 'Georgia', 12, -46, 'South'), S('HI', 'Hawaii', 4, 28, 'West'),
    S('ID', 'Idaho', 4, -28, 'West'), S('IL', 'Illinois', 26, -13, 'Midwest'), S('IN', 'Indiana', 13, -20, 'Midwest'),
    S('IA', 'Iowa', 9, -8, 'Midwest'), S('KS', 'Kansas', 7, -23, 'Midwest'), S('KY', 'Kentucky', 9, -10, 'South'),
    S('LA', 'Louisiana', 10, -52, 'South'), S('ME', 'Maine', 4, 6, 'NE'), S('MD', 'Maryland', 10, -1, 'NE'),
    S('MA', 'Massachusetts', 14, 21, 'NE'), S('MI', 'Michigan', 21, 2, 'Midwest'), S('MN', 'Minnesota', 10, -4, 'Midwest'),
    S('MS', 'Mississippi', 7, -95, 'South'), S('MO', 'Missouri', 12, -4, 'Midwest'), S('MT', 'Montana', 4, -12, 'West'),
    S('NE', 'Nebraska', 5, -27, 'Midwest'), S('NV', 'Nevada', 3, -13, 'West'), S('NH', 'New Hampshire', 4, -4, 'NE'),
    S('NJ', 'New Jersey', 17, 0, 'NE'), S('NM', 'New Mexico', 4, -11, 'West'), S('NY', 'New York', 43, 5, 'NE'),
    S('NC', 'North Carolina', 13, -26, 'South'), S('ND', 'North Dakota', 4, -16, 'Midwest'), S('OH', 'Ohio', 26, -6, 'Midwest'),
    S('OK', 'Oklahoma', 8, -26, 'South'), S('OR', 'Oregon', 6, -2, 'West'), S('PA', 'Pennsylvania', 29, -2, 'NE'),
    S('RI', 'Rhode Island', 4, 30, 'NE'), S('SC', 'South Carolina', 8, -56, 'South'), S('SD', 'South Dakota', 4, -21, 'Midwest'),
    S('TN', 'Tennessee', 11, -27, 'South'), S('TX', 'Texas', 25, -13, 'South'), S('UT', 'Utah', 4, -20, 'West'),
    S('VT', 'Vermont', 3, 1, 'NE'), S('VA', 'Virginia', 12, -31, 'South'), S('WA', 'Washington', 9, -5, 'West'),
    S('WV', 'West Virginia', 7, -2, 'South'), S('WI', 'Wisconsin', 12, -8, 'Midwest'), S('WY', 'Wyoming', 3, -17, 'West')
  ],

  calendar: [
    C('1964-03-01', 'AK', 'D', 13, 'caucus'), C('1964-03-05', 'GA', 'D', 52, 'caucus'), C('1964-03-06', 'AR', 'D', 26, 'caucus'),
    C('1964-03-10', 'NH', 'D', 17, 'primary'), C('1964-03-11', 'CO', 'D', 26, 'caucus'), C('1964-03-16', 'DE', 'D', 13, 'caucus'),
    C('1964-03-17', 'AL', 'D', 43, 'caucus'), C('1964-03-21', 'HI', 'D', 17, 'caucus'), C('1964-03-22', 'AZ', 'D', 22, 'caucus'),
    C('1964-03-27', 'CT', 'D', 34, 'caucus'), C('1964-04-03', 'MO', 'D', 52, 'caucus'), C('1964-04-04', 'KY', 'D', 39, 'caucus'),
    C('1964-04-07', 'WI', 'D', 52, 'primary'), C('1964-04-09', 'ME', 'D', 17, 'caucus'), C('1964-04-10', 'IA', 'D', 39, 'caucus'),
    C('1964-04-14', 'IL', 'D', 112, 'primary'), C('1964-04-14', 'MN', 'D', 43, 'caucus'), C('1964-04-15', 'KS', 'D', 30, 'caucus'),
    C('1964-04-20', 'LA', 'D', 43, 'caucus'), C('1964-04-21', 'NJ', 'D', 73, 'primary', 'uncommitted'), C('1964-04-25', 'MI', 'D', 90, 'caucus'),
    C('1964-04-26', 'ID', 'D', 17, 'caucus'), C('1964-04-28', 'MA', 'D', 60, 'primary'), C('1964-04-28', 'PA', 'D', 125, 'primary'),
    C('1964-05-02', 'NM', 'D', 17, 'caucus'), C('1964-05-05', 'DC', 'D', 13, 'primary'), C('1964-05-05', 'IN', 'D', 56, 'primary'),
    C('1964-05-05', 'OH', 'D', 112, 'primary', 'uncommitted'), C('1964-05-07', 'NY', 'D', 185, 'caucus'), C('1964-05-08', 'MT', 'D', 17, 'caucus'),
    C('1964-05-12', 'NE', 'D', 22, 'primary'), C('1964-05-12', 'RI', 'D', 17, 'caucus'), C('1964-05-12', 'WV', 'D', 30, 'primary'),
    C('1964-05-13', 'ND', 'D', 17, 'caucus'), C('1964-05-15', 'OR', 'D', 26, 'primary'), C('1964-05-18', 'NV', 'D', 13, 'caucus'),
    C('1964-05-19', 'MD', 'D', 43, 'primary'), C('1964-05-19', 'MS', 'D', 30, 'caucus'), C('1964-05-23', 'OK', 'D', 34, 'caucus'),
    C('1964-05-24', 'NC', 'D', 56, 'caucus'), C('1964-05-26', 'FL', 'D', 60, 'primary', 'uncommitted'), C('1964-06-01', 'SC', 'D', 34, 'caucus'),
    C('1964-06-02', 'CA', 'D', 173, 'primary', 'uncommitted'), C('1964-06-02', 'SD', 'D', 17, 'primary'), C('1964-06-05', 'WY', 'D', 13, 'caucus'),
    C('1964-06-06', 'TX', 'D', 108, 'caucus'), C('1964-06-11', 'VA', 'D', 52, 'caucus'), C('1964-06-16', 'WA', 'D', 39, 'caucus'),
    C('1964-06-17', 'TN', 'D', 47, 'caucus'), C('1964-06-22', 'UT', 'D', 17, 'caucus'), C('1964-06-27', 'VT', 'D', 13, 'caucus'),
    C('1964-03-01', 'AK', 'R', 12, 'caucus'), C('1964-03-05', 'DE', 'R', 12, 'caucus'), C('1964-03-06', 'AR', 'R', 12, 'caucus'),
    C('1964-03-10', 'NH', 'R', 14, 'primary'), C('1964-03-11', 'CO', 'R', 18, 'caucus'), C('1964-03-16', 'DC', 'R', 9, 'caucus'),
    C('1964-03-17', 'AL', 'R', 20, 'caucus'), C('1964-03-21', 'GA', 'R', 24, 'caucus'), C('1964-03-22', 'AZ', 'R', 16, 'caucus'),
    C('1964-03-27', 'CT', 'R', 16, 'caucus'), C('1964-04-03', 'MN', 'R', 26, 'caucus'), C('1964-04-04', 'KS', 'R', 20, 'caucus'),
    C('1964-04-09', 'LA', 'R', 20, 'caucus'), C('1964-04-10', 'HI', 'R', 8, 'caucus'), C('1964-04-14', 'IL', 'R', 58, 'primary'),
    C('1964-04-14', 'MI', 'R', 48, 'caucus'), C('1964-04-15', 'ID', 'R', 14, 'caucus'), C('1964-04-20', 'KY', 'R', 24, 'caucus'),
    C('1964-04-21', 'NJ', 'R', 40, 'primary'), C('1964-04-25', 'ME', 'R', 14, 'caucus'), C('1964-04-26', 'IA', 'R', 24, 'caucus'),
    C('1964-04-28', 'MA', 'R', 34, 'primary'), C('1964-04-28', 'PA', 'R', 64, 'primary'), C('1964-05-02', 'ND', 'R', 14, 'caucus'),
    C('1964-05-02', 'TX', 'R', 56, 'primary'), C('1964-05-05', 'IN', 'R', 32, 'primary'), C('1964-05-05', 'OH', 'R', 58, 'primary', 'uncommitted'),
    C('1964-05-07', 'NV', 'R', 6, 'caucus'), C('1964-05-08', 'MS', 'R', 13, 'caucus'), C('1964-05-12', 'NE', 'R', 16, 'primary'),
    C('1964-05-12', 'OK', 'R', 22, 'caucus'), C('1964-05-12', 'WV', 'R', 14, 'primary'), C('1964-05-13', 'NC', 'R', 26, 'caucus'),
    C('1964-05-15', 'OR', 'R', 18, 'primary'), C('1964-05-18', 'NM', 'R', 14, 'caucus'), C('1964-05-19', 'MD', 'R', 20, 'primary', 'uncommitted'),
    C('1964-05-19', 'MO', 'R', 24, 'caucus'), C('1964-05-23', 'NY', 'R', 92, 'caucus'), C('1964-05-24', 'MT', 'R', 14, 'caucus'),
    C('1964-05-26', 'FL', 'R', 34, 'primary', 'uncommitted'), C('1964-06-01', 'RI', 'R', 14, 'caucus'), C('1964-06-02', 'CA', 'R', 86, 'primary', 'wta'),
    C('1964-06-02', 'SD', 'R', 14, 'primary', 'uncommitted'), C('1964-06-05', 'WI', 'R', 30, 'caucus'), C('1964-06-06', 'TN', 'R', 28, 'caucus'),
    C('1964-06-11', 'VA', 'R', 30, 'caucus'), C('1964-06-16', 'WA', 'R', 24, 'caucus'), C('1964-06-17', 'SC', 'R', 16, 'caucus'),
    C('1964-06-21', 'WY', 'R', 12, 'caucus'), C('1964-06-22', 'UT', 'R', 14, 'caucus'), C('1964-06-27', 'VT', 'R', 12, 'caucus')
  ],

  debates: [],

  events: [
    { id: 'ss-voluntary', date: '1964-01-07', target: 'goldwater', title: 'Social Security',
      text: 'At a New Hampshire stop, someone asks what you would do about Social Security.',
      choices: [
        { label: 'Say it should be made voluntary', effects: { momentum: -3, flag: 'voluntary' } },
        { label: 'Promise to protect it', effects: { momentum: 1 } },
      ],
      real: [{ who: 'goldwater', choice: 0, text: 'Goldwater suggested in New Hampshire in January 1964 that Social Security be made voluntary. Opponents used it against him all year.' }] },
    { id: 'saigon', date: '1964-03-10', target: 'lodge', title: 'A write-in from Saigon',
      text: 'Volunteers are writing your name in on the New Hampshire ballot while you serve as ambassador in Saigon.',
      choices: [
        { label: 'Stay at your post and say nothing', effects: { momentum: 3 } },
        { label: 'Fly home to campaign', effects: { momentum: 1, org: 3 } },
      ],
      real: [{ who: 'lodge', choice: 0, text: 'Lodge never left Saigon and won New Hampshire as a write-in on March 10, 1964, with 35.5%.' }] },
    { id: 'wisconsin', date: '1964-04-07', target: 'wallace64', title: 'Wisconsin',
      text: 'You are running in a Northern state for the first time, against the governor standing in for President Johnson.',
      choices: [
        { label: 'Campaign on states\' rights and fear of the civil rights bill', effects: { momentum: 3 } },
        { label: 'Talk about taxes and spending instead', effects: { momentum: 1 } },
      ],
      real: [{ who: 'wallace64', choice: 0, text: 'Wallace won 34% in Wisconsin, then 30% in Indiana and 43% in Maryland, shocking Democratic leaders.' }] },
    { id: 'baby', date: '1964-05-30', target: 'rockefeller64', title: 'A new son',
      text: 'Your second wife has just given birth, three days before the California primary. Your divorce and remarriage are back in the news.',
      choices: [
        { label: 'Fly home to be with your family', effects: { momentum: -2 } },
        { label: 'Stay on the trail in California', effects: { momentum: -1, org: 1 } },
      ],
      real: [{ who: 'rockefeller64', choice: 0, text: 'Nelson Rockefeller Jr. was born May 30, 1964. Rockefeller lost California to Goldwater on June 2, 51.6% to 48.4%.' }] },
    { id: 'cra-vote', date: '1964-06-19', target: 'goldwater', title: 'The civil rights vote',
      text: 'The Senate is about to pass the Civil Rights Act. You think parts of it are unconstitutional.',
      choices: [
        { label: 'Vote no', effects: { momentum: -1, flag: 'no-cra' } },
        { label: 'Vote yes with most Republicans', effects: { momentum: 1, org: -3 } },
      ],
      real: [{ who: 'goldwater', choice: 0, text: 'Goldwater voted against the Civil Rights Act on June 19, 1964. He lost the Black vote overwhelmingly and carried five Deep South states.' }] },
    { id: 'cra-sign', date: '1964-07-02', target: 'johnson64', title: 'The Civil Rights Act',
      text: 'The Civil Rights Act is on your desk. Southern Democrats warn it will cost the party the South.',
      choices: [
        { label: 'Sign it on national TV', effects: { momentum: 2, flag: 'cra' } },
        { label: 'Sign it quietly', effects: { momentum: 1 } },
      ],
      real: [{ who: 'johnson64', choice: 0, text: 'Johnson signed the Civil Rights Act on July 2, 1964, in a televised ceremony. Five Deep South states voted Republican that fall.' }] },
    { id: 'extremism', date: '1964-07-16', target: 'goldwater', title: 'Your acceptance speech',
      text: 'Moderates booed and walked out of your convention. Your speechwriter has a line for the critics.',
      choices: [
        { label: '"Extremism in the defense of liberty is no vice"', effects: { momentum: -2 } },
        { label: 'Reach out to the moderates', effects: { momentum: 1, org: -2 } },
      ],
      real: [{ who: 'goldwater', choice: 0, text: 'Goldwater said it on July 16, 1964. Many moderate Republicans never came back.' }] },
    { id: 'tonkin', date: '1964-08-04', target: 'johnson64', title: 'The Gulf of Tonkin',
      text: 'The Navy reports North Vietnamese attacks on American destroyers.',
      choices: [
        { label: 'Order air strikes and ask Congress for broad war powers', effects: { momentum: 2 } },
        { label: 'Wait for the facts', effects: { momentum: -1 } },
      ],
      real: [{ who: 'johnson64', choice: 0, text: 'Johnson ordered strikes, and Congress passed the Gulf of Tonkin Resolution on August 7. The second attack probably never happened.' }] },
    { id: 'daisy', date: '1964-09-07', target: 'johnson64', title: 'The Daisy ad',
      text: 'Your ad agency has made a commercial: a girl counts daisy petals, then a nuclear countdown. It never names your opponent.',
      choices: [
        { label: 'Run it', effects: { momentum: 2, money: -300 } },
        { label: 'Too much: pull it', effects: {} },
      ],
      real: [{ who: 'johnson64', choice: 0, text: 'The ad ran once, on September 7, 1964. The outcry made it news for days, and newscasts replayed it for free.' }] },
    { id: 'akron', date: '1964-10-21', target: 'johnson64', title: 'Akron',
      text: 'Goldwater says you are soft on communism in Vietnam.',
      choices: [
        { label: 'Promise not to send American boys to fight an Asian war', effects: { momentum: 1 } },
        { label: 'Say you will do whatever it takes', effects: { momentum: -1 } },
      ],
      real: [{ who: 'johnson64', choice: 0, text: 'Johnson said in Akron that "we are not about to send American boys nine or ten thousand miles away from home to do what Asian boys ought to be doing for themselves." By 1968 there were over 500,000 in Vietnam.' }] },
    { id: 'time-choosing', date: '1964-10-27', target: 'goldwater', title: 'An actor\'s speech',
      text: 'A former Hollywood actor, Ronald Reagan, wants to give a 30-minute TV speech for you.',
      choices: [
        { label: 'Put him on the air', effects: { momentum: 1, money: 1500 } },
        { label: 'Spend the airtime on your own speech', effects: {} },
      ],
      real: [{ who: 'goldwater', choice: 0, text: 'Reagan\'s "A Time for Choosing" aired October 27, 1964, and raised about $1 million for the campaign. It launched his own political career.' }] },

    // Dizzy Gillespie's run (only when you play him).
    { id: 'dizzy-cabinet', date: '1964-03-20', target: 'gillespie', title: 'Your cabinet', game: true,
      text: 'Reporters want to know who would serve in a Gillespie administration.',
      choices: [
        { label: 'Name your jazz friends: Duke Ellington at State, Miles Davis at the CIA', effects: { momentum: 3 } },
        { label: 'Name serious civil rights leaders', effects: { org: 3, momentum: 1 } },
      ] },
    { id: 'dizzy-tour', date: '1964-06-15', target: 'gillespie', title: 'A campaign tour', game: true,
      text: 'You can turn your summer concert tour into campaign rallies.',
      choices: [
        { label: 'Play every rally', effects: { momentum: 2, money: 800 } },
        { label: 'Take a break from music to campaign full time', effects: { org: 3 } },
      ] },
  ],
};
