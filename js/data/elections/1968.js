// 1968 presidential election.
// Sources: Wikipedia "1968 United States presidential election" (state results), "1968 Democratic Party presidential
// primaries", "1968 Republican Party presidential primaries", "1968 Republican National Convention" (delegates by
// state), "George Wallace 1968 presidential campaign", "Dick Gregory". Electoral votes follow the 1960 census.
// Nominations: only 15 states held primaries, and many of those were beauty contests or favorite-son races. Most
// delegates were picked by party leaders at state conventions; here those states (dates spread from April to July,
// game) send uncommitted delegates, who choose at the national convention. Primary dates are real.
// Delegates per state: Republican counts are real (Puerto Rico and the Virgin Islands, 8, left out; 667 of 1,333 was
// the real majority). Democratic counts are game estimates in proportion to electoral votes; the 2,622 total and the
// 1,312 needed are real.
// George Wallace runs as a real third party and can carry states, as he carried five in the Deep South.
// Candidate ratings, ideology, issue weights and appeal, and state leans are game estimates.
// lean: + favors Democrats, - favors Republicans, before home-state effects: the real Humphrey-Nixon margin, with
// Wallace's vote given back (40% to Humphrey, 60% to Nixon) and the nominees' home pull removed, shifted 2 points toward Humphrey.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1968,
  startDate: '1968-01-02',
  electionDay: '1968-11-05',
  conventions: { D: '1968-08-26', R: '1968-08-05' },
  houseControl: 'D',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 1312, R: 667 },
  thresholds: { D: 0, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Party leaders pick the delegates, who go to the convention uncommitted and choose a side there.',
  },

  realNominees: { D: { name: 'Hubert Humphrey', vp: 'Edmund Muskie' }, R: { name: 'Richard Nixon', vp: 'Spiro Agnew' } },
  realWinners: { AL: 'T', AK: 'R', AZ: 'R', AR: 'T', CA: 'R', CO: 'R', CT: 'D', DE: 'R', DC: 'D', FL: 'R', GA: 'T', HI: 'D', ID: 'R', IL: 'R', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'T', ME: 'D', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'T', MO: 'R', MT: 'R', NE: 'R', NV: 'R', NH: 'R', NJ: 'R', NM: 'R', NY: 'D', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'R', PA: 'D', RI: 'D', SC: 'R', SD: 'R', TN: 'R', TX: 'D', UT: 'R', VT: 'R', VA: 'R', WA: 'D', WV: 'D', WI: 'R', WY: 'R' },
  realElectoral: { D: 191, R: 301, T: 46 }, // the real electoral vote, including split and faithless electors
  historicalResult: 'In real life, Richard Nixon beat Vice President Hubert Humphrey 301 to 191 electoral votes, 43.4% to 42.7%. George Wallace won 13.5% and carried five Southern states with 46 electoral votes. Humphrey had not run in a single primary.',
  blurb: 'The country is at war in Vietnam and at war with itself. President Johnson is running for a second full term, but Senator Eugene McCarthy is challenging him over the war, and Robert Kennedy is weighing a run. Richard Nixon is attempting a comeback. Governor George Wallace of Alabama is building a third party.',

  // Issue weights and appeal are game estimates, based on the issues the campaigns fought over.
  issueSource: 'the 1968 campaigns (game estimates)',
  issues: [
    { id: 'vietnam', name: 'The Vietnam War', weight: 1.4, salience: { NE: 1.1, South: 0.9, Midwest: 1, West: 1.1 }, options: [
      { id: 'stopbombing', label: 'Stop the bombing and negotiate an end to the war', lean: -35, appeal: { D: 2.5, R: -1.5, general: 1 }, regions: { NE: 1, West: 0.5 } },
      { id: 'honorablepeace', label: 'An honorable end to the war, on our terms', lean: 30, appeal: { D: 0, R: 2, general: 1.5 }, regions: { South: 1, Midwest: 0.5 } } ] },
    { id: 'order', name: 'Law and order', weight: 1.3, salience: { NE: 1, South: 1.2, Midwest: 1.1, West: 1 }, options: [
      { id: 'justice', label: 'Order with justice: end the poverty that breeds riots', lean: -30, appeal: { D: 1.5, R: -1, general: 0 }, regions: { NE: 0.5 } },
      { id: 'crackdown', label: 'Law and order: back the police and stop the riots', lean: 40, appeal: { D: -0.5, R: 2, general: 2 }, regions: { South: 1, Midwest: 1 } } ] },
    { id: 'civilrights', name: 'Civil rights', weight: 1, salience: { NE: 1, South: 1.4, Midwest: 1, West: 0.9 }, options: [
      { id: 'enforce', label: 'Enforce the civil rights laws and open housing', lean: -40, appeal: { D: 2, R: -1, general: 0 }, regions: { NE: 1 } },
      { id: 'statesrights', label: 'Slow down: leave schools and housing to the states', lean: 45, appeal: { D: -1, R: 1, general: 0.5 }, regions: { South: 2 } } ] },
    { id: 'economy', name: 'Taxes and prices', weight: 0.7, salience: { NE: 1, South: 1, Midwest: 1.1, West: 1 }, options: [
      { id: 'greatsociety', label: 'Keep the Great Society and the war on poverty', lean: -30, appeal: { D: 2, R: -1.5, general: 0 }, regions: { NE: 0.5 } },
      { id: 'cutspending', label: 'Cut spending and the new war tax', lean: 30, appeal: { D: -0.5, R: 2, general: 1 }, regions: { Midwest: 0.5 } } ] },
    { id: 'trust', name: 'The credibility gap', weight: 0.6, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'newleaders', label: 'New leadership the country can believe', lean: -10, appeal: { D: 1.5, R: 1, general: 1 }, regions: { West: 0.5 } },
      { id: 'steady', label: 'Steady, experienced hands', lean: 10, appeal: { D: 0.5, R: 0.5, general: 0.5 }, regions: { South: 0.5 } } ] },
  ],

  debateQuestions: {
    vietnam: 'Should the United States stop bombing North Vietnam?',
    order: 'Cities have burned this year. How would you restore order?',
    civilrights: 'What should Washington do about civil rights now?',
    economy: 'Would you keep the new tax that pays for the war?',
    trust: 'Why should Americans believe what you tell them?',
  },

  candidates: [
    { id: 'johnson68', stances: { vietnam: 'honorablepeace', order: 'justice', civilrights: 'enforce', economy: 'greatsociety', trust: 'steady' }, name: 'Lyndon B. Johnson', party: 'D', home: 'TX', title: 'President of the United States', ideology: -25, incumbent: true,
      ratings: { money: 80, charisma: 35, organization: 90, debate: 40 }, historicalExit: '1968-03-31' },
    { id: 'mccarthy68', stances: { vietnam: 'stopbombing', order: 'justice', civilrights: 'enforce', economy: 'greatsociety', trust: 'newleaders' }, name: 'Eugene McCarthy', party: 'D', home: 'MN', title: 'U.S. Senator, Minnesota', ideology: -50,
      ratings: { money: 40, charisma: 50, organization: 50, debate: 55 }, historicalExit: null },
    { id: 'rfk68', stances: { vietnam: 'stopbombing', order: 'justice', civilrights: 'enforce', economy: 'greatsociety', trust: 'newleaders' }, name: 'Robert F. Kennedy', party: 'D', home: 'NY', title: 'U.S. Senator, New York', ideology: -45, entryDate: '1968-03-16',
      ratings: { money: 75, charisma: 85, organization: 70, debate: 60 }, historicalExit: '1968-06-05' },
    { id: 'humphrey68', stances: { vietnam: 'honorablepeace', order: 'justice', civilrights: 'enforce', economy: 'greatsociety', trust: 'steady' }, name: 'Hubert Humphrey', party: 'D', home: 'MN', title: 'Vice President of the United States', ideology: -30, entryDate: '1968-04-27',
      ratings: { money: 70, charisma: 60, organization: 85, debate: 60 }, historicalExit: null },
    { id: 'nixon68', stances: { vietnam: 'honorablepeace', order: 'crackdown', civilrights: 'enforce', economy: 'cutspending', trust: 'newleaders' }, name: 'Richard Nixon', party: 'R', home: 'NY', title: 'Former Vice President', ideology: 25,
      ratings: { money: 85, charisma: 50, organization: 85, debate: 60 }, historicalExit: null },
    { id: 'romney68', stances: { vietnam: 'stopbombing', order: 'justice', civilrights: 'enforce', economy: 'cutspending', trust: 'newleaders' }, name: 'George Romney', party: 'R', home: 'MI', title: 'Governor of Michigan', ideology: 0,
      ratings: { money: 55, charisma: 45, organization: 50, debate: 40 }, historicalExit: '1968-02-28' },
    { id: 'rockefeller68', stances: { vietnam: 'stopbombing', order: 'justice', civilrights: 'enforce', economy: 'greatsociety', trust: 'steady' }, name: 'Nelson Rockefeller', party: 'R', home: 'NY', title: 'Governor of New York', ideology: -5, entryDate: '1968-04-30',
      ratings: { money: 90, charisma: 55, organization: 60, debate: 55 }, historicalExit: null },
    { id: 'reagan68', stances: { vietnam: 'honorablepeace', order: 'crackdown', civilrights: 'statesrights', economy: 'cutspending', trust: 'newleaders' }, name: 'Ronald Reagan', party: 'R', home: 'CA', title: 'Governor of California', ideology: 60,
      ratings: { money: 55, charisma: 80, organization: 35, debate: 65 }, historicalExit: null },
  ],

  // Johnson withdrew on March 31; Humphrey took up his cause and entered on April 27 (see js/engine/handoff.js).
  handoff: { date: '1968-04-27', from: 'johnson68', to: 'humphrey68', title: 'Not seeking re-election',
    guide: 'On March 31, 1968, President Johnson said he would not seek re-election. Vice President Humphrey entered on April 27, too late for most primaries, and won the nomination with delegates chosen by party leaders. Play as Johnson and you decide: if you step aside, Humphrey takes over your campaign at once.',
    guideHelps: 'The new candidate gets +3 momentum and the president\'s delegates, money and staff.',
    guideHurts: 'The new candidate has missed the early primaries.' },

  staff: [
    { id: 'jmitchell68', skill: 4, name: 'John Mitchell', role: 'manager', with: 'nixon68' },
    { id: 'rails', skill: 4, name: 'Roger Ailes', role: 'admaker', with: 'nixon68' },
    { id: 'pbuchanan', skill: 3, name: 'Pat Buchanan', role: 'press', with: 'nixon68' },
    { id: 'lobrien', skill: 5, name: 'Larry O\'Brien', role: 'manager' },
    { id: 'alowenstein', skill: 4, name: 'Allard Lowenstein', role: 'organizer', with: 'mccarthy68' },
    { id: 'tsorensen', skill: 4, name: 'Ted Sorensen', role: 'press', with: 'rfk68' },
    { id: 'g-manager1', skill: 3, name: 'A big-city machine boss (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young antiwar organizer (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former wire-service reporter (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A survey researcher (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field director (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A college-campus organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A direct-mail fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'daley68', name: 'Richard J. Daley', title: 'Mayor of Chicago', party: 'D', home: 'IL', weight: 5, ideology: -10, real: 'Delivered Illinois\'s delegates to Humphrey' },
    { id: 'meany68', name: 'George Meany', title: 'President of the AFL-CIO', party: 'D', home: 'NY', weight: 4, ideology: -15, real: 'The AFL-CIO backed Humphrey' },
    { id: 'tkennedy68', name: 'Ted Kennedy', title: 'U.S. Senator, Massachusetts', party: 'D', home: 'MA', weight: 4, ideology: -45, real: 'Turned down a draft at the convention, then backed Humphrey' },
    { id: 'thurmond', name: 'Strom Thurmond', title: 'U.S. Senator, South Carolina', party: 'R', home: 'SC', weight: 4, ideology: 75, real: 'Backed Nixon and helped hold Southern delegates against Reagan' },
    { id: 'goldwater68', name: 'Barry Goldwater', title: 'Former Senator, Arizona', party: 'R', home: 'AZ', weight: 4, ideology: 70, real: 'Backed Nixon' },
    { id: 'eisenhower', name: 'Dwight D. Eisenhower', title: 'Former President', party: 'R', home: 'KS', weight: 5, ideology: 20, real: 'Endorsed Nixon in July 1968' },
  ],

  thirdParty: [
    { id: 'wallace-t', name: 'George Wallace', title: 'American Independent Party', home: 'AL', ideology: 60, startDate: '1968-02-08', playable: 'wallace68', carries: true,
      share: 13.5, byState: { AL: 65.86, AK: 12.07, AZ: 9.56, AR: 38.65, CA: 6.72, CO: 7.5, CT: 6.1, DE: 13.28, DC: 0.0, FL: 28.53, GA: 42.83, HI: 1.47, ID: 12.55, IL: 8.46, IN: 11.45, IA: 5.69, KS: 10.19, KY: 18.29, LA: 48.32, ME: 1.62, MD: 14.47, MA: 3.73, MI: 10.04, MN: 4.34, MS: 63.46, MO: 11.39, MT: 7.29, NE: 8.36, NV: 13.25, NH: 3.76, NJ: 9.12, NM: 7.86, NY: 5.29, NC: 31.26, ND: 5.75, OH: 11.81, OK: 20.33, OR: 6.06, PA: 7.97, RI: 4.07, SC: 32.3, SD: 4.76, TN: 34.02, TX: 18.97, UT: 6.37, VT: 3.16, VA: 23.64, WA: 7.44, WV: 9.62, WI: 7.56, WY: 8.73 }, draws: { D: 0.4, R: 0.6 },
      real: 'Won 13.5% and carried Alabama, Arkansas, Georgia, Louisiana and Mississippi, 46 electoral votes',
      guide: 'George Wallace ran on his own American Independent Party from February 8, 1968, hoping to deny anyone a majority and force a deal. He won 13.5% and carried five Deep South states. Here he can carry any state where he out-polls both parties.',
      guideHurts: 'He pulls from both parties, a little more from the Republican. If no one reaches 270, the House picks.' },
  ],

  independent: {
    ballotDeadline: '1968-09-15',
    candidates: [
      { id: 'wallace68', name: 'George Wallace', title: 'Former Governor of Alabama (ran in 1968)', home: 'AL', ideology: 60, baseShare: 20,
        stances: { vietnam: 'honorablepeace', order: 'crackdown', civilrights: 'statesrights', economy: 'cutspending', trust: 'newleaders' },
        blurb: 'The segregationist former governor of Alabama, running on his own American Independent Party against "pointy-headed" Washington. He was on the ballot in all 50 states.',
        strengths: 'Strengths: a fierce base in the South and among blue-collar voters, and a fiery speaking style. Weaknesses: his segregationist record repels most voters outside the South, and he has little money.',
        realNote: 'He really ran. He won 13.5% and five states, the last third-party candidate to carry a state.',
        ratings: { money: 40, charisma: 70, organization: 40, debate: 55 } },
      { id: 'gregory', name: 'Dick Gregory', title: 'Comedian and civil rights activist (ran in 1968)', home: 'IL', ideology: -60, baseShare: 24,
        stances: { vietnam: 'stopbombing', order: 'justice', civilrights: 'enforce', economy: 'greatsociety', trust: 'newleaders' },
        blurb: 'The first Black comedian to break through to white audiences, and a civil rights marcher who was jailed in the South. In 1968 he really ran for president as a write-in candidate. Here his campaign catches fire.',
        strengths: 'Strengths: famous, funny and fearless, with a following among young voters and civil rights activists. Weaknesses: no party, little money, and his write-in run reached few ballots.',
        realNote: 'He really ran, as a write-in for the Freedom and Peace Party, and got about 47,000 votes.',
        ratings: { money: 25, charisma: 85, organization: 15, debate: 60 } },
    ],
    vpShortlist: [
      { id: 'lemay', debate: 35, name: 'Curtis LeMay', home: 'CA', ideology: 50, real: true },
      { id: 'ind-gov68', debate: 55, name: 'A former governor who left his party (game)', home: 'OR', ideology: 0 },
      { id: 'ind-minister68', debate: 60, name: 'A civil rights minister (game)', home: 'GA', ideology: -40 },
    ],
  },

  guide: {
    delegateRules: 'Only 15 states held primaries in 1968, and many were beauty contests or favorite-son races. Everywhere else, party leaders picked the delegates at state conventions: they go to the convention uncommitted and choose there, so a candidate who skips the primaries can still win. California and South Dakota were winner-take-all. Democrats need 1,312; Republicans 667.',
    lateEntrants: 'Robert Kennedy entered on March 16, after New Hampshire, and Nelson Rockefeller on April 30. Hubert Humphrey enters on April 27, after President Johnson steps aside.',
    matching: 'There was no federal matching money in 1968.',
    spendingReal: 'no limit',
    debatesIntro: 'one real Democratic debate, Kennedy against McCarthy on ABC before the California primary. There were no general-election debates in 1968: Nixon refused.',
    eventsSpan: '1968',
    whoseEvents: 'Play as Johnson and you face New Hampshire and March 31; play as Kennedy and you face the night Dr. King was killed; play as Humphrey and you face Chicago and Salt Lake City; play as Nixon and you face Laugh-In and the peace talks.',
    historyExample: 'Humphrey broke with Johnson on the bombing in Salt Lake City and nearly caught Nixon.',
    historyRepeat: 'McCarthy or Kennedy can win the nomination, Johnson can stay in, and Wallace can deny anyone a majority.',
    whoFirst: 'Richard Nixon and Hubert Humphrey are the real nominees. Robert Kennedy is the most exciting campaign, and history never decided whether he would have won. George Wallace (Independent) really ran; so did comedian Dick Gregory, as a write-in.',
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
      'Campaigns did not have to report most of their donors.',
      'Both nominees bought television time on a large scale; Nixon\'s ads and staged TV town halls were produced by Roger Ailes.',
    ],
  },

  vpShortlist: {
    D: [
      { id: 'muskie68', debate: 65, name: 'Edmund Muskie', home: 'ME', ideology: -25 },
      { id: 'harris68', debate: 55, name: 'Fred Harris', home: 'OK', ideology: -40 },
      { id: 'shriver68', debate: 55, name: 'Sargent Shriver', home: 'MD', ideology: -35 },
      { id: 'tkennedyVp', debate: 65, name: 'Ted Kennedy', home: 'MA', ideology: -45 },
    ],
    R: [
      { id: 'agnew68', debate: 50, name: 'Spiro Agnew', home: 'MD', ideology: 30 },
      { id: 'volpe', debate: 50, name: 'John Volpe', home: 'MA', ideology: 0 },
      { id: 'hatfield', debate: 55, name: 'Mark Hatfield', home: 'OR', ideology: -5 },
    ],
  },

  states: [
    S('AL', 'Alabama', 10, -6, 'South'), S('AK', 'Alaska', 3, -3, 'West'), S('AZ', 'Arizona', 5, -20, 'West'),
    S('AR', 'Arkansas', 6, -6, 'South'), S('CA', 'California', 40, -2, 'West'), S('CO', 'Colorado', 6, -9, 'West'),
    S('CT', 'Connecticut', 8, 8, 'NE'), S('DE', 'Delaware', 3, -2, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 14, -13, 'South'), S('GA', 'Georgia', 12, -10, 'South'), S('HI', 'Hawaii', 4, 23, 'West'),
    S('ID', 'Idaho', 4, -27, 'West'), S('IL', 'Illinois', 26, -5, 'Midwest'), S('IN', 'Indiana', 13, -15, 'Midwest'),
    S('IA', 'Iowa', 9, -13, 'Midwest'), S('KS', 'Kansas', 7, -22, 'Midwest'), S('KY', 'Kentucky', 9, -8, 'South'),
    S('LA', 'Louisiana', 10, -3, 'South'), S('ME', 'Maine', 4, 16, 'NE'), S('MD', 'Maryland', 10, 3, 'NE'),
    S('MA', 'Massachusetts', 14, 33, 'NE'), S('MI', 'Michigan', 21, 5, 'Midwest'), S('MN', 'Minnesota', 10, 6, 'Midwest'),
    S('MS', 'Mississippi', 7, -1, 'South'), S('MO', 'Missouri', 12, -3, 'Midwest'), S('MT', 'Montana', 4, -8, 'West'),
    S('NE', 'Nebraska', 5, -30, 'Midwest'), S('NV', 'Nevada', 3, -9, 'West'), S('NH', 'New Hampshire', 4, -5, 'NE'),
    S('NJ', 'New Jersey', 17, 0, 'NE'), S('NM', 'New Mexico', 4, -12, 'West'), S('NY', 'New York', 43, 14, 'NE'),
    S('NC', 'North Carolina', 13, -15, 'South'), S('ND', 'North Dakota', 4, -19, 'Midwest'), S('OH', 'Ohio', 26, -5, 'Midwest'),
    S('OK', 'Oklahoma', 8, -18, 'South'), S('OR', 'Oregon', 6, -5, 'West'), S('PA', 'Pennsylvania', 29, 6, 'NE'),
    S('RI', 'Rhode Island', 4, 35, 'NE'), S('SC', 'South Carolina', 8, -13, 'South'), S('SD', 'South Dakota', 4, -12, 'Midwest'),
    S('TN', 'Tennessee', 11, -15, 'South'), S('TX', 'Texas', 25, -1, 'South'), S('UT', 'Utah', 4, -19, 'West'),
    S('VT', 'Vermont', 3, -6, 'NE'), S('VA', 'Virginia', 12, -14, 'South'), S('WA', 'Washington', 9, 3, 'West'),
    S('WV', 'West Virginia', 7, 9, 'South'), S('WI', 'Wisconsin', 12, -5, 'Midwest'), S('WY', 'Wyoming', 3, -20, 'West')
  ],

  calendar: [
    C('1968-03-12', 'NH', 'D', 19, 'primary'), C('1968-04-01', 'AK', 'D', 15, 'caucus', 'uncommitted'), C('1968-04-02', 'WI', 'D', 58, 'primary'),
    C('1968-04-05', 'GA', 'D', 58, 'caucus', 'uncommitted'), C('1968-04-06', 'AR', 'D', 29, 'caucus', 'uncommitted'), C('1968-04-11', 'CO', 'D', 29, 'caucus', 'uncommitted'),
    C('1968-04-16', 'DE', 'D', 15, 'caucus', 'uncommitted'), C('1968-04-17', 'AL', 'D', 49, 'caucus', 'uncommitted'), C('1968-04-21', 'HI', 'D', 19, 'caucus', 'uncommitted'),
    C('1968-04-22', 'AZ', 'D', 24, 'caucus', 'uncommitted'), C('1968-04-23', 'PA', 'D', 141, 'primary', 'uncommitted'), C('1968-04-27', 'CT', 'D', 39, 'caucus', 'uncommitted'),
    C('1968-04-30', 'MA', 'D', 68, 'primary'), C('1968-05-03', 'MN', 'D', 49, 'caucus', 'uncommitted'), C('1968-05-04', 'KY', 'D', 44, 'caucus', 'uncommitted'),
    C('1968-05-07', 'DC', 'D', 15, 'primary'), C('1968-05-07', 'IN', 'D', 63, 'primary'), C('1968-05-07', 'OH', 'D', 127, 'primary', 'uncommitted'),
    C('1968-05-09', 'MD', 'D', 49, 'caucus', 'uncommitted'), C('1968-05-10', 'IA', 'D', 44, 'caucus', 'uncommitted'), C('1968-05-14', 'MI', 'D', 102, 'caucus', 'uncommitted'),
    C('1968-05-14', 'NE', 'D', 24, 'primary'), C('1968-05-14', 'WV', 'D', 34, 'primary', 'uncommitted'), C('1968-05-15', 'KS', 'D', 34, 'caucus', 'uncommitted'),
    C('1968-05-20', 'LA', 'D', 49, 'caucus', 'uncommitted'), C('1968-05-25', 'ME', 'D', 19, 'caucus', 'uncommitted'), C('1968-05-26', 'ID', 'D', 19, 'caucus', 'uncommitted'),
    C('1968-05-28', 'FL', 'D', 68, 'primary', 'uncommitted'), C('1968-05-28', 'OR', 'D', 29, 'primary'), C('1968-06-02', 'ND', 'D', 19, 'caucus', 'uncommitted'),
    C('1968-06-04', 'CA', 'D', 200, 'primary', 'wta'), C('1968-06-04', 'NJ', 'D', 83, 'primary', 'uncommitted'), C('1968-06-04', 'SD', 'D', 19, 'primary', 'wta'),
    C('1968-06-07', 'NV', 'D', 15, 'caucus', 'uncommitted'), C('1968-06-08', 'MS', 'D', 34, 'caucus', 'uncommitted'), C('1968-06-11', 'IL', 'D', 127, 'primary', 'uncommitted'),
    C('1968-06-12', 'RI', 'D', 19, 'caucus', 'uncommitted'), C('1968-06-13', 'NC', 'D', 63, 'caucus', 'uncommitted'), C('1968-06-18', 'NM', 'D', 19, 'caucus', 'uncommitted'),
    C('1968-06-18', 'NY', 'D', 210, 'primary'), C('1968-06-19', 'MO', 'D', 58, 'caucus', 'uncommitted'), C('1968-06-23', 'OK', 'D', 39, 'caucus', 'uncommitted'),
    C('1968-06-24', 'MT', 'D', 19, 'caucus', 'uncommitted'), C('1968-07-01', 'SC', 'D', 39, 'caucus', 'uncommitted'), C('1968-07-05', 'WY', 'D', 15, 'caucus', 'uncommitted'),
    C('1968-07-06', 'TX', 'D', 122, 'caucus', 'uncommitted'), C('1968-07-11', 'VA', 'D', 58, 'caucus', 'uncommitted'), C('1968-07-16', 'WA', 'D', 44, 'caucus', 'uncommitted'),
    C('1968-07-17', 'TN', 'D', 54, 'caucus', 'uncommitted'), C('1968-07-22', 'UT', 'D', 19, 'caucus', 'uncommitted'), C('1968-07-27', 'VT', 'D', 15, 'caucus', 'uncommitted'),
    C('1968-03-12', 'NH', 'R', 8, 'primary'), C('1968-04-01', 'AK', 'R', 12, 'caucus', 'uncommitted'), C('1968-04-02', 'WI', 'R', 30, 'primary'),
    C('1968-04-05', 'GA', 'R', 30, 'caucus', 'uncommitted'), C('1968-04-06', 'AR', 'R', 18, 'caucus', 'uncommitted'), C('1968-04-10', 'IA', 'R', 24, 'caucus', 'uncommitted'),
    C('1968-04-11', 'CO', 'R', 18, 'caucus', 'uncommitted'), C('1968-04-16', 'DE', 'R', 12, 'caucus', 'uncommitted'), C('1968-04-17', 'AL', 'R', 26, 'caucus', 'uncommitted'),
    C('1968-04-21', 'HI', 'R', 14, 'caucus', 'uncommitted'), C('1968-04-22', 'AZ', 'R', 16, 'caucus', 'uncommitted'), C('1968-04-23', 'PA', 'R', 64, 'primary'),
    C('1968-04-27', 'CT', 'R', 16, 'caucus', 'uncommitted'), C('1968-04-30', 'MA', 'R', 34, 'primary'), C('1968-05-03', 'MN', 'R', 26, 'caucus', 'uncommitted'),
    C('1968-05-04', 'KY', 'R', 24, 'caucus', 'uncommitted'), C('1968-05-07', 'DC', 'R', 9, 'primary'), C('1968-05-07', 'IN', 'R', 26, 'primary'),
    C('1968-05-07', 'OH', 'R', 58, 'primary', 'uncommitted'), C('1968-05-09', 'MD', 'R', 26, 'caucus', 'uncommitted'), C('1968-05-14', 'MI', 'R', 48, 'caucus', 'uncommitted'),
    C('1968-05-14', 'NE', 'R', 16, 'primary'), C('1968-05-15', 'KS', 'R', 20, 'caucus', 'uncommitted'), C('1968-05-19', 'MO', 'R', 24, 'caucus', 'uncommitted'),
    C('1968-05-20', 'LA', 'R', 26, 'caucus', 'uncommitted'), C('1968-05-25', 'ME', 'R', 14, 'caucus', 'uncommitted'), C('1968-05-26', 'ID', 'R', 14, 'caucus', 'uncommitted'),
    C('1968-05-28', 'FL', 'R', 34, 'primary', 'uncommitted'), C('1968-05-28', 'OR', 'R', 18, 'primary'), C('1968-06-01', 'RI', 'R', 14, 'caucus', 'uncommitted'),
    C('1968-06-02', 'ND', 'R', 8, 'caucus', 'uncommitted'), C('1968-06-04', 'CA', 'R', 86, 'primary', 'wta'), C('1968-06-04', 'NJ', 'R', 40, 'primary'),
    C('1968-06-04', 'SD', 'R', 14, 'primary'), C('1968-06-07', 'NV', 'R', 12, 'caucus', 'uncommitted'), C('1968-06-08', 'MS', 'R', 20, 'caucus', 'uncommitted'),
    C('1968-06-11', 'IL', 'R', 58, 'primary'), C('1968-06-12', 'OK', 'R', 22, 'caucus', 'uncommitted'), C('1968-06-13', 'NC', 'R', 26, 'caucus', 'uncommitted'),
    C('1968-06-18', 'NM', 'R', 14, 'caucus', 'uncommitted'), C('1968-06-23', 'NY', 'R', 92, 'caucus', 'uncommitted'), C('1968-06-24', 'MT', 'R', 14, 'caucus', 'uncommitted'),
    C('1968-07-05', 'WA', 'R', 24, 'caucus', 'uncommitted'), C('1968-07-06', 'TN', 'R', 28, 'caucus', 'uncommitted'), C('1968-07-10', 'WY', 'R', 12, 'caucus', 'uncommitted'),
    C('1968-07-11', 'UT', 'R', 8, 'caucus', 'uncommitted'), C('1968-07-16', 'VT', 'R', 12, 'caucus', 'uncommitted'), C('1968-07-17', 'SC', 'R', 22, 'caucus', 'uncommitted'),
    C('1968-07-21', 'WV', 'R', 14, 'caucus', 'uncommitted'), C('1968-07-22', 'TX', 'R', 56, 'caucus', 'uncommitted'), C('1968-07-27', 'VA', 'R', 24, 'caucus', 'uncommitted')
  ],

  debates: [
    { date: '1968-06-01', phase: 'primary', party: 'D', title: 'ABC debate, San Francisco', topics: ['vietnam', 'order', 'civilrights', 'trust'], participants: ['rfk68', 'mccarthy68'],
      note: 'Kennedy and McCarthy, three days before the California primary.' },
  ],

  events: [
    { id: 'write-in', date: '1968-03-12', target: 'johnson68', title: 'New Hampshire',
      text: 'Eugene McCarthy is campaigning against the war in New Hampshire. You are not on the ballot.',
      choices: [
        { label: 'Stay off the ballot and let supporters write you in', effects: { momentum: -3 } },
        { label: 'Fly in and campaign yourself', effects: { momentum: 1, money: -400 } },
      ],
      real: [{ who: 'johnson68', choice: 0, text: 'Johnson won as a write-in, 49.6% to McCarthy\'s 42.2%. It was seen as a defeat, and Robert Kennedy entered four days later.' }] },
    { id: 'not-seek', date: '1968-03-31', target: 'johnson68', title: 'An address to the nation',
      text: 'The war is going badly, and your own party is turning on you. You are about to address the nation on Vietnam.',
      choices: [
        { label: '"I shall not seek, and I will not accept, the nomination of my party"', effects: { handoff: true } },
        { label: 'Announce a bombing pause and stay in the race', effects: { momentum: 1 } },
      ],
      real: [{ who: 'johnson68', choice: 0, text: 'Johnson ended his address of March 31, 1968, by withdrawing from the race. Vice President Humphrey entered on April 27.' }] },
    { id: 'mlk', date: '1968-04-04', target: 'rfk68', title: 'Indianapolis',
      text: 'You are about to speak to a mostly Black crowd in Indianapolis. They do not know yet that Dr. Martin Luther King Jr. has been shot and killed. Police warn you not to go.',
      choices: [
        { label: 'Go, break the news yourself and speak from the heart', effects: { momentum: 3 } },
        { label: 'Cancel the rally', effects: { momentum: -1 } },
      ],
      real: [{ who: 'rfk68', choice: 0, text: 'Kennedy told the crowd and spoke of his own brother\'s death. Indianapolis stayed calm that night while riots broke out in more than 100 cities.' }] },
    { id: 'politics-joy', date: '1968-04-27', target: 'humphrey68', title: 'Your announcement',
      text: 'You are entering the race in a year of war, riots and assassination.',
      choices: [
        { label: 'Promise "the politics of happiness, the politics of joy"', effects: { momentum: -1 } },
        { label: 'Speak soberly about a divided country', effects: { momentum: 1 } },
      ],
      real: [{ who: 'humphrey68', choice: 0, text: 'Humphrey spoke of "the politics of joy." Critics called it badly out of touch with the moment.' }] },
    { id: 'chicago', date: '1968-08-28', target: 'humphrey68', title: 'Chicago',
      text: 'Outside your convention hall, police are beating antiwar protesters on live TV. Inside, delegates are shouting at Mayor Daley.',
      choices: [
        { label: 'Stand with the mayor and the police', effects: { momentum: -3 } },
        { label: 'Condemn the violence and meet the protesters\' leaders', effects: { momentum: -1, org: -3 } },
      ],
      real: [{ who: 'humphrey68', choice: 0, text: 'Humphrey defended Daley and the police. He left Chicago with his party split and far behind Nixon.' }] },
    { id: 'salt-lake', date: '1968-09-30', target: 'humphrey68', title: 'Salt Lake City',
      text: 'You are 15 points behind. Your antiwar base will not back you as long as you defend President Johnson\'s war policy.',
      choices: [
        { label: 'Break with Johnson: stop the bombing as a risk for peace', effects: { momentum: 4 } },
        { label: 'Stay loyal to the president', effects: { momentum: -1 } },
      ],
      real: [{ who: 'humphrey68', choice: 0, text: 'Humphrey said in Salt Lake City that he would stop the bombing. He rose steadily in the polls and almost caught Nixon.' }] },
    { id: 'laugh-in', date: '1968-09-16', target: 'nixon68', title: 'Laugh-In',
      text: 'TV\'s hottest comedy show wants you to deliver its catchphrase.',
      choices: [
        { label: 'Say it: "Sock it to me?"', effects: { momentum: 2 } },
        { label: 'Turn it down as beneath a candidate for president', effects: {} },
      ],
      real: [{ who: 'nixon68', choice: 0, text: 'Nixon appeared on Rowan & Martin\'s Laugh-In on September 16, 1968. Humphrey turned down the same offer.' }] },
    { id: 'law-order-ad', date: '1968-10-01', target: 'nixon68', title: 'The law-and-order ads',
      text: 'Your ad team has made TV ads of burning cities and protest, with your voice promising order.',
      choices: [
        { label: 'Run them nationwide', effects: { momentum: 2, money: -1000 } },
        { label: 'Run upbeat ads about yourself instead', effects: { momentum: 1, money: -1000 } },
      ],
      real: [{ who: 'nixon68', choice: 0, text: 'Nixon\'s campaign ran law-and-order ads all fall and won Southern and suburban voters who might have gone to Wallace.' }] },
    { id: 'peace-talks', date: '1968-10-31', target: 'nixon68', title: 'The peace talks',
      text: 'President Johnson has halted the bombing, and peace talks may start days before the election. A peace deal could elect Humphrey.',
      choices: [
        { label: 'Have a go-between urge South Vietnam to hold out for a better deal under you', effects: { momentum: 1, flag: 'chennault' } },
        { label: 'Back the talks publicly', effects: { momentum: -1 } },
      ],
      real: [{ who: 'nixon68', choice: 0, text: 'Through Anna Chennault, Nixon\'s campaign urged South Vietnam to wait. South Vietnam refused to join the talks on November 2. Johnson called it treason in private but never said so publicly.' }] },

    // Wallace's real run (only when you play him).
    { id: 'lemay-bomb', date: '1968-10-03', target: 'wallace68', title: 'Your running mate\'s press conference', requiresVp: true,
      text: 'At the press conference introducing your running mate, a reporter asks about nuclear weapons in Vietnam.',
      choices: [
        { label: 'Let him answer frankly', effects: { momentum: -3 } },
        { label: 'Step in and answer yourself', effects: { momentum: -1 } },
      ],
      real: [{ who: 'wallace68', choice: 0, text: 'This happened with General Curtis LeMay, who said he would use nuclear weapons if needed. Wallace\'s support fell for the rest of the race.' }] },
    { id: 'wallace-hecklers', date: '1968-10-24', target: 'wallace68', title: 'Madison Square Garden',
      text: 'Twenty thousand fans and hundreds of protesters are waiting for you in New York.',
      choices: [
        { label: 'Take on the hecklers from the stage', effects: { momentum: 2 } },
        { label: 'Stick to the speech', effects: { momentum: 1 } },
      ],
      real: [{ who: 'wallace68', choice: 0, text: 'Wallace drew about 20,000 to Madison Square Garden on October 24, 1968, and traded insults with protesters.' }] },

    // Dick Gregory's run (only when you play him).
    { id: 'gregory-bills', date: '1968-06-10', target: 'gregory', title: 'Campaign money', game: true,
      text: 'You need money and attention.',
      choices: [
        { label: 'Print fake dollar bills with your face on them', effects: { momentum: 2, money: -300 } },
        { label: 'Tour college campuses for speaking fees', effects: { money: 1200 } },
      ] },
    { id: 'gregory-fast', date: '1968-07-15', target: 'gregory', title: 'A fast for peace', game: true,
      text: 'You are thinking of a hunger strike against the war.',
      choices: [
        { label: 'Fast until the convention', effects: { momentum: 2, org: -2 } },
        { label: 'March with the protesters in Chicago instead', effects: { momentum: 1, org: 2 } },
      ] },
  ],
};
