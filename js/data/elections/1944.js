// 1944 presidential election.
// Sources: Wikipedia "1944 United States presidential election" (state results), "1944 Republican Party presidential
// primaries", "1944 Democratic National Convention" (the vice-presidential fight), "Fala speech", "Texas Regulars".
// Electoral votes follow the 1940 census: 48 states, 531 votes, 266 to win.
// Nominations: Roosevelt was unopposed in the primaries, and most Republican delegates were picked by party leaders,
// so every contest here is a state convention (game dates) sending uncommitted delegates, except the Wisconsin
// Republican primary of April 4 that ended Wendell Willkie's campaign. Delegates per state are game estimates in
// proportion to electoral votes; the totals are real (Democrats 1,176, 589 to win; Republicans 1,059, 530 to win).
// The Texas Regulars, anti-Roosevelt Democrats, ran unpledged electors in Texas and South Carolina.
// Radio era: ads are radio ads. Candidate ratings, ideology, issue weights and appeal, and state leans are game estimates.
// lean: + favors Democrats, - favors Republicans: the real Roosevelt-Dewey margin (both were New Yorkers, so their home
// pulls cancel), with the Texas Regulars' vote given back, shifted 9 points toward Dewey.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1944,
  startDate: '1944-01-03',
  electionDay: '1944-11-07',
  conventions: { D: '1944-07-19', R: '1944-06-26' },
  houseControl: 'D',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 589, R: 530 },
  thresholds: { D: 0, R: 0 },
  uncommittedIdeology: { D: -30, R: 5 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    uncommitted: 'Party leaders or a favorite son control the delegates, who go to the convention uncommitted and choose there.',
  },

  realNominees: { D: { name: 'Franklin D. Roosevelt', vp: 'Harry Truman' }, R: { name: 'Thomas Dewey', vp: 'John Bricker' } },
  realWinners: { AL: 'D', AZ: 'D', AR: 'D', CA: 'D', CO: 'R', CT: 'D', DE: 'D', FL: 'D', GA: 'D', ID: 'D', IL: 'D', IN: 'R', IA: 'R', KS: 'R', KY: 'D', LA: 'D', ME: 'R', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'D', MO: 'D', MT: 'D', NE: 'R', NV: 'D', NH: 'D', NJ: 'D', NM: 'D', NY: 'D', NC: 'D', ND: 'R', OH: 'R', OK: 'D', OR: 'D', PA: 'D', RI: 'D', SC: 'D', SD: 'R', TN: 'D', TX: 'D', UT: 'D', VT: 'R', VA: 'D', WA: 'D', WV: 'D', WI: 'R', WY: 'R' },
  historicalResult: 'In real life, President Roosevelt won a fourth term, beating Governor Thomas Dewey 432 to 99 electoral votes and 53.4% to 45.9%. He died on April 12, 1945, less than three months into it, and Harry Truman became president.',
  blurb: 'The country is at war in Europe and the Pacific. President Franklin Roosevelt has already served three terms and looks tired and gray. The Republicans want a younger man: Thomas Dewey, the crime-fighting governor of New York, or Wendell Willkie, their 1940 nominee.',

  // Issue weights and appeal are game estimates, based on the issues the campaigns fought over.
  issueSource: 'the 1944 campaigns (game estimates)',
  issues: [
    { id: 'war', name: 'Winning the war', weight: 1.5, salience: { NE: 1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'commander', label: 'Don\'t change horses in midstream: keep the commander in chief', lean: -25, appeal: { D: 2, R: 0, general: 2 }, regions: {} },
      { id: 'younger', label: 'A younger, vigorous leader to finish the war', lean: 25, appeal: { D: 0, R: 2, general: 0.5 }, regions: { Midwest: 0.5 } } ] },
    { id: 'peace', name: 'The peace to come', weight: 1, salience: { NE: 1.1, South: 1, Midwest: 0.9, West: 1 }, options: [
      { id: 'un', label: 'A new United Nations to keep the peace', lean: -15, appeal: { D: 2, R: 1, general: 1.5 }, regions: { NE: 0.5 } },
      { id: 'sovereignty', label: 'Protect American sovereignty: no world government', lean: 40, appeal: { D: -1, R: 1.5, general: -0.5 }, regions: { Midwest: 1 } } ] },
    { id: 'newdeal', name: 'The New Deal', weight: 1, salience: { NE: 1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'billofrights', label: 'An economic bill of rights: jobs, homes and the GI Bill', lean: -35, appeal: { D: 2.5, R: -1, general: 1 }, regions: { NE: 0.5 } },
      { id: 'bureaucrats', label: 'Get Washington bureaucrats off our backs after the war', lean: 40, appeal: { D: -1, R: 2, general: 0.5 }, regions: { Midwest: 1, West: 0.5 } } ] },
    { id: 'fourthterm', name: 'A fourth term', weight: 0.8, salience: { NE: 1, South: 0.8, Midwest: 1.1, West: 1 }, options: [
      { id: 'experience', label: 'This is no time for an amateur', lean: -20, appeal: { D: 1.5, R: -0.5, general: 1 }, regions: {} },
      { id: 'tiredmen', label: 'Sixteen years is too long: time to replace the "tired old men"', lean: 30, appeal: { D: -1, R: 2, general: 0.5 }, regions: { Midwest: 0.5 } } ] },
    { id: 'labor', name: 'Labor and the unions', weight: 0.6, salience: { NE: 1.1, South: 0.9, Midwest: 1.1, West: 1 }, options: [
      { id: 'unions', label: 'Stand with organized labor', lean: -30, appeal: { D: 1.5, R: -1, general: 0.5 }, regions: { NE: 0.5, Midwest: 0.5 } },
      { id: 'reinin', label: 'Rein in union bosses and wartime strikes', lean: 35, appeal: { D: 0, R: 1.5, general: 0.5 }, regions: { South: 0.5 } } ] },
  ],

  debateQuestions: {
    war: 'Who should lead the country through the end of the war?',
    peace: 'Should America join a new world organization after the war?',
    newdeal: 'What happens to the New Deal when the soldiers come home?',
    fourthterm: 'Should any president serve sixteen years?',
    labor: 'Are the unions too powerful?',
  },

  candidates: [
    { id: 'fdr44', stances: { war: 'commander', peace: 'un', newdeal: 'billofrights', fourthterm: 'experience', labor: 'unions' }, name: 'Franklin D. Roosevelt', party: 'D', home: 'NY', title: 'President of the United States', ideology: -35, incumbent: true,
      ratings: { money: 75, charisma: 85, organization: 90, debate: 70 }, historicalExit: null },
    { id: 'byrd44', stances: { war: 'commander', peace: 'sovereignty', newdeal: 'bureaucrats', fourthterm: 'tiredmen', labor: 'reinin' }, name: 'Harry F. Byrd', party: 'D', home: 'VA', title: 'U.S. Senator, Virginia', ideology: 45,
      ratings: { money: 30, charisma: 30, organization: 35, debate: 45 }, historicalExit: null },
    { id: 'dewey44', stances: { war: 'younger', peace: 'un', newdeal: 'bureaucrats', fourthterm: 'tiredmen', labor: 'reinin' }, name: 'Thomas Dewey', party: 'R', home: 'NY', title: 'Governor of New York', ideology: 10,
      ratings: { money: 80, charisma: 50, organization: 85, debate: 60 }, historicalExit: null },
    { id: 'willkie', stances: { war: 'younger', peace: 'un', newdeal: 'billofrights', fourthterm: 'tiredmen', labor: 'unions' }, name: 'Wendell Willkie', party: 'R', home: 'NY', title: 'The 1940 nominee', ideology: -10,
      ratings: { money: 55, charisma: 65, organization: 40, debate: 60 }, historicalExit: '1944-04-05' },
    { id: 'bricker', stances: { war: 'younger', peace: 'sovereignty', newdeal: 'bureaucrats', fourthterm: 'tiredmen', labor: 'reinin' }, name: 'John Bricker', party: 'R', home: 'OH', title: 'Governor of Ohio', ideology: 50,
      ratings: { money: 40, charisma: 35, organization: 50, debate: 45 }, historicalExit: '1944-06-26' },
    { id: 'stassen44', stances: { war: 'younger', peace: 'un', newdeal: 'bureaucrats', fourthterm: 'tiredmen', labor: 'reinin' }, name: 'Harold Stassen', party: 'R', home: 'MN', title: 'Former Governor of Minnesota, serving in the Navy', ideology: -5,
      ratings: { money: 20, charisma: 45, organization: 25, debate: 50 }, historicalExit: null },
  ],

  staff: [
    { id: 'hbrownell44', skill: 4, name: 'Herbert Brownell', role: 'organizer', with: 'dewey44' },
    { id: 'jhagerty44', skill: 4, name: 'James Hagerty', role: 'press', with: 'dewey44' },
    { id: 'rhannegan', skill: 5, name: 'Robert Hannegan', role: 'manager', with: 'fdr44' },
    { id: 'shillman', skill: 4, name: 'Sidney Hillman', role: 'organizer', with: 'fdr44' },
    { id: 'g-manager1', skill: 3, name: 'A big-city party boss (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former newspaperman (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A Gallup-trained pollster (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A radio ad producer (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field director (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A small-donor fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'cio44', name: 'Sidney Hillman', title: 'CIO Political Action Committee', party: 'D', home: 'NY', weight: 4, ideology: -40, real: 'The CIO\'s PAC, the first of its kind, worked to re-elect Roosevelt' },
    { id: 'hwallace44', name: 'Henry Wallace', title: 'Vice President of the United States', party: 'D', home: 'IA', weight: 3, ideology: -55, real: 'Dropped from the ticket, he still campaigned for Roosevelt' },
    { id: 'taft44', name: 'Robert A. Taft', title: 'U.S. Senator, Ohio', party: 'R', home: 'OH', weight: 4, ideology: 55, real: 'Backed Bricker, then Dewey' },
    { id: 'hoover', name: 'Herbert Hoover', title: 'Former President', party: 'R', home: 'CA', weight: 3, ideology: 40, real: 'Backed Dewey' },
  ],

  thirdParty: [
    { id: 'txregulars', name: 'Texas Regulars', title: 'Anti-Roosevelt Democrats', home: 'TX', ideology: 60,
      share: 0.01, byState: { SC: 7.54, TX: 11.77 }, draws: { D: 0.9, R: 0.1 },
      real: 'Won 11.8% in Texas and 7.5% in South Carolina',
      guide: 'Conservative Texas Democrats who opposed a fourth term ran unpledged electors. They won 11.8% in Texas.',
      guideHurts: 'They pull from the Democrat in Texas and South Carolina.' },
  ],

  independent: {
    ballotDeadline: '1944-09-15',
    candidates: [
      { id: 'larkin', name: 'Tommy Larkin', title: 'Host of radio\'s top variety hour (game character)', home: 'CA', ideology: 0, baseShare: 14,
        stances: { war: 'younger', peace: 'un', newdeal: 'billofrights', fourthterm: 'tiredmen', labor: 'unions' },
        blurb: 'Thirty million Americans tune in every Sunday night to hear him crack jokes and sing for the boys overseas. He has toured every Army base from London to Guadalcanal. Now he wants to bring them all home.',
        strengths: 'Strengths: the most famous voice on radio, loved by soldiers and their families. Weaknesses: no party, no record and no organization.',
        realNote: 'Tommy Larkin is invented for the game. No celebrity ran in 1944.',
        ratings: { money: 60, charisma: 90, organization: 10, debate: 50 } },
    ],
    vpShortlist: [
      { id: 'ind-gov44', debate: 55, name: 'A former governor who left his party (game)', home: 'OR', ideology: 0 },
      { id: 'ind-general44', debate: 45, name: 'A retired Army general (game)', home: 'TX', ideology: 15 },
    ],
  },

  guide: {
    delegateRules: 'Party leaders picked nearly all delegates in 1944: they go to the convention uncommitted and choose there. Roosevelt was unopposed, and the one Republican primary that mattered, Wisconsin on April 4, ended Wendell Willkie\'s campaign. Democrats need 589; Republicans 530.',
    lateEntrants: 'There are no late entrants. Willkie leaves after Wisconsin if the computer plays him; Bricker stands aside at the convention.',
    matching: 'There was no federal matching money in 1944.',
    spendingReal: 'no limit',
    debatesIntro: 'no debates.',
    eventsSpan: '1944',
    whoseEvents: 'Play as Roosevelt and you face a fourth term, your running mate, Fala and a ride in the rain; play as Dewey and you face Pearl Harbor\'s secret and the "tired old men"; play as Willkie and you face Wisconsin.',
    historyExample: 'Roosevelt let the convention drop Vice President Henry Wallace for Senator Harry Truman, the most important vice-presidential choice in the game.',
    historyRepeat: 'Dewey can make the fourth term the issue, and Roosevelt can keep Wallace.',
    whoFirst: 'Franklin Roosevelt and Thomas Dewey are the real nominees, and Roosevelt is a heavy favorite. Tommy Larkin (Independent) is invented for the game.',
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
      'There was no public money. The Hatch Act of 1940 capped what one person could give to a national committee at $5,000 and a committee\'s spending at $3 million, but campaigns got around it with many separate committees.',
      'The CIO Political Action Committee, the first PAC, raised money from union members for Roosevelt.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'truman44', debate: 50, name: 'Harry Truman', home: 'MO', ideology: -20 },
      { id: 'hwallaceVp', debate: 55, name: 'Henry Wallace', home: 'IA', ideology: -55 },
      { id: 'byrnes', debate: 55, name: 'James F. Byrnes', home: 'SC', ideology: 15 },
      { id: 'douglas44', debate: 60, name: 'William O. Douglas', home: 'WA', ideology: -40 },
    ],
    R: [
      { id: 'brickerVp', debate: 45, name: 'John Bricker', home: 'OH', ideology: 50 },
      { id: 'warren44', debate: 50, name: 'Earl Warren', home: 'CA', ideology: -5 },
    ],
  },

  states: [
    S('AL', 'Alabama', 11, 54, 'South'), S('AZ', 'Arizona', 4, 9, 'West'), S('AR', 'Arkansas', 9, 31, 'South'),
    S('CA', 'California', 25, 5, 'West'), S('CO', 'Colorado', 6, -16, 'West'), S('CT', 'Connecticut', 8, -4, 'NE'),
    S('DE', 'Delaware', 3, 0, 'NE'), S('FL', 'Florida', 8, 32, 'South'), S('GA', 'Georgia', 12, 54, 'South'),
    S('ID', 'Idaho', 4, -6, 'West'), S('IL', 'Illinois', 28, -6, 'Midwest'), S('IN', 'Indiana', 13, -15, 'Midwest'),
    S('IA', 'Iowa', 10, -14, 'Midwest'), S('KS', 'Kansas', 8, -30, 'Midwest'), S('KY', 'Kentucky', 11, 0, 'South'),
    S('LA', 'Louisiana', 10, 52, 'South'), S('ME', 'Maine', 5, -14, 'NE'), S('MD', 'Maryland', 8, -5, 'NE'),
    S('MA', 'Massachusetts', 16, -3, 'NE'), S('MI', 'Michigan', 19, -8, 'Midwest'), S('MN', 'Minnesota', 11, -3, 'Midwest'),
    S('MS', 'Mississippi', 9, 78, 'South'), S('MO', 'Missouri', 15, -6, 'Midwest'), S('MT', 'Montana', 4, 0, 'West'),
    S('NE', 'Nebraska', 6, -26, 'Midwest'), S('NV', 'Nevada', 3, 0, 'West'), S('NH', 'New Hampshire', 4, -5, 'NE'),
    S('NJ', 'New Jersey', 16, -8, 'NE'), S('NM', 'New Mexico', 4, -2, 'West'), S('NY', 'New York', 47, -4, 'NE'),
    S('NC', 'North Carolina', 14, 24, 'South'), S('ND', 'North Dakota', 4, -17, 'Midwest'), S('OH', 'Ohio', 25, -9, 'Midwest'),
    S('OK', 'Oklahoma', 10, 2, 'South'), S('OR', 'Oregon', 6, -4, 'West'), S('PA', 'Pennsylvania', 35, -6, 'NE'),
    S('RI', 'Rhode Island', 4, 8, 'NE'), S('SC', 'South Carolina', 8, 80, 'South'), S('SD', 'South Dakota', 4, -26, 'Midwest'),
    S('TN', 'Tennessee', 12, 12, 'South'), S('TX', 'Texas', 23, 55, 'South'), S('UT', 'Utah', 4, 12, 'West'),
    S('VT', 'Vermont', 3, -23, 'NE'), S('VA', 'Virginia', 11, 16, 'South'), S('WA', 'Washington', 8, 6, 'West'),
    S('WV', 'West Virginia', 8, 1, 'South'), S('WI', 'Wisconsin', 12, -11, 'Midwest'), S('WY', 'Wyoming', 3, -11, 'West')
  ],

  calendar: [
    C('1944-03-01', 'AL', 'D', 24, 'caucus', 'uncommitted'), C('1944-03-04', 'IN', 'D', 29, 'caucus', 'uncommitted'), C('1944-03-05', 'FL', 'D', 18, 'caucus', 'uncommitted'),
    C('1944-03-06', 'AZ', 'D', 9, 'caucus', 'uncommitted'), C('1944-03-09', 'KY', 'D', 24, 'caucus', 'uncommitted'), C('1944-03-10', 'IA', 'D', 22, 'caucus', 'uncommitted'),
    C('1944-03-11', 'CO', 'D', 13, 'caucus', 'uncommitted'), C('1944-03-15', 'IL', 'D', 62, 'caucus', 'uncommitted'), C('1944-03-16', 'DE', 'D', 7, 'caucus', 'uncommitted'),
    C('1944-03-17', 'AR', 'D', 20, 'caucus', 'uncommitted'), C('1944-03-20', 'KS', 'D', 18, 'caucus', 'uncommitted'), C('1944-03-21', 'GA', 'D', 27, 'caucus', 'uncommitted'),
    C('1944-03-22', 'CA', 'D', 53, 'caucus', 'uncommitted'), C('1944-03-25', 'LA', 'D', 22, 'caucus', 'uncommitted'), C('1944-03-26', 'ID', 'D', 9, 'caucus', 'uncommitted'),
    C('1944-03-27', 'CT', 'D', 18, 'caucus', 'uncommitted'), C('1944-04-01', 'NH', 'D', 9, 'caucus', 'uncommitted'), C('1944-04-02', 'MS', 'D', 20, 'caucus', 'uncommitted'),
    C('1944-04-03', 'MD', 'D', 18, 'caucus', 'uncommitted'), C('1944-04-06', 'NM', 'D', 9, 'caucus', 'uncommitted'), C('1944-04-07', 'NC', 'D', 31, 'caucus', 'uncommitted'),
    C('1944-04-08', 'MI', 'D', 42, 'caucus', 'uncommitted'), C('1944-04-11', 'NY', 'D', 104, 'caucus', 'uncommitted'), C('1944-04-12', 'NE', 'D', 13, 'caucus', 'uncommitted'),
    C('1944-04-13', 'MO', 'D', 33, 'caucus', 'uncommitted'), C('1944-04-14', 'MA', 'D', 35, 'caucus', 'uncommitted'), C('1944-04-17', 'NJ', 'D', 35, 'caucus', 'uncommitted'),
    C('1944-04-18', 'MT', 'D', 9, 'caucus', 'uncommitted'), C('1944-04-19', 'ME', 'D', 11, 'caucus', 'uncommitted'), C('1944-04-22', 'NV', 'D', 7, 'caucus', 'uncommitted'),
    C('1944-04-23', 'ND', 'D', 9, 'caucus', 'uncommitted'), C('1944-04-24', 'MN', 'D', 24, 'caucus', 'uncommitted'), C('1944-05-03', 'WA', 'D', 18, 'caucus', 'uncommitted'),
    C('1944-05-04', 'TN', 'D', 27, 'caucus', 'uncommitted'), C('1944-05-05', 'OR', 'D', 13, 'caucus', 'uncommitted'), C('1944-05-08', 'WV', 'D', 18, 'caucus', 'uncommitted'),
    C('1944-05-09', 'UT', 'D', 9, 'caucus', 'uncommitted'), C('1944-05-10', 'RI', 'D', 9, 'caucus', 'uncommitted'), C('1944-05-14', 'VT', 'D', 7, 'caucus', 'uncommitted'),
    C('1944-05-15', 'SD', 'D', 9, 'caucus', 'uncommitted'), C('1944-05-16', 'OK', 'D', 22, 'caucus', 'uncommitted'), C('1944-05-19', 'WI', 'D', 27, 'caucus', 'uncommitted'),
    C('1944-05-20', 'TX', 'D', 51, 'caucus', 'uncommitted'), C('1944-05-21', 'PA', 'D', 78, 'caucus', 'uncommitted'), C('1944-05-24', 'WY', 'D', 7, 'caucus', 'uncommitted'),
    C('1944-05-25', 'VA', 'D', 24, 'caucus', 'uncommitted'), C('1944-05-26', 'SC', 'D', 18, 'caucus', 'uncommitted'), C('1944-05-27', 'OH', 'D', 55, 'caucus', 'uncommitted'),
    C('1944-03-01', 'AL', 'R', 22, 'caucus', 'uncommitted'), C('1944-03-04', 'IN', 'R', 26, 'caucus', 'uncommitted'), C('1944-03-05', 'FL', 'R', 16, 'caucus', 'uncommitted'),
    C('1944-03-06', 'AZ', 'R', 8, 'caucus', 'uncommitted'), C('1944-03-09', 'KY', 'R', 22, 'caucus', 'uncommitted'), C('1944-03-10', 'IA', 'R', 20, 'caucus', 'uncommitted'),
    C('1944-03-11', 'CO', 'R', 12, 'caucus', 'uncommitted'), C('1944-03-15', 'IL', 'R', 56, 'caucus', 'uncommitted'), C('1944-03-16', 'DE', 'R', 6, 'caucus', 'uncommitted'),
    C('1944-03-17', 'AR', 'R', 18, 'caucus', 'uncommitted'), C('1944-03-20', 'KS', 'R', 16, 'caucus', 'uncommitted'), C('1944-03-21', 'GA', 'R', 24, 'caucus', 'uncommitted'),
    C('1944-03-22', 'CA', 'R', 47, 'caucus', 'uncommitted'), C('1944-03-25', 'LA', 'R', 20, 'caucus', 'uncommitted'), C('1944-03-26', 'ID', 'R', 8, 'caucus', 'uncommitted'),
    C('1944-03-27', 'CT', 'R', 16, 'caucus', 'uncommitted'), C('1944-04-01', 'NH', 'R', 8, 'caucus', 'uncommitted'), C('1944-04-02', 'MS', 'R', 18, 'caucus', 'uncommitted'),
    C('1944-04-03', 'MD', 'R', 16, 'caucus', 'uncommitted'), C('1944-04-04', 'WI', 'R', 24, 'primary'), C('1944-04-06', 'NM', 'R', 8, 'caucus', 'uncommitted'),
    C('1944-04-07', 'NC', 'R', 28, 'caucus', 'uncommitted'), C('1944-04-08', 'MI', 'R', 38, 'caucus', 'uncommitted'), C('1944-04-11', 'NY', 'R', 94, 'caucus', 'uncommitted'),
    C('1944-04-12', 'NE', 'R', 12, 'caucus', 'uncommitted'), C('1944-04-13', 'MO', 'R', 30, 'caucus', 'uncommitted'), C('1944-04-14', 'MA', 'R', 32, 'caucus', 'uncommitted'),
    C('1944-04-17', 'NJ', 'R', 32, 'caucus', 'uncommitted'), C('1944-04-18', 'MT', 'R', 8, 'caucus', 'uncommitted'), C('1944-04-19', 'ME', 'R', 10, 'caucus', 'uncommitted'),
    C('1944-04-22', 'NV', 'R', 6, 'caucus', 'uncommitted'), C('1944-04-23', 'ND', 'R', 8, 'caucus', 'uncommitted'), C('1944-04-24', 'MN', 'R', 22, 'caucus', 'uncommitted'),
    C('1944-05-03', 'WA', 'R', 16, 'caucus', 'uncommitted'), C('1944-05-04', 'TN', 'R', 24, 'caucus', 'uncommitted'), C('1944-05-05', 'OR', 'R', 12, 'caucus', 'uncommitted'),
    C('1944-05-08', 'WY', 'R', 6, 'caucus', 'uncommitted'), C('1944-05-09', 'UT', 'R', 8, 'caucus', 'uncommitted'), C('1944-05-10', 'RI', 'R', 8, 'caucus', 'uncommitted'),
    C('1944-05-14', 'VT', 'R', 6, 'caucus', 'uncommitted'), C('1944-05-15', 'SD', 'R', 8, 'caucus', 'uncommitted'), C('1944-05-16', 'OK', 'R', 20, 'caucus', 'uncommitted'),
    C('1944-05-19', 'WV', 'R', 16, 'caucus', 'uncommitted'), C('1944-05-20', 'TX', 'R', 46, 'caucus', 'uncommitted'), C('1944-05-21', 'PA', 'R', 70, 'caucus', 'uncommitted'),
    C('1944-05-25', 'VA', 'R', 22, 'caucus', 'uncommitted'), C('1944-05-26', 'SC', 'R', 16, 'caucus', 'uncommitted'), C('1944-05-27', 'OH', 'R', 50, 'caucus', 'uncommitted')
  ],

  debates: [],

  events: [
    { id: 'wisconsin44', date: '1944-04-04', target: 'willkie', title: 'Wisconsin',
      text: 'You have staked your campaign on the Wisconsin primary, in the heart of isolationist country.',
      choices: [
        { label: 'Campaign hard for a world peace organization', effects: { momentum: -3 } },
        { label: 'Talk about jobs and the war at home', effects: { momentum: 1 } },
      ],
      real: [{ who: 'willkie', choice: 0, text: 'Willkie campaigned for two weeks in Wisconsin and won no delegates on April 4, 1944. He quit the race the next day.' }] },
    { id: 'fourth-term', date: '1944-07-11', target: 'fdr44', title: 'A fourth term',
      text: 'Your doctors say your heart is failing, but the war is not over.',
      choices: [
        { label: 'Say that as a good soldier you will accept the nomination', effects: { momentum: 2 } },
        { label: 'Announce you will retire when the war ends', effects: { momentum: -3 } },
      ],
      real: [{ who: 'fdr44', choice: 0, text: 'Roosevelt announced on July 11, 1944, that he would accept a fourth nomination, saying he would serve like a good soldier.' }] },
    { id: 'dump-wallace', date: '1944-07-19', target: 'fdr44', title: 'Your running mate',
      text: 'Party leaders say your liberal vice president, Henry Wallace, will cost you votes, and that the next vice president may well become president.',
      choices: [
        { label: 'Let the convention replace him with a party favorite', effects: { org: 3, flag: 'dropwallace' } },
        { label: 'Insist on keeping Wallace', effects: { momentum: -1 } },
      ],
      real: [{ who: 'fdr44', choice: 0, text: 'Roosevelt let the bosses drop Wallace. Harry Truman was nominated on the second ballot and became president nine months later.' }] },
    { id: 'fala', date: '1944-09-23', target: 'fdr44', title: 'Fala',
      text: 'Republicans claim you sent a Navy destroyer to fetch your dog, Fala, from an Alaskan island at taxpayers\' expense.',
      choices: [
        { label: 'Mock them in a radio speech: Fala\'s "Scotch soul was furious"', effects: { momentum: 3 } },
        { label: 'Have the Navy issue a denial', effects: { momentum: 0 } },
      ],
      real: [{ who: 'fdr44', choice: 0, text: 'Roosevelt\'s "Fala speech" to the Teamsters on September 23, 1944, had the crowd roaring and reassured voters he was still sharp.' }] },
    { id: 'okc', date: '1944-09-25', target: 'dewey44', title: 'Oklahoma City',
      text: 'After the Fala speech, your advisers want you to stop being polite.',
      choices: [
        { label: 'Hit back hard on radio: Roosevelt\'s "tired old men"', effects: { momentum: 1 } },
        { label: 'Stay above it', effects: { momentum: -1 } },
      ],
      real: [{ who: 'dewey44', choice: 0, text: 'Dewey attacked Roosevelt in a fiery radio speech from Oklahoma City on September 25, 1944.' }] },
    { id: 'pearl-secret', date: '1944-09-27', target: 'dewey44', title: 'The Pearl Harbor secret',
      text: 'You have learned that the United States broke Japan\'s codes before Pearl Harbor. General Marshall writes to you privately: using it would tell Japan its codes are still broken.',
      choices: [
        { label: 'Keep the secret', effects: { momentum: -1, org: 1 } },
        { label: 'Use it: ask why Roosevelt was caught by surprise', effects: { momentum: 2, flag: 'leak' } },
      ],
      real: [{ who: 'dewey44', choice: 0, text: 'Dewey kept the secret. Japan never learned its codes were broken.' }] },
    { id: 'rain', date: '1944-10-21', target: 'fdr44', title: 'Rumors about your health',
      text: 'Whispers say you are too sick to serve. A parade through New York is planned, and it is pouring rain.',
      choices: [
        { label: 'Ride for four hours in an open car through the rain', effects: { momentum: 3, org: -1 } },
        { label: 'Cancel and stay dry', effects: { momentum: -2 } },
      ],
      real: [{ who: 'fdr44', choice: 0, text: 'Roosevelt rode about 50 miles through New York City in an open car in a cold rain on October 21, 1944.' }] },

    // Tommy Larkin's run (only when you play him).
    { id: 'larkin-uso', date: '1944-05-01', target: 'larkin', title: 'The troops', game: true,
      text: 'You can broadcast your show live from a base in Italy.',
      choices: [
        { label: 'Fly to the front and broadcast from there', effects: { momentum: 3, money: -500 } },
        { label: 'Stay home and campaign', effects: { org: 3 } },
      ] },
    { id: 'larkin-war', date: '1944-09-01', target: 'larkin', title: 'A wartime campaign', game: true,
      text: 'Critics say a comedian has no business running in wartime.',
      choices: [
        { label: 'Answer with a serious speech about the boys coming home', effects: { momentum: 2 } },
        { label: 'Answer with a joke', effects: { momentum: 1 } },
      ] },
  ],
};
