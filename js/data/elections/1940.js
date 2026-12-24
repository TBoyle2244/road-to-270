// 1940 presidential election.
// Sources: Wikipedia "1940 United States presidential election" (state results), "1940 Republican Party presidential
// primaries" (delegates, primaries, convention ballots), "1940 Democratic National Convention", "Gracie Allen".
// Electoral votes follow the 1930 census: 48 states, 531 votes, 266 to win.
// Nominations: most delegates were picked by party leaders, so most contests here are state conventions (game dates)
// sending uncommitted delegates. Real primaries: Wisconsin (April 2), Illinois and Nebraska (April 9) and Pennsylvania
// (April 23) for Republicans; Wisconsin and Illinois for Democrats, where Roosevelt beat Vice President Garner.
// Delegates per state are game estimates in proportion to electoral votes; the Republican total is real (1,000, 501 to
// win) and the Democratic total is about the real one (1,100, 551 to win).
// Radio era: ads are radio ads. Candidate ratings, ideology, issue weights and appeal, and state leans are game estimates.
// lean: + favors Democrats, - favors Republicans: the real Roosevelt-Willkie margin (both lived in New York, so their
// home pulls cancel), shifted 6 points toward Willkie.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1940,
  startDate: '1940-01-02',
  electionDay: '1940-11-05',
  conventions: { D: '1940-07-15', R: '1940-06-24' },
  houseControl: 'D',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 551, R: 501 },
  thresholds: { D: 0, R: 0 },
  uncommittedIdeology: { D: -30, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    uncommitted: 'Party leaders or a favorite son control the delegates, who go to the convention uncommitted and choose there.',
  },

  realNominees: { D: { name: 'Franklin D. Roosevelt', vp: 'Henry Wallace' }, R: { name: 'Wendell Willkie', vp: 'Charles McNary' } },
  realWinners: { AL: 'D', AZ: 'D', AR: 'D', CA: 'D', CO: 'R', CT: 'D', DE: 'D', FL: 'D', GA: 'D', ID: 'D', IL: 'D', IN: 'R', IA: 'R', KS: 'R', KY: 'D', LA: 'D', ME: 'R', MD: 'D', MA: 'D', MI: 'R', MN: 'D', MS: 'D', MO: 'D', MT: 'D', NE: 'R', NV: 'D', NH: 'D', NJ: 'D', NM: 'D', NY: 'D', NC: 'D', ND: 'R', OH: 'D', OK: 'D', OR: 'D', PA: 'D', RI: 'D', SC: 'D', SD: 'R', TN: 'D', TX: 'D', UT: 'D', VT: 'R', VA: 'D', WA: 'D', WV: 'D', WI: 'D', WY: 'D' },
  historicalResult: 'In real life, President Roosevelt became the only president elected to a third term, beating Wendell Willkie 449 to 82 electoral votes and 54.7% to 44.8%.',
  blurb: 'War has broken out in Europe. No president has ever served a third term, and Franklin Roosevelt will not say whether he will run. The Republicans have a young crime-fighting prosecutor, Thomas Dewey, and Senator Robert Taft. And a utility executive who has never held office, Wendell Willkie, is catching fire.',

  // Issue weights and appeal are game estimates, based on the issues the campaigns fought over.
  issueSource: 'the 1940 campaigns (game estimates)',
  issues: [
    { id: 'europe', name: 'The war in Europe', weight: 1.4, salience: { NE: 1.1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'aid', label: 'Help Britain with everything short of war', lean: -15, appeal: { D: 2, R: 1, general: 1.5 }, regions: { South: 0.5, NE: 0.5 } },
      { id: 'stayout', label: 'Stay out of Europe\'s war', lean: 35, appeal: { D: 0, R: 2, general: 1 }, regions: { Midwest: 1 } } ] },
    { id: 'thirdterm', name: 'A third term', weight: 1, salience: { NE: 1, South: 0.8, Midwest: 1.1, West: 1 }, options: [
      { id: 'crisis', label: 'In a dangerous world, keep an experienced president', lean: -25, appeal: { D: 2, R: -1, general: 1 }, regions: {} },
      { id: 'tradition', label: 'No man should be president for more than eight years', lean: 30, appeal: { D: 0, R: 2, general: 1 }, regions: { Midwest: 0.5 } } ] },
    { id: 'newdeal', name: 'The New Deal', weight: 1, salience: { NE: 1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'keep', label: 'Keep Social Security, the unions\' rights and work relief', lean: -35, appeal: { D: 2.5, R: 0, general: 1 }, regions: { NE: 0.5 } },
      { id: 'business', label: 'Unleash business to end unemployment', lean: 35, appeal: { D: -1, R: 2, general: 1 }, regions: { Midwest: 0.5 } } ] },
    { id: 'draft', name: 'The draft', weight: 0.7, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'prepare', label: 'A peacetime draft to build up the Army', lean: -10, appeal: { D: 1.5, R: 0.5, general: 1 }, regions: { South: 0.5 } },
      { id: 'noconscription', label: 'No conscription while we are at peace', lean: 30, appeal: { D: 0, R: 1, general: 0.5 }, regions: { Midwest: 1 } } ] },
    { id: 'power', name: 'Power in Washington', weight: 0.7, salience: { NE: 1, South: 0.9, Midwest: 1.1, West: 1 }, options: [
      { id: 'strong', label: 'A strong federal government for hard times', lean: -30, appeal: { D: 1.5, R: -1, general: 0.5 }, regions: { West: 0.5 } },
      { id: 'dictator', label: 'Stop one man from gathering too much power', lean: 35, appeal: { D: 0, R: 2, general: 0.5 }, regions: { Midwest: 0.5 } } ] },
  ],

  debateQuestions: {
    europe: 'How far should America go to help Britain?',
    thirdterm: 'Should any president serve a third term?',
    newdeal: 'Is the New Deal ending the Depression or dragging it out?',
    draft: 'Should young men be drafted while the country is at peace?',
    power: 'Is too much power gathering in Washington?',
  },

  candidates: [
    { id: 'fdr40', stances: { europe: 'aid', thirdterm: 'crisis', newdeal: 'keep', draft: 'prepare', power: 'strong' }, name: 'Franklin D. Roosevelt', party: 'D', home: 'NY', title: 'President of the United States', ideology: -40, incumbent: true,
      ratings: { money: 75, charisma: 90, organization: 85, debate: 75 }, historicalExit: null },
    { id: 'garner', stances: { europe: 'aid', thirdterm: 'tradition', newdeal: 'business', draft: 'prepare', power: 'dictator' }, name: 'John Nance Garner', party: 'D', home: 'TX', title: 'Vice President of the United States', ideology: 35,
      ratings: { money: 35, charisma: 35, organization: 40, debate: 45 }, historicalExit: null },
    { id: 'farley', stances: { europe: 'aid', thirdterm: 'tradition', newdeal: 'keep', draft: 'prepare', power: 'strong' }, name: 'James Farley', party: 'D', home: 'NY', title: 'Postmaster General and party chairman', ideology: -5,
      ratings: { money: 40, charisma: 45, organization: 65, debate: 40 }, historicalExit: null },
    { id: 'willkie40', stances: { europe: 'aid', thirdterm: 'tradition', newdeal: 'business', draft: 'prepare', power: 'dictator' }, name: 'Wendell Willkie', party: 'R', home: 'NY', title: 'Utility company president', ideology: -5, entryDate: '1940-05-01',
      ratings: { money: 65, charisma: 85, organization: 45, debate: 75 }, historicalExit: null },
    { id: 'dewey40', stances: { europe: 'stayout', thirdterm: 'tradition', newdeal: 'business', draft: 'noconscription', power: 'dictator' }, name: 'Thomas Dewey', party: 'R', home: 'NY', title: 'Manhattan District Attorney', ideology: 15,
      ratings: { money: 60, charisma: 60, organization: 70, debate: 60 }, historicalExit: null },
    { id: 'taft40', stances: { europe: 'stayout', thirdterm: 'tradition', newdeal: 'business', draft: 'noconscription', power: 'dictator' }, name: 'Robert A. Taft', party: 'R', home: 'OH', title: 'U.S. Senator, Ohio', ideology: 55,
      ratings: { money: 55, charisma: 35, organization: 65, debate: 55 }, historicalExit: null },
    { id: 'vandenberg', stances: { europe: 'stayout', thirdterm: 'tradition', newdeal: 'business', draft: 'noconscription', power: 'dictator' }, name: 'Arthur Vandenberg', party: 'R', home: 'MI', title: 'U.S. Senator, Michigan', ideology: 40,
      ratings: { money: 35, charisma: 40, organization: 40, debate: 55 }, historicalExit: null },
  ],

  staff: [
    { id: 'hhopkins', skill: 5, name: 'Harry Hopkins', role: 'manager', with: 'fdr40' },
    { id: 'eflynn', skill: 4, name: 'Ed Flynn', role: 'organizer', with: 'fdr40' },
    { id: 'rdavenport', skill: 4, name: 'Russell Davenport', role: 'manager', with: 'willkie40' },
    { id: 'oroot', skill: 4, name: 'Oren Root', role: 'organizer', with: 'willkie40' },
    { id: 'g-manager1', skill: 3, name: 'A big-city party boss (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former newspaperman (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A Gallup-trained pollster (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A radio ad producer (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field director (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A small-donor fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'eleanor40', name: 'Eleanor Roosevelt', title: 'First Lady', party: 'D', home: 'NY', weight: 4, ideology: -50, real: 'Spoke to the convention to calm the fight over Henry Wallace' },
    { id: 'hull40', name: 'Cordell Hull', title: 'Secretary of State', party: 'D', home: 'TN', weight: 3, ideology: 0, real: 'Backed Roosevelt' },
    { id: 'jllewis', name: 'John L. Lewis', title: 'Mine Workers and CIO leader', party: 'R', home: 'IA', weight: 3, ideology: -20, real: 'Broke with Roosevelt and endorsed Willkie on national radio' },
    { id: 'luce', name: 'Henry Luce', title: 'Publisher of Time and Life', party: 'R', home: 'NY', weight: 3, ideology: 10, real: 'His magazines promoted Willkie' },
  ],

  independent: {
    ballotDeadline: '1940-09-15',
    candidates: [
      { id: 'gracie', name: 'Gracie Allen', title: 'Radio comedian and Surprise Party candidate (ran in 1940)', home: 'CA', ideology: 0, baseShare: 12,
        stances: { europe: 'stayout', thirdterm: 'tradition', newdeal: 'keep', draft: 'prepare', power: 'dictator' },
        blurb: 'Half of radio\'s Burns and Allen, she announced on the air that she is running for president for the Surprise Party. Its mascot is a kangaroo and its motto is "It\'s in the bag." The joke is drawing real crowds.',
        strengths: 'Strengths: millions of listeners every week and crowds at every train stop. Weaknesses: no party, no record, and the voters think it is a joke.',
        realNote: 'Gracie Allen really ran in 1940. She announced on her radio show in February, toured by train and held a Surprise Party convention in Omaha in May, then ended the campaign. Some voters still wrote her in. Running all the way is the game\'s what-if.',
        ratings: { money: 55, charisma: 90, organization: 10, debate: 45 } },
    ],
    vpShortlist: [
      { id: 'ind-gov40', debate: 55, name: 'A former governor who left his party (game)', home: 'OR', ideology: 0 },
      { id: 'ind-writer40', debate: 50, name: 'A popular newspaper humorist (game)', home: 'OK', ideology: 0 },
    ],
  },

  guide: {
    delegateRules: 'Party leaders picked most delegates in 1940: they go to the convention uncommitted and choose there. Republicans held real primaries in Wisconsin, Illinois, Nebraska and Pennsylvania; Democrats in Wisconsin and Illinois. Democrats need 551; Republicans 501.',
    lateEntrants: 'Wendell Willkie skipped the primaries. He enters on May 1 and has to win the uncommitted delegates at the convention.',
    matching: 'There was no federal matching money in 1940.',
    spendingReal: 'no real limit',
    debatesIntro: 'no debates.',
    eventsSpan: '1940',
    whoseEvents: 'Play as Roosevelt and you face a third term, Henry Wallace, the destroyers deal and a promise about the boys; play as Willkie and you face the fall of France, Elwood and a choice about Wallace\'s letters; play as Dewey and you face Wisconsin.',
    historyExample: 'Willkie, who skipped every primary, won the Republican nomination on the sixth ballot while the galleries chanted "We want Willkie."',
    historyRepeat: 'Dewey can hold his primary lead, and Roosevelt can step aside for a third-term-free party.',
    whoFirst: 'Franklin Roosevelt and Wendell Willkie are the real nominees, and Roosevelt is the favorite. Gracie Allen (Independent) really ran, as a joke.',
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
      'There was no public money. A new law in July 1940 (the Hatch Act) capped what one person could give to a national committee at $5,000 and a committee\'s spending at $3 million, but campaigns got around it with many separate committees.',
      'Most delegates were chosen by party leaders, not voters, so the convention decides.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'hwallace40', debate: 55, name: 'Henry Wallace', home: 'IA', ideology: -50 },
      { id: 'bankhead', debate: 50, name: 'William Bankhead', home: 'AL', ideology: 20 },
      { id: 'mcnutt', debate: 55, name: 'Paul McNutt', home: 'IN', ideology: -10 },
    ],
    R: [
      { id: 'mcnary', debate: 50, name: 'Charles McNary', home: 'OR', ideology: 15 },
      { id: 'bridges40', debate: 45, name: 'Styles Bridges', home: 'NH', ideology: 35 },
    ],
  },

  states: [
    S('AL', 'Alabama', 11, 65, 'South'), S('AZ', 'Arizona', 3, 21, 'West'), S('AR', 'Arkansas', 9, 52, 'South'),
    S('CA', 'California', 22, 10, 'West'), S('CO', 'Colorado', 6, -9, 'West'), S('CT', 'Connecticut', 8, 1, 'NE'),
    S('DE', 'Delaware', 3, 4, 'NE'), S('FL', 'Florida', 7, 42, 'South'), S('GA', 'Georgia', 12, 64, 'South'),
    S('ID', 'Idaho', 4, 3, 'West'), S('IL', 'Illinois', 29, -4, 'Midwest'), S('IN', 'Indiana', 14, -7, 'Midwest'),
    S('IA', 'Iowa', 11, -10, 'Midwest'), S('KS', 'Kansas', 9, -20, 'Midwest'), S('KY', 'Kentucky', 11, 9, 'South'),
    S('LA', 'Louisiana', 10, 66, 'South'), S('ME', 'Maine', 5, -8, 'NE'), S('MD', 'Maryland', 8, 11, 'NE'),
    S('MA', 'Massachusetts', 17, 1, 'NE'), S('MI', 'Michigan', 19, -6, 'Midwest'), S('MN', 'Minnesota', 11, -2, 'Midwest'),
    S('MS', 'Mississippi', 9, 86, 'South'), S('MO', 'Missouri', 15, -1, 'Midwest'), S('MT', 'Montana', 4, 13, 'West'),
    S('NE', 'Nebraska', 7, -20, 'Midwest'), S('NV', 'Nevada', 3, 14, 'West'), S('NH', 'New Hampshire', 4, 0, 'NE'),
    S('NJ', 'New Jersey', 16, -2, 'NE'), S('NM', 'New Mexico', 3, 7, 'West'), S('NY', 'New York', 47, -2, 'NE'),
    S('NC', 'North Carolina', 13, 42, 'South'), S('ND', 'North Dakota', 4, -17, 'Midwest'), S('OH', 'Ohio', 26, -2, 'Midwest'),
    S('OK', 'Oklahoma', 11, 9, 'South'), S('OR', 'Oregon', 5, 2, 'West'), S('PA', 'Pennsylvania', 36, 1, 'NE'),
    S('RI', 'Rhode Island', 4, 8, 'NE'), S('SC', 'South Carolina', 8, 85, 'South'), S('SD', 'South Dakota', 4, -21, 'Midwest'),
    S('TN', 'Tennessee', 11, 29, 'South'), S('TX', 'Texas', 23, 56, 'South'), S('UT', 'Utah', 4, 19, 'West'),
    S('VT', 'Vermont', 3, -16, 'NE'), S('VA', 'Virginia', 11, 31, 'South'), S('WA', 'Washington', 8, 12, 'West'),
    S('WV', 'West Virginia', 8, 8, 'South'), S('WI', 'Wisconsin', 12, -4, 'Midwest'), S('WY', 'Wyoming', 3, 0, 'West')
  ],

  calendar: [
    C('1940-03-01', 'AL', 'D', 23, 'caucus', 'uncommitted'), C('1940-03-04', 'KS', 'D', 19, 'caucus', 'uncommitted'), C('1940-03-05', 'FL', 'D', 15, 'caucus', 'uncommitted'),
    C('1940-03-06', 'AZ', 'D', 6, 'caucus', 'uncommitted'), C('1940-03-09', 'LA', 'D', 21, 'caucus', 'uncommitted'), C('1940-03-10', 'IA', 'D', 23, 'caucus', 'uncommitted'),
    C('1940-03-11', 'CO', 'D', 12, 'caucus', 'uncommitted'), C('1940-03-15', 'IN', 'D', 29, 'caucus', 'uncommitted'), C('1940-03-16', 'DE', 'D', 6, 'caucus', 'uncommitted'),
    C('1940-03-17', 'AR', 'D', 19, 'caucus', 'uncommitted'), C('1940-03-20', 'KY', 'D', 23, 'caucus', 'uncommitted'), C('1940-03-21', 'GA', 'D', 25, 'caucus', 'uncommitted'),
    C('1940-03-22', 'CA', 'D', 44, 'caucus', 'uncommitted'), C('1940-03-25', 'MA', 'D', 35, 'caucus', 'uncommitted'), C('1940-03-26', 'ID', 'D', 8, 'caucus', 'uncommitted'),
    C('1940-03-27', 'CT', 'D', 17, 'caucus', 'uncommitted'), C('1940-04-01', 'NJ', 'D', 33, 'caucus', 'uncommitted'), C('1940-04-02', 'MT', 'D', 8, 'caucus', 'uncommitted'),
    C('1940-04-02', 'WI', 'D', 25, 'primary'), C('1940-04-03', 'ME', 'D', 10, 'caucus', 'uncommitted'), C('1940-04-06', 'NV', 'D', 6, 'caucus', 'uncommitted'),
    C('1940-04-07', 'ND', 'D', 8, 'caucus', 'uncommitted'), C('1940-04-08', 'MN', 'D', 23, 'caucus', 'uncommitted'), C('1940-04-09', 'IL', 'D', 60, 'primary'),
    C('1940-04-12', 'NH', 'D', 8, 'caucus', 'uncommitted'), C('1940-04-13', 'MS', 'D', 19, 'caucus', 'uncommitted'), C('1940-04-14', 'MD', 'D', 17, 'caucus', 'uncommitted'),
    C('1940-04-17', 'NM', 'D', 6, 'caucus', 'uncommitted'), C('1940-04-18', 'NC', 'D', 27, 'caucus', 'uncommitted'), C('1940-04-19', 'MI', 'D', 39, 'caucus', 'uncommitted'),
    C('1940-04-22', 'NY', 'D', 97, 'caucus', 'uncommitted'), C('1940-04-23', 'NE', 'D', 15, 'caucus', 'uncommitted'), C('1940-04-24', 'MO', 'D', 31, 'caucus', 'uncommitted'),
    C('1940-05-03', 'WV', 'D', 17, 'caucus', 'uncommitted'), C('1940-05-04', 'TX', 'D', 48, 'caucus', 'uncommitted'), C('1940-05-05', 'PA', 'D', 75, 'caucus', 'uncommitted'),
    C('1940-05-09', 'VA', 'D', 23, 'caucus', 'uncommitted'), C('1940-05-10', 'SC', 'D', 17, 'caucus', 'uncommitted'), C('1940-05-11', 'OH', 'D', 54, 'caucus', 'uncommitted'),
    C('1940-05-14', 'WA', 'D', 17, 'caucus', 'uncommitted'), C('1940-05-15', 'TN', 'D', 23, 'caucus', 'uncommitted'), C('1940-05-16', 'OR', 'D', 10, 'caucus', 'uncommitted'),
    C('1940-05-19', 'WY', 'D', 6, 'caucus', 'uncommitted'), C('1940-05-20', 'UT', 'D', 8, 'caucus', 'uncommitted'), C('1940-05-21', 'RI', 'D', 8, 'caucus', 'uncommitted'),
    C('1940-05-25', 'VT', 'D', 6, 'caucus', 'uncommitted'), C('1940-05-26', 'SD', 'D', 8, 'caucus', 'uncommitted'), C('1940-05-27', 'OK', 'D', 23, 'caucus', 'uncommitted'),
    C('1940-03-01', 'AL', 'R', 21, 'caucus', 'uncommitted'), C('1940-03-04', 'KS', 'R', 17, 'caucus', 'uncommitted'), C('1940-03-05', 'FL', 'R', 13, 'caucus', 'uncommitted'),
    C('1940-03-06', 'AZ', 'R', 6, 'caucus', 'uncommitted'), C('1940-03-09', 'LA', 'R', 19, 'caucus', 'uncommitted'), C('1940-03-10', 'IA', 'R', 21, 'caucus', 'uncommitted'),
    C('1940-03-11', 'CO', 'R', 11, 'caucus', 'uncommitted'), C('1940-03-15', 'IN', 'R', 26, 'caucus', 'uncommitted'), C('1940-03-16', 'DE', 'R', 6, 'caucus', 'uncommitted'),
    C('1940-03-17', 'AR', 'R', 17, 'caucus', 'uncommitted'), C('1940-03-20', 'KY', 'R', 21, 'caucus', 'uncommitted'), C('1940-03-21', 'GA', 'R', 23, 'caucus', 'uncommitted'),
    C('1940-03-22', 'CA', 'R', 35, 'caucus', 'uncommitted'), C('1940-03-26', 'ID', 'R', 8, 'caucus', 'uncommitted'), C('1940-03-27', 'CT', 'R', 15, 'caucus', 'uncommitted'),
    C('1940-04-01', 'NM', 'R', 6, 'caucus', 'uncommitted'), C('1940-04-02', 'MT', 'R', 8, 'caucus', 'uncommitted'), C('1940-04-02', 'WI', 'R', 23, 'primary'),
    C('1940-04-03', 'ME', 'R', 9, 'caucus', 'uncommitted'), C('1940-04-06', 'NY', 'R', 89, 'caucus', 'uncommitted'), C('1940-04-07', 'ND', 'R', 8, 'caucus', 'uncommitted'),
    C('1940-04-08', 'MN', 'R', 21, 'caucus', 'uncommitted'), C('1940-04-09', 'IL', 'R', 55, 'primary'), C('1940-04-09', 'NE', 'R', 13, 'primary'),
    C('1940-04-12', 'NJ', 'R', 30, 'caucus', 'uncommitted'), C('1940-04-13', 'MS', 'R', 17, 'caucus', 'uncommitted'), C('1940-04-14', 'MD', 'R', 15, 'caucus', 'uncommitted'),
    C('1940-04-17', 'NV', 'R', 6, 'caucus', 'uncommitted'), C('1940-04-18', 'NC', 'R', 24, 'caucus', 'uncommitted'), C('1940-04-19', 'MI', 'R', 36, 'caucus', 'uncommitted'),
    C('1940-04-23', 'NH', 'R', 8, 'caucus', 'uncommitted'), C('1940-04-23', 'PA', 'R', 68, 'primary'), C('1940-04-24', 'MO', 'R', 28, 'caucus', 'uncommitted'),
    C('1940-04-25', 'MA', 'R', 32, 'caucus', 'uncommitted'), C('1940-05-04', 'VA', 'R', 21, 'caucus'), C('1940-05-05', 'SC', 'R', 15, 'caucus'),
    C('1940-05-09', 'WA', 'R', 15, 'caucus'), C('1940-05-10', 'TN', 'R', 21, 'caucus'), C('1940-05-11', 'OK', 'R', 21, 'caucus'),
    C('1940-05-14', 'WY', 'R', 6, 'caucus'), C('1940-05-15', 'UT', 'R', 8, 'caucus'), C('1940-05-16', 'RI', 'R', 8, 'caucus'),
    C('1940-05-20', 'VT', 'R', 6, 'caucus'), C('1940-05-21', 'SD', 'R', 8, 'caucus'), C('1940-05-22', 'OH', 'R', 49, 'caucus'),
    C('1940-05-25', 'WV', 'R', 15, 'caucus'), C('1940-05-26', 'TX', 'R', 43, 'caucus'), C('1940-05-27', 'OR', 'R', 9, 'caucus')
  ],

  debates: [],

  events: [
    { id: 'wisconsin40', date: '1940-04-02', target: 'dewey40', title: 'Wisconsin',
      text: 'At 38, you are the youngest man in the race, and Wisconsin is your first big test.',
      choices: [
        { label: 'Campaign hard as the racket-busting prosecutor', effects: { momentum: 2 } },
        { label: 'Skip it and save money', effects: { money: 300, momentum: -2 } },
      ],
      real: [{ who: 'dewey40', choice: 0, text: 'Dewey won the Wisconsin primary on April 2, 1940, and went on to win most of the primaries.' }] },
    { id: 'france', date: '1940-06-17', target: 'willkie40', title: 'France falls',
      text: 'Hitler\'s armies have overrun France. Britain stands alone, and Republicans who promised to stay out of Europe look out of date.',
      choices: [
        { label: 'Call for all aid to Britain short of war', effects: { momentum: 3 } },
        { label: 'Say America must stay out of it', effects: { momentum: -1 } },
      ],
      real: [{ who: 'willkie40', choice: 0, text: 'Willkie backed aid to Britain. The fall of France hurt the isolationists, and Willkie won on the sixth ballot on June 28.' }] },
    { id: 'third-term', date: '1940-07-16', target: 'fdr40', title: 'A third term',
      text: 'You have never said whether you will run again. The convention in Chicago is waiting.',
      choices: [
        { label: 'Say you have no wish to run and let the delegates draft you', effects: { momentum: 2, org: -1 } },
        { label: 'Announce openly that you want a third term', effects: { momentum: -1 } },
      ],
      real: [{ who: 'fdr40', choice: 0, text: 'Roosevelt sent word that delegates were free to vote for anyone. A voice on the hall speakers chanted "We want Roosevelt," and he was nominated on the first ballot.' }] },
    { id: 'wallace40', date: '1940-07-18', target: 'fdr40', title: 'Your running mate',
      text: 'You want Agriculture Secretary Henry Wallace, a liberal. Many delegates hate the idea.',
      choices: [
        { label: 'Insist on Wallace: threaten to refuse the nomination', effects: { org: -2, momentum: 1 } },
        { label: 'Let the convention pick a Southern conservative', effects: { org: 2, momentum: -1 } },
      ],
      real: [{ who: 'fdr40', choice: 0, text: 'Roosevelt drafted a letter turning down the nomination unless Wallace was chosen. Delegates gave in, and Eleanor Roosevelt spoke to calm the hall.' }] },
    { id: 'elwood', date: '1940-08-17', target: 'willkie40', title: 'Elwood',
      text: 'You will accept the nomination in front of a huge crowd in your Indiana hometown.',
      choices: [
        { label: 'Back a peacetime draft, even though it is unpopular with Republicans', effects: { momentum: 1, org: -1 } },
        { label: 'Oppose the draft', effects: { momentum: 0, org: 1 } },
      ],
      real: [{ who: 'willkie40', choice: 0, text: 'Willkie accepted the nomination in Elwood, Indiana, on August 17, 1940, and supported the draft.' }] },
    { id: 'destroyers', date: '1940-09-03', target: 'fdr40', title: 'Destroyers for Britain',
      text: 'Britain needs warships. You could trade 50 old destroyers for bases, without asking Congress.',
      choices: [
        { label: 'Make the deal by executive agreement', effects: { momentum: 1 } },
        { label: 'Wait until after the election', effects: { momentum: -1 } },
      ],
      real: [{ who: 'fdr40', choice: 0, text: 'Roosevelt announced the destroyers-for-bases deal on September 3, 1940. Willkie backed the idea but attacked how it was done.' }] },
    { id: 'guru', date: '1940-09-20', target: 'willkie40', title: 'Wallace\'s letters',
      text: 'Your campaign has letters Henry Wallace wrote to a mystic, which could make him look foolish.',
      choices: [
        { label: 'Don\'t use them', effects: { org: 1 } },
        { label: 'Leak them to the press', effects: { momentum: 2, flag: 'guru' } },
      ],
      real: [{ who: 'willkie40', choice: 0, text: 'Willkie\'s campaign never released the letters.' }] },
    { id: 'transports', date: '1940-10-22', target: 'willkie40', title: 'Closing the gap',
      text: 'You are behind. Your advisers say the war is your best issue.',
      choices: [
        { label: 'Warn that Roosevelt will take America into the war', effects: { momentum: 2 } },
        { label: 'Stick to the economy', effects: { momentum: 0 } },
      ],
      real: [{ who: 'willkie40', choice: 0, text: 'Willkie warned that if Roosevelt was re-elected, American boys would soon be headed overseas. He gained in the polls.' }] },
    { id: 'boston', date: '1940-10-30', target: 'fdr40', title: 'Boston',
      text: 'Willkie\'s warnings about war are working. Mothers are worried.',
      choices: [
        { label: 'Promise that their boys will not be sent into foreign wars', effects: { momentum: 3 } },
        { label: 'Say you will do whatever it takes to keep America safe', effects: { momentum: 0 } },
      ],
      real: [{ who: 'fdr40', choice: 0, text: 'In Boston on October 30, 1940, Roosevelt told mothers and fathers he would not send their boys into any foreign wars.' }] },

    // Gracie Allen's run (only when you play her).
    { id: 'gracie-train', date: '1940-05-08', target: 'gracie', title: 'The whistle-stop train', game: true,
      text: 'You can take your radio show on a train from Hollywood to Omaha, broadcasting from the back platform.',
      choices: [
        { label: 'Take the train', effects: { momentum: 3, money: -400 } },
        { label: 'Stay in the studio', effects: { org: 2 } },
      ] },
    { id: 'gracie-omaha', date: '1940-05-16', target: 'gracie', title: 'The Surprise Party convention', game: true,
      text: 'Thousands of people have come to your convention in Omaha. Is this still a joke?',
      choices: [
        { label: 'Keep running all the way to November', effects: { momentum: 2, org: 2 } },
        { label: 'Keep it a joke', effects: { momentum: -1 } },
      ] },
  ],
};
