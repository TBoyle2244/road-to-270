// 1988 presidential election.
// Sources: Wikipedia "1988 Democratic Party presidential primaries" (results table, delegate totals, candidate dates),
// "1988 Republican Party presidential primaries" (results table, totals), "1988 United States presidential election"
// (state results, debates); FEC Annual Report 1988 and FEC Record, September 1988 (spending limit and grant);
// Gallup, September 9-11, 1988 (most important problem). 1988 Electoral College apportionment follows the 1980 census.
// One contest per state per party, dated at the first stage that chose national delegates, with every later stage
// added in. Democrats: delegates split by vote share above 15%; Illinois and Pennsylvania elected delegates directly
// by district. Superdelegates are the rest of the 4,105. Republicans: Bush took every delegate in several big Super
// Tuesday states, modeled here as winner-take-all; other rules are simplified to vote share.
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 1988 margin
// with the nominees' home-state and regional pull removed, shifted 12 points toward the Democrats (Dukakis led
// Bush by double digits in July before falling behind).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 1988,
  startDate: '1987-10-05',
  electionDay: '1988-11-08',
  conventions: { D: '1988-07-18', R: '1988-08-15' },
  houseControl: 'D',
  incumbentParty: 'R',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 2053, R: 1139 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are elected directly in each congressional district, so a strong statewide win brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },
  // Unpledged party leaders and elected officials: the rest of the 4,105 after the 3,543 pledged delegates here.
  superdelegates: { D: { count: 562, date: '1988-06-08' } },

  realNominees: { D: { name: 'Michael Dukakis', vp: 'Lloyd Bentsen' }, R: { name: 'George H. W. Bush', vp: 'Dan Quayle' } },
  // Who carried each state in 1988.
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'R', CA: 'R', CO: 'R', CT: 'R', DE: 'R', DC: 'D', FL: 'R', GA: 'R', HI: 'D', ID: 'R', IL: 'R', IN: 'R', IA: 'D', KS: 'R', KY: 'R', LA: 'R', ME: 'R', MD: 'R', MA: 'D', MI: 'R', MN: 'D', MS: 'R', MO: 'R', MT: 'R', NE: 'R', NV: 'R', NH: 'R', NJ: 'R', NM: 'R', NY: 'D', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'D', PA: 'R', RI: 'D', SC: 'R', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'R', VA: 'R', WA: 'D', WV: 'D', WI: 'D', WY: 'R' },
  historicalResult: 'In real life, George H. W. Bush beat Michael Dukakis 426 to 111 electoral votes, 53% to 46%. One West Virginia elector voted for Lloyd Bentsen for president.',
  blurb: 'Reagan is retiring, and Vice President George Bush wants to be the first sitting vice president elected since 1836, but he has to get past Bob Dole and televangelist Pat Robertson. Gary Hart, the Democratic front-runner, quit in May over a scandal and is weighing a comeback. Massachusetts Governor Michael Dukakis is selling the "Massachusetts Miracle," Jesse Jackson is back with a bigger coalition, and the South has invented "Super Tuesday" to pick a moderate.',

  // Issue weights: how much each issue mattered nationally, from the Gallup poll of Sept 9-11, 1988 (budget deficit 12%,
  // the economy 12%, drugs 11%, international war 9%, unemployment 9%). Trade and "values" did not make that list.
  // Appeal numbers and the regional numbers (salience) are game estimates.
  issueSource: 'Gallup, September 1988',
  issues: [
    { id: 'economy', name: 'Jobs and the economy', weight: 1.4, salience: { NE: 1, South: 1, Midwest: 1.3, West: 1 }, options: [
      { id: 'prosperity', label: 'Keep the Reagan prosperity going', lean: 40, appeal: { D: -1.5, R: 3, general: 1.5 }, regions: { South: 1, West: 1 } },
      { id: 'goodjobs', label: 'Good jobs at good wages for the regions left behind', lean: -35, appeal: { D: 2.5, R: -1.5, general: 0.5 }, regions: { Midwest: 1, NE: 0.5 } } ] },
    { id: 'deficit', name: 'The deficit and taxes', weight: 1.1, salience: { NE: 1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'notaxes', label: 'No new taxes', lean: 45, appeal: { D: -1, R: 3, general: 1.5 }, regions: { South: 1, West: 1 } },
      { id: 'ontable', label: 'Cut the deficit, with taxes as a last resort', lean: -25, appeal: { D: 1.5, R: -1.5, general: -0.5 }, regions: { NE: 0.5 } } ] },
    { id: 'drugs', name: 'Drugs and crime', weight: 1.0, salience: { NE: 1.1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'tough', label: 'Get tough: the death penalty and no furloughs for killers', lean: 45, appeal: { D: 0, R: 3, general: 2 }, regions: { South: 1.5, Midwest: 0.5 } },
      { id: 'treatment', label: 'Prevention, treatment and more police, but no death penalty', lean: -40, appeal: { D: 1.5, R: -2, general: -1 }, regions: { NE: 0.5 } } ] },
    { id: 'defense', name: 'Defense and the Soviet Union', weight: 0.9, salience: { NE: 0.9, South: 1.2, Midwest: 1, West: 1.1 }, options: [
      { id: 'strength', label: 'Peace through strength: keep building SDI', lean: 50, appeal: { D: -1, R: 3, general: 1 }, regions: { South: 1.5, West: 1 } },
      { id: 'cuts', label: 'Cut wasteful weapons and slow "Star Wars"', lean: -40, appeal: { D: 2, R: -2, general: 0 }, regions: { NE: 1 } } ] },
    { id: 'trade', name: 'Trade and foreign competition', weight: 0.7, salience: { NE: 1, South: 0.9, Midwest: 1.4, West: 0.9 }, options: [
      { id: 'gettough', label: 'Get tough on unfair trade from Japan and Korea', lean: -15, appeal: { D: 2, R: -0.5, general: 1 }, regions: { Midwest: 1.5 } },
      { id: 'freetrade', label: 'Free trade: let American companies compete', lean: 25, appeal: { D: -0.5, R: 1.5, general: 0 }, regions: { West: 1, South: 0.5 } } ] },
    { id: 'values', name: 'Patriotism and values', weight: 0.6, salience: { NE: 0.8, South: 1.3, Midwest: 1, West: 1 }, options: [
      { id: 'flag', label: 'The flag, the Pledge of Allegiance and family values', lean: 50, appeal: { D: -0.5, R: 2.5, general: 1 }, regions: { South: 1.5, Midwest: 0.5 } },
      { id: 'liberties', label: 'Civil liberties first; competence, not ideology', lean: -40, appeal: { D: 1.5, R: -1.5, general: -0.5 }, regions: { NE: 1, West: 0.5 } } ] },
  ],

  debateQuestions: {
    economy: 'Parts of the country are booming and others are in a slump. What would you do about jobs?',
    deficit: 'The deficit is around 150 billion dollars a year. Will you raise taxes to close it?',
    drugs: 'Crack cocaine is spreading through American cities. What would you do about drugs and crime?',
    defense: 'Gorbachev is talking about arms cuts. Should we keep building the Strategic Defense Initiative?',
    trade: 'The trade deficit is at record levels. Should the U.S. retaliate against unfair trade?',
    values: 'Should teachers be required to lead the Pledge of Allegiance?',
  },

  candidates: [
    { id: 'dukakis', stances: { economy: 'goodjobs', deficit: 'ontable', drugs: 'treatment', defense: 'cuts', trade: 'freetrade', values: 'liberties' }, name: 'Michael Dukakis', party: 'D', home: 'MA', title: 'Governor of Massachusetts', ideology: -35,
      ratings: { money: 85, charisma: 45, organization: 80, debate: 55 }, historicalExit: null },
    { id: 'jackson88', stances: { economy: 'goodjobs', deficit: 'ontable', drugs: 'treatment', defense: 'cuts', trade: 'gettough', values: 'liberties' }, name: 'Jesse Jackson', party: 'D', home: 'IL', title: 'Civil rights leader', ideology: -75,
      ratings: { money: 35, charisma: 80, organization: 35, debate: 70 }, historicalExit: null },
    { id: 'gore', stances: { economy: 'goodjobs', deficit: 'ontable', drugs: 'tough', defense: 'strength', trade: 'freetrade', values: 'flag' }, name: 'Al Gore', party: 'D', home: 'TN', title: 'U.S. Senator, Tennessee', ideology: -5,
      ratings: { money: 55, charisma: 50, organization: 50, debate: 60 }, historicalExit: '1988-04-21' },
    { id: 'gephardt', stances: { economy: 'goodjobs', deficit: 'ontable', drugs: 'treatment', defense: 'cuts', trade: 'gettough', values: 'flag' }, name: 'Dick Gephardt', party: 'D', home: 'MO', title: 'U.S. Representative, Missouri', ideology: -25,
      ratings: { money: 50, charisma: 50, organization: 55, debate: 55 }, historicalExit: '1988-03-29' },
    { id: 'simon', stances: { economy: 'goodjobs', deficit: 'ontable', drugs: 'treatment', defense: 'cuts', trade: 'gettough', values: 'liberties' }, name: 'Paul Simon', party: 'D', home: 'IL', title: 'U.S. Senator, Illinois', ideology: -45,
      ratings: { money: 40, charisma: 40, organization: 40, debate: 50 }, historicalExit: '1988-04-07' },
    { id: 'hart88', stances: { economy: 'goodjobs', deficit: 'ontable', drugs: 'treatment', defense: 'cuts', trade: 'freetrade', values: 'liberties' }, name: 'Gary Hart', party: 'D', home: 'CO', title: 'Former Senator, Colorado', ideology: -25, entryDate: '1987-12-15',
      ratings: { money: 20, charisma: 60, organization: 15, debate: 65 }, historicalExit: '1988-03-12' },
    { id: 'babbitt', stances: { economy: 'goodjobs', deficit: 'ontable', drugs: 'treatment', defense: 'cuts', trade: 'freetrade', values: 'liberties' }, name: 'Bruce Babbitt', party: 'D', home: 'AZ', title: 'Former Governor of Arizona', ideology: -15,
      ratings: { money: 30, charisma: 35, organization: 30, debate: 50 }, historicalExit: '1988-02-18' },
    { id: 'bush88', stances: { economy: 'prosperity', deficit: 'notaxes', drugs: 'tough', defense: 'strength', trade: 'freetrade', values: 'flag' }, name: 'George H. W. Bush', party: 'R', home: 'TX', title: 'Vice President of the United States', ideology: 35,
      ratings: { money: 90, charisma: 45, organization: 90, debate: 55 }, historicalExit: null },
    { id: 'dole88', stances: { economy: 'prosperity', deficit: 'ontable', drugs: 'tough', defense: 'strength', trade: 'freetrade', values: 'flag' }, name: 'Bob Dole', party: 'R', home: 'KS', title: 'Senate Minority Leader', ideology: 40,
      ratings: { money: 70, charisma: 50, organization: 65, debate: 55 }, historicalExit: '1988-03-29' },
    { id: 'robertson', stances: { economy: 'prosperity', deficit: 'notaxes', drugs: 'tough', defense: 'strength', trade: 'freetrade', values: 'flag' }, name: 'Pat Robertson', party: 'R', home: 'VA', title: 'Televangelist, founder of the Christian Broadcasting Network', ideology: 85,
      ratings: { money: 60, charisma: 65, organization: 55, debate: 55 }, historicalExit: '1988-04-06' },
    { id: 'kemp88', stances: { economy: 'prosperity', deficit: 'notaxes', drugs: 'tough', defense: 'strength', trade: 'freetrade', values: 'flag' }, name: 'Jack Kemp', party: 'R', home: 'NY', title: 'U.S. Representative, New York', ideology: 60,
      ratings: { money: 45, charisma: 55, organization: 35, debate: 60 }, historicalExit: '1988-03-10' },
    { id: 'dupont', stances: { economy: 'prosperity', deficit: 'notaxes', drugs: 'tough', defense: 'strength', trade: 'freetrade', values: 'flag' }, name: 'Pete du Pont', party: 'R', home: 'DE', title: 'Former Governor of Delaware', ideology: 50,
      ratings: { money: 35, charisma: 40, organization: 25, debate: 55 }, historicalExit: '1988-02-18' },
    { id: 'haig', name: 'Alexander Haig', party: 'R', home: 'PA', title: 'Former Secretary of State', ideology: 35,
      ratings: { money: 25, charisma: 40, organization: 20, debate: 50 }, historicalExit: '1988-02-12' },
  ],

  // Campaign staff. "with" = who they worked for in 1988; they start on that team.
  // Entries marked (game) are invented hires so every campaign has options. skill (1-5 stars) is a game estimate.
  staff: [
    { id: 'sestrich', skill: 4, name: 'Susan Estrich', role: 'manager', with: 'dukakis' },
    { id: 'tharrison', skill: 4, name: 'Tubby Harrison', role: 'pollster', with: 'dukakis' },
    { id: 'bfarmer', skill: 5, name: 'Bob Farmer', role: 'fundraiser', with: 'dukakis' },
    { id: 'gaustin', skill: 4, name: 'Gerald Austin', role: 'manager', with: 'jackson88' },
    { id: 'latwater88', skill: 5, name: 'Lee Atwater', role: 'manager', with: 'bush88' },
    { id: 'railes', skill: 5, name: 'Roger Ailes', role: 'admaker', with: 'bush88' },
    { id: 'rteeter', skill: 5, name: 'Robert Teeter', role: 'pollster', with: 'bush88' },
    { id: 'rmosbacher88', skill: 5, name: 'Robert Mosbacher', role: 'fundraiser', with: 'bush88' },
    { id: 'bbrock', skill: 4, name: 'Bill Brock', role: 'manager', with: 'dole88' },
    { id: 'rwirthlin88', skill: 5, name: 'Richard Wirthlin', role: 'pollster', with: 'dole88' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former network producer (game)', role: 'press' },
    { id: 'g-press2', skill: 2, name: 'A hometown newspaper editor (game)', role: 'press' },
    { id: 'g-pollster', skill: 2, name: 'A university pollster (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field organizer (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A church-network organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 2, name: 'A direct-mail fundraiser (game)', role: 'fundraiser' },
  ],

  // Endorsers. "real" says what they actually did in 1988; in the game anyone can win them.
  endorsers: [
    { id: 'koch88', name: 'Ed Koch', title: 'Mayor of New York', party: 'D', home: 'NY', weight: 4, ideology: -15, real: 'Backed Gore before the New York primary' },
    { id: 'cuomo88', name: 'Mario Cuomo', title: 'Governor of New York', party: 'D', home: 'NY', weight: 5, ideology: -40, real: 'Stayed neutral in the primaries' },
    { id: 'kirkland88', name: 'Lane Kirkland', title: 'President of the AFL-CIO', party: 'D', home: 'NY', weight: 5, ideology: -40, real: 'The AFL-CIO stayed neutral in the primaries, then backed Dukakis' },
    { id: 'rangel', name: 'Charles Rangel', title: 'U.S. Representative, New York', party: 'D', home: 'NY', weight: 3, ideology: -60, real: 'Backed Jackson' },
    { id: 'jcarter88', name: 'Jimmy Carter', title: 'Former President', party: 'D', home: 'GA', weight: 4, ideology: -15, real: 'Stayed neutral in the primaries' },
    { id: 'rreagan', name: 'Ronald Reagan', title: 'President of the United States', party: 'R', home: 'CA', weight: 6, ideology: 70, real: 'Stayed neutral until Bush clinched, then endorsed him in May' },
    { id: 'falwell', name: 'Jerry Falwell', title: 'Founder of the Moral Majority', party: 'R', home: 'VA', weight: 3, ideology: 90, real: 'Backed Bush' },
    { id: 'laxalt88', name: 'Paul Laxalt', title: 'Former Senator from Nevada', party: 'R', home: 'NV', weight: 3, ideology: 65, real: 'Chaired Dole\'s campaign' },
    { id: 'thurmond88', name: 'Strom Thurmond', title: 'U.S. Senator, South Carolina', party: 'R', home: 'SC', weight: 3, ideology: 75, real: 'Backed Dole' },
    { id: 'gford88', name: 'Gerald Ford', title: 'Former President', party: 'R', home: 'MI', weight: 4, ideology: 25, real: 'Stayed neutral in the primaries' },
  ],

  // Celebrity independents you can run as. Duke Ramsey is invented for the game.
  // Donald Trump is a what-if: a real 1987 "Draft Trump" committee (Mike Dunbar, Portsmouth NH)
  // urged him to run; he spoke in Portsmouth on Oct 22, 1987, said he was not a candidate, and never ran.
  independent: {
    ballotDeadline: '1988-08-31',
    candidates: [
      { id: 'ramsey', name: 'Duke Ramsey', title: 'Super Bowl quarterback turned TV sportscaster (game character)', home: 'PA', ideology: 10, baseShare: 15,
        blurb: 'Two Super Bowl rings and ten years in the broadcast booth made him the most trusted voice on Sunday afternoons. He says Washington needs a two-minute drill, and a lot of fans are ready to sign up.',
        ratings: { money: 75, charisma: 95, organization: 15, debate: 45 } },
      { id: 'trump88', name: 'Donald Trump', title: 'New York real estate developer (What-if)', home: 'NY', ideology: 15, baseShare: 14,
        stances: { trade: 'gettough' },
        blurb: 'What-if: in 1987 a New Hampshire activist started a "Draft Trump" committee, and Trump spent nearly $100,000 on newspaper ads saying America\'s allies should pay for their own defense. He never ran. Here he does, as an independent, saying Japan and the allies are ripping the country off.',
        ratings: { money: 85, charisma: 85, organization: 15, debate: 50 } },
    ],
    vpShortlist: [
      { id: 'ind-alvarez', debate: 55, name: 'Rep. Maria Alvarez (game)', home: 'NM', ideology: -10 },
      { id: 'ind-hollis', debate: 50, name: 'Gen. Frank Hollis (game)', home: 'GA', ideology: 25 },
      { id: 'ind-brandt', debate: 50, name: 'Carl Brandt, steel company chief (game)', home: 'OH', ideology: 15 },
    ],
  },

  // Year-specific text for the How to Play guide and FAQ.
  guide: {
    delegateRules: 'Democrats: delegates split by vote share, but you need at least 15% to win any, and Illinois and Pennsylvania elect delegates directly in each district. About 560 superdelegates, party leaders and elected officials, declare after the last primaries and lean hard toward whoever leads. Republicans: Bush took every delegate in several big Super Tuesday states (modeled as winner-take-all); elsewhere delegates split by vote share. Super Tuesday, March 8, has twenty states voting at once.',
    lateEntrants: 'Gary Hart left the race in May 1987 and jumped back in on December 15. He enters on that date here and gets six weeks to build support before low polls can push him out.',
    matching: 'Matching money started January 1, 1988. Every major candidate took it.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about 3.05 million',
    debatesIntro: 'two real primary debates for each party (the NBC debates in Washington in December 1987, and New York in April for the Democrats), game forums before Super Tuesday, the two Bush–Dukakis debates in Winston-Salem and Los Angeles, and the Bentsen–Quayle vice-presidential debate.',
    eventsSpan: '1987–88',
    whoseEvents: 'Play as Bush and you face the Dan Rather interview and "Read my lips"; play as Dukakis and you face the tank ride and the furlough ads; play as Dole and you decide whether to tell Bush to stop lying about your record.',
    historyExample: 'Dukakis rode in a tank for the cameras, and the footage ended up in a Bush ad.',
    realMoment: 'Some debates include a choice that really happened. Play Dukakis in Los Angeles and you may be offered his calm, policy answer to the question about his wife.',
    realMomentHurts: 'History says find a warmer answer.',
    historyRepeat: 'Dole can beat Bush, Jackson or Gore can win the Democratic nomination, and Dukakis can hold his summer lead.',
    whoFirst: 'George H. W. Bush is the easiest start: the most money and organization, and a strong South on Super Tuesday. Michael Dukakis has money and organization but needs to win over the South. Jesse Jackson, Al Gore and Bob Dole are real challenges.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  // Real campaign-finance rules for 1988 (Federal Election Campaign Act as amended).
  // $23.05M primary limit: FEC Annual Report 1988. $46.1M general grant: FEC Record, September 1988.
  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '1988-01-01', spendingLimit: 23050 },
    general: { publicGrant: 46100, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate at most $1,000 per election.',
      'In the primaries, the government matched individual contributions up to $250 each, up to $11.5 million per candidate.',
      'Candidates taking matching funds could spend about $23.05 million in the primaries.',
      'Each major-party nominee received $46.1 million in public funds for the general election and could not raise private money for their campaign.',
      'About 560 Democratic superdelegates (party leaders and elected officials) went to the convention unpledged.',
    ],
  },

  // Real shortlists: Dukakis's finalists, and the Republicans Bush considered.
  vpShortlist: {
    D: [
      { id: 'bentsen88', debate: 70, name: 'Lloyd Bentsen', home: 'TX', ideology: -5 },
      { id: 'glenn88', debate: 50, name: 'John Glenn', home: 'OH', ideology: -10 },
      { id: 'lhamilton', debate: 55, name: 'Lee Hamilton', home: 'IN', ideology: -15 },
    ],
    R: [
      { id: 'quayle', debate: 35, name: 'Dan Quayle', home: 'IN', ideology: 55 },
      { id: 'doleVp88', debate: 55, name: 'Bob Dole', home: 'KS', ideology: 40 },
      { id: 'kempVp88', debate: 55, name: 'Jack Kemp', home: 'NY', ideology: 60 },
      { id: 'domenici', debate: 50, name: 'Pete Domenici', home: 'NM', ideology: 30 },
      { id: 'edole', debate: 55, name: 'Elizabeth Dole', home: 'NC', ideology: 35 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -1, 'South'), S('AK', 'Alaska', 3, -11, 'West'), S('AZ', 'Arizona', 7, -9, 'West'),
    S('AR', 'Arkansas', 6, 4, 'South'), S('CA', 'California', 47, 8, 'West'), S('CO', 'Colorado', 8, 4, 'West'),
    S('CT', 'Connecticut', 8, 5, 'NE'), S('DE', 'Delaware', 3, -2, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 21, -4, 'South'), S('GA', 'Georgia', 12, -2, 'South'), S('HI', 'Hawaii', 4, 22, 'West'),
    S('ID', 'Idaho', 4, -14, 'West'), S('IL', 'Illinois', 24, 10, 'Midwest'), S('IN', 'Indiana', 12, -8, 'Midwest'),
    S('IA', 'Iowa', 8, 22, 'Midwest'), S('KS', 'Kansas', 7, -1, 'Midwest'), S('KY', 'Kentucky', 9, 6, 'South'),
    S('LA', 'Louisiana', 10, 8, 'South'), S('ME', 'Maine', 4, -1, 'NE'), S('MD', 'Maryland', 10, 7, 'NE'),
    S('MA', 'Massachusetts', 13, 12, 'NE'), S('MI', 'Michigan', 20, 4, 'Midwest'), S('MN', 'Minnesota', 10, 19, 'Midwest'),
    S('MS', 'Mississippi', 7, -3, 'South'), S('MO', 'Missouri', 11, 8, 'Midwest'), S('MT', 'Montana', 4, 6, 'West'),
    S('NE', 'Nebraska', 5, -9, 'Midwest'), S('NV', 'Nevada', 4, -9, 'West'), S('NH', 'New Hampshire', 4, -16, 'NE'),
    S('NJ', 'New Jersey', 16, -4, 'NE'), S('NM', 'New Mexico', 5, 7, 'West'), S('NY', 'New York', 36, 14, 'NE'),
    S('NC', 'North Carolina', 13, 2, 'South'), S('ND', 'North Dakota', 3, -1, 'Midwest'), S('OH', 'Ohio', 23, 1, 'Midwest'),
    S('OK', 'Oklahoma', 8, 1, 'South'), S('OR', 'Oregon', 7, 17, 'West'), S('PA', 'Pennsylvania', 25, 8, 'NE'),
    S('RI', 'Rhode Island', 4, 22, 'NE'), S('SC', 'South Carolina', 8, -6, 'South'), S('SD', 'South Dakota', 3, 6, 'Midwest'),
    S('TN', 'Tennessee', 11, 2, 'South'), S('TX', 'Texas', 29, 7, 'South'), S('UT', 'Utah', 5, -22, 'West'),
    S('VT', 'Vermont', 3, 6, 'NE'), S('VA', 'Virginia', 12, -2, 'South'), S('WA', 'Washington', 10, 14, 'West'),
    S('WV', 'West Virginia', 6, 23, 'South'), S('WI', 'Wisconsin', 11, 16, 'Midwest'), S('WY', 'Wyoming', 3, -11, 'West')
  ],

  calendar: [
    // Democrats (pledged delegates per state, all stages added together)
    C('1988-02-08', 'IA', 'D', 52, 'caucus'), C('1988-02-16', 'NH', 'D', 18, 'primary'), C('1988-02-23', 'MN', 'D', 78, 'caucus'),
    C('1988-02-23', 'SD', 'D', 15, 'primary'), C('1988-02-28', 'ME', 'D', 23, 'caucus'), C('1988-03-01', 'VT', 'D', 14, 'primary'),
    C('1988-03-05', 'WY', 'D', 13, 'caucus'),
    C('1988-03-08', 'AL', 'D', 56, 'primary'), C('1988-03-08', 'AR', 'D', 38, 'primary'), C('1988-03-08', 'FL', 'D', 136, 'primary'),
    C('1988-03-08', 'GA', 'D', 86, 'primary'), C('1988-03-08', 'HI', 'D', 20, 'caucus'), C('1988-03-08', 'ID', 'D', 18, 'caucus'),
    C('1988-03-08', 'KY', 'D', 55, 'primary'), C('1988-03-08', 'LA', 'D', 63, 'primary'), C('1988-03-08', 'MD', 'D', 67, 'primary'),
    C('1988-03-08', 'MA', 'D', 98, 'primary'), C('1988-03-08', 'MS', 'D', 40, 'primary'), C('1988-03-08', 'MO', 'D', 77, 'primary'),
    C('1988-03-08', 'NV', 'D', 16, 'caucus'), C('1988-03-08', 'NC', 'D', 82, 'primary'), C('1988-03-08', 'OK', 'D', 46, 'primary'),
    C('1988-03-08', 'RI', 'D', 22, 'primary'), C('1988-03-08', 'TN', 'D', 70, 'primary'), C('1988-03-08', 'TX', 'D', 183, 'primary'),
    C('1988-03-08', 'VA', 'D', 75, 'primary'), C('1988-03-08', 'WA', 'D', 65, 'caucus'),
    C('1988-03-10', 'AK', 'D', 17, 'caucus'), C('1988-03-12', 'SC', 'D', 47, 'caucus'), C('1988-03-15', 'IL', 'D', 187, 'primary', 'district'),
    C('1988-03-20', 'KS', 'D', 39, 'caucus'), C('1988-03-20', 'PR', 'D', 51, 'primary'), C('1988-03-26', 'MI', 'D', 138, 'caucus'),
    C('1988-03-26', 'ND', 'D', 15, 'caucus'), C('1988-03-29', 'CT', 'D', 59, 'primary'), C('1988-04-04', 'CO', 'D', 49, 'caucus'),
    C('1988-04-05', 'WI', 'D', 81, 'primary'), C('1988-04-16', 'AZ', 'D', 36, 'caucus'), C('1988-04-18', 'DE', 'D', 15, 'caucus'),
    C('1988-04-19', 'NY', 'D', 255, 'primary'), C('1988-04-25', 'UT', 'D', 23, 'caucus'), C('1988-04-26', 'PA', 'D', 178, 'primary', 'district'),
    C('1988-05-03', 'IN', 'D', 79, 'primary'), C('1988-05-03', 'OH', 'D', 159, 'primary'), C('1988-05-03', 'DC', 'D', 16, 'primary'),
    C('1988-05-10', 'NE', 'D', 25, 'primary'), C('1988-05-10', 'WV', 'D', 37, 'primary'), C('1988-05-17', 'OR', 'D', 45, 'primary'),
    C('1988-06-07', 'CA', 'D', 314, 'primary'), C('1988-06-07', 'MT', 'D', 19, 'primary'), C('1988-06-07', 'NJ', 'D', 109, 'primary'),
    C('1988-06-07', 'NM', 'D', 24, 'primary'),
    // Republicans
    C('1988-01-14', 'MI', 'R', 77, 'caucus'), C('1988-02-04', 'HI', 'R', 20, 'caucus'), C('1988-02-07', 'KS', 'R', 34, 'caucus'),
    C('1988-02-08', 'IA', 'R', 37, 'caucus'), C('1988-02-16', 'NH', 'R', 23, 'primary'), C('1988-02-18', 'NV', 'R', 20, 'caucus'),
    C('1988-02-20', 'PR', 'R', 14, 'primary'), C('1988-02-23', 'SD', 'R', 18, 'primary'), C('1988-02-23', 'MN', 'R', 31, 'caucus'),
    C('1988-02-28', 'ME', 'R', 22, 'caucus'), C('1988-03-01', 'AK', 'R', 19, 'caucus'), C('1988-03-01', 'VT', 'R', 17, 'primary'),
    C('1988-03-05', 'SC', 'R', 37, 'primary', 'wta'), C('1988-03-05', 'WY', 'R', 18, 'caucus'),
    C('1988-03-08', 'AL', 'R', 38, 'primary'), C('1988-03-08', 'AR', 'R', 27, 'primary'), C('1988-03-08', 'FL', 'R', 82, 'primary', 'wta'),
    C('1988-03-08', 'GA', 'R', 48, 'primary', 'wta'), C('1988-03-08', 'KY', 'R', 38, 'primary'), C('1988-03-08', 'LA', 'R', 41, 'primary'),
    C('1988-03-08', 'MD', 'R', 41, 'primary', 'wta'), C('1988-03-08', 'MA', 'R', 52, 'primary'), C('1988-03-08', 'MS', 'R', 31, 'primary'),
    C('1988-03-08', 'MO', 'R', 47, 'primary'), C('1988-03-08', 'NC', 'R', 54, 'primary'), C('1988-03-08', 'OK', 'R', 36, 'primary'),
    C('1988-03-08', 'RI', 'R', 21, 'primary'), C('1988-03-08', 'TN', 'R', 45, 'primary'), C('1988-03-08', 'TX', 'R', 111, 'primary', 'wta'),
    C('1988-03-08', 'VA', 'R', 50, 'primary'), C('1988-03-08', 'WA', 'R', 41, 'caucus'),
    C('1988-03-15', 'IL', 'R', 82, 'primary', 'district'), C('1988-03-29', 'CT', 'R', 35, 'primary'), C('1988-04-04', 'CO', 'R', 36, 'caucus'),
    C('1988-04-05', 'WI', 'R', 47, 'primary'), C('1988-04-19', 'NY', 'R', 136, 'primary', 'district'), C('1988-04-23', 'AZ', 'R', 33, 'caucus'),
    C('1988-04-25', 'DE', 'R', 17, 'caucus'), C('1988-04-25', 'UT', 'R', 26, 'caucus'), C('1988-04-26', 'PA', 'R', 96, 'primary', 'district'),
    C('1988-05-03', 'IN', 'R', 51, 'primary'), C('1988-05-03', 'OH', 'R', 88, 'primary'), C('1988-05-03', 'DC', 'R', 14, 'primary'),
    C('1988-05-10', 'NE', 'R', 25, 'primary'), C('1988-05-10', 'WV', 'R', 28, 'primary'), C('1988-05-17', 'OR', 'R', 32, 'primary'),
    C('1988-05-24', 'ID', 'R', 22, 'primary'), C('1988-06-07', 'CA', 'R', 175, 'primary', 'wta'), C('1988-06-07', 'MT', 'R', 20, 'primary'),
    C('1988-06-07', 'NJ', 'R', 64, 'primary'), C('1988-06-07', 'NM', 'R', 26, 'primary'), C('1988-06-14', 'ND', 'R', 16, 'primary'),
  ],

  debates: [
    { date: '1987-12-01', phase: 'primary', party: 'D', title: 'NBC debate, Kennedy Center, Washington', topics: ['economy', 'deficit', 'defense', 'trade'],
      note: 'Tom Brokaw moderated back-to-back debates for both parties on the same night.' },
    { date: '1987-12-01', phase: 'primary', party: 'R', title: 'NBC debate, Kennedy Center, Washington', topics: ['deficit', 'defense', 'economy', 'values'],
      note: 'Tom Brokaw moderated back-to-back debates for both parties on the same night.' },
    { date: '1988-02-29', phase: 'primary', party: 'D', title: 'Super Tuesday forum (game)', topics: ['economy', 'trade', 'drugs', 'defense'] },
    { date: '1988-02-29', phase: 'primary', party: 'R', title: 'Super Tuesday forum (game)', topics: ['deficit', 'drugs', 'values', 'defense'] },
    { date: '1988-04-12', phase: 'primary', party: 'D', title: 'New York debate', topics: ['drugs', 'economy', 'defense', 'trade'],
      note: 'A week before the New York primary. Gore asked Dukakis about the Massachusetts prison furlough program.' },
    { date: '1988-09-25', phase: 'general', title: 'Bush–Dukakis debate, Winston-Salem', topics: ['deficit', 'drugs', 'values', 'defense'] },
    { date: '1988-10-05', phase: 'vp', title: 'Bentsen–Quayle debate, Omaha', topics: ['economy', 'defense', 'drugs'] },
    { date: '1988-10-13', phase: 'general', title: 'Bush–Dukakis debate, Los Angeles', topics: ['drugs', 'deficit', 'defense', 'economy'],
      traps: [{ who: 'dukakis', issue: 'drugs', label: 'Answer the question about your wife calmly, with your record on crime', points: -8,
        feedback: 'Asked if he would favor the death penalty if his wife were raped and murdered, Dukakis gave a calm policy answer. Many viewers found it cold. It really happened.' }] },
  ],

  // Real events. "real" says what the real candidates did.
  events: [
    // Donald Trump what-if events (only when you run as him). Real rows say what really happened.
    { id: 'trump-portsmouth', date: '1987-10-22', target: 'trump88', title: 'The Portsmouth Rotary Club',
      text: 'The Draft Trump committee flies you by helicopter to Yoken\'s restaurant in Portsmouth, New Hampshire, where Dole, Robertson and Kemp have already spoken. The crowd is bigger than theirs, and reporters want to know: are you running?',
      choices: [
        { label: 'Say yes: tell them the country is being ripped off and you\'re in it to win', effects: { momentum: 2, money: -100 } },
        { label: 'Keep them guessing: talk trade and Japan, and deny you\'re running', effects: { momentum: 1 } },
      ],
      real: [{ who: 'trump88', choice: 1, text: 'Trump spoke to the Rotary Club on October 22, 1987, drew a bigger crowd than the declared candidates, and told the Draft Trump committee he was not a candidate.' }] },
    { id: 'trump-artofdeal', date: '1987-11-02', target: 'trump88', title: 'The Art of the Deal',
      text: 'Your book, The Art of the Deal, comes out this month. Your publisher wants a national tour.',
      choices: [
        { label: 'Make the book tour your campaign tour', effects: { momentum: 1, money: 300 } },
        { label: 'Skip the tour and build a campaign staff', effects: { org: 4, money: -200 } },
      ],
      real: [{ who: 'trump88', choice: 0, text: 'The Art of the Deal came out in November 1987 and became a New York Times bestseller. Biographers say the 1987 run talk helped sell it.' }] },
    { id: 'trump-oprah', date: '1988-04-25', target: 'trump88', title: 'On Oprah',
      text: 'Oprah Winfrey asks you on her show whether you would really be president.',
      choices: [
        { label: '"I\'d have a hell of a chance of winning": make the allies-should-pay case', effects: { momentum: 2 } },
        { label: 'Talk about your buildings and keep politics light', effects: { money: 200 } },
      ],
      real: [{ who: 'trump88', choice: 0, text: 'In April 1988 Trump told Oprah he probably wouldn\'t run, but that if he did he\'d have "a hell of a chance of winning," and that he\'d make America\'s allies pay their fair share.' }] },
    { id: 'trump-atwater', date: '1988-08-08', target: 'trump88', title: 'A call to the Bush campaign',
      text: 'Bush is about to pick a running mate. A friend says you could call his campaign manager, Lee Atwater, and ask to be considered.',
      choices: [
        { label: 'Stay independent and keep running', effects: { momentum: 1 } },
        { label: 'Make the call', effects: { momentum: -3 } },
      ],
      real: [{ who: 'trump88', choice: 1, text: 'Trump approached Atwater about being considered for vice president. Bush chose Dan Quayle on August 16.' }] },
    { id: 'wimp', date: '1987-10-12', target: 'bush88', title: 'The "wimp factor"',
      text: 'On the day you announce, Newsweek puts you on its cover with the headline "Fighting the Wimp Factor."',
      choices: [
        { label: 'Laugh it off and stay on message', effects: { momentum: -1 } },
        { label: 'Go after the magazine', effects: { momentum: -2 } },
      ],
      real: [{ who: 'bush88', choice: 0, text: 'Bush announced in Houston on October 12, 1987. The cover angered his family and staff, and the label followed him into 1988.' }] },
    { id: 'black-monday', date: '1987-10-20', target: 'both', title: 'Black Monday',
      text: 'The stock market falls 22.6% in a single day, the worst drop in its history.',
      choices: [
        { label: 'Call for calm and a deal on the deficit', effects: { momentum: 1 } },
        { label: 'Blame Reagan-era borrowing', effects: { momentum: 0 } },
      ],
      real: [{ who: 'bush88', choice: 0, text: 'The economy kept growing, and the crash faded as an issue by 1988.' }] },
    { id: 'hart-returns', date: '1987-12-16', target: 'hart88', title: '"Let\'s let the people decide"',
      text: 'Seven months after leaving the race over a scandal, you are back in New Hampshire with no staff and little money.',
      choices: [
        { label: 'Run on ideas and take no special-interest money', effects: { momentum: 3, money: -50 } },
        { label: 'Rebuild a full campaign first', effects: { org: 3, money: -100 } },
      ],
      real: [{ who: 'hart88', choice: 0, text: 'Hart re-entered on December 15 and briefly led national polls, then won almost no votes and quit again on March 12.' }] },
    { id: 'rather', date: '1988-01-26', target: 'bush88', title: 'The Dan Rather interview',
      text: 'On live CBS News, Dan Rather presses you on the Iran-Contra affair.',
      choices: [
        { label: 'Fight back on the air', effects: { momentum: 4 } },
        { label: 'Answer patiently and let him finish', effects: { momentum: -1 } },
      ],
      real: [{ who: 'bush88', choice: 0, text: 'Bush fought back, reminding Rather of the time he walked off his own set. Many viewers felt the "wimp" image took a hit.' }] },
    { id: 'hyundai', date: '1988-01-28', target: 'gephardt', title: 'The Hyundai ad',
      text: 'Your ad team wants a commercial showing how Korean trade barriers make a $10,000 American car cost $48,000 in Korea.',
      choices: [
        { label: 'Run the trade ad in Iowa', effects: { momentum: 3 } },
        { label: 'Stick to positive ads', effects: { momentum: 0, org: 1 } },
      ],
      real: [{ who: 'gephardt', choice: 0, text: 'Gephardt ran the ad, and his trade message helped him win the Iowa caucuses.' }] },
    { id: 'robertson-iowa', date: '1988-02-09', target: 'robertson', title: 'An invisible army',
      text: 'Your church volunteers put you second in Iowa, ahead of the Vice President. Reporters want to know if you can win.',
      choices: [
        { label: 'Claim your movement is the future of the party', effects: { momentum: 3 } },
        { label: 'Play it down and broaden your message', effects: { momentum: 1, org: 2 } },
      ],
      real: [{ who: 'robertson', choice: 0, text: 'Robertson finished second in Iowa, ahead of Bush, but faded in New Hampshire and on Super Tuesday.' }] },
    { id: 'straddle', date: '1988-02-12', target: 'bush88', title: '"Senator Straddle"',
      text: 'Before New Hampshire, your team wants an ad saying Dole "straddled" on raising taxes.',
      choices: [
        { label: 'Run the ad', effects: { momentum: 3 } },
        { label: 'Stay positive', effects: { momentum: 0 } },
      ],
      real: [{ who: 'bush88', choice: 0, text: 'The "Senator Straddle" ad ran in the last days before New Hampshire, and Bush won the primary.' }] },
    { id: 'stop-lying', date: '1988-02-17', target: 'dole88', title: '"Stop lying about my record"',
      text: 'You lost New Hampshire after the "straddle" ads. On live TV, Tom Brokaw asks if you have anything to say to the Vice President.',
      choices: [
        { label: 'Tell Bush to stop lying about your record', effects: { momentum: -3 } },
        { label: 'Wish him well and move on to the South', effects: { momentum: 0 } },
      ],
      real: [{ who: 'dole88', choice: 0, text: 'Dole snapped "Stop lying about my record," and the line revived his image as a hatchet man.' }] },
    { id: 'jackson-michigan', date: '1988-03-28', target: 'jackson88', title: 'Jackson wins Michigan',
      text: 'You win the Michigan caucuses in a landslide, and for a week you lead in delegates. The press asks if you can be nominated.',
      choices: [
        { label: 'Say your coalition can win in November', effects: { momentum: 3 } },
        { label: 'Reach out to party leaders and superdelegates', effects: { momentum: 1, org: 2 } },
      ],
      real: [{ who: 'jackson88', choice: 0, text: 'Jackson won Michigan on March 26, but Dukakis beat him in Wisconsin a week later and in New York after that.' }] },
    { id: 'furlough', date: '1988-04-12', target: 'gore', title: 'The furlough question',
      text: 'In the New York debate you can ask Dukakis about a Massachusetts program that gave weekend passes to convicted murderers.',
      choices: [
        { label: 'Ask about the furloughs', effects: { momentum: 2, nationalShift: -1 } },
        { label: 'Stick to your own record', effects: { momentum: 0 } },
      ],
      real: [{ who: 'gore', choice: 0, text: 'Gore raised the furloughs. Republicans later built their fall campaign around the issue.' }] },
    { id: 'unity', date: '1988-07-18', target: 'dukakis', title: 'Making peace with Jackson',
      text: 'Jackson learned from reporters that you chose Bentsen, and his delegates are angry as the convention opens.',
      choices: [
        { label: 'Meet him and give his people a role in the campaign', effects: { org: 2, nationalShift: 1 } },
        { label: 'Hold firm: it is your campaign', effects: { momentum: -2 } },
      ],
      real: [{ who: 'dukakis', choice: 0, text: 'Dukakis and Jackson met and reached a unity agreement, and Jackson gave a stirring convention speech.' }] },
    { id: 'read-my-lips', date: '1988-08-18', target: 'bush88', title: '"Read my lips"',
      text: 'Your speechwriter has a line for the acceptance speech: Congress will push you to raise taxes, and you will say no.',
      choices: [
        { label: 'Say it: "Read my lips: no new taxes."', effects: { momentum: 4, nationalShift: 1 } },
        { label: 'Promise to cut the deficit without the pledge', effects: { momentum: 1 } },
      ],
      real: [{ who: 'bush88', choice: 0, text: 'Bush said it on August 18, 1988. It helped him win, and breaking the pledge in 1990 hurt him in 1992.' }] },
    { id: 'quayle-guard', date: '1988-08-19', target: 'R', requiresVp: 'quayle', title: 'Questions about Quayle',
      text: 'Reporters swarm your running mate over how he got into the National Guard during Vietnam.',
      choices: [
        { label: 'Stand by him and let him answer', effects: { momentum: -2 } },
        { label: 'Keep him away from the national press', effects: { momentum: -1, nationalShift: -1 } },
      ],
      real: [{ who: 'bush88', choice: 0, text: 'Bush stood by Quayle. The stories faded, but Quayle stayed a target for comedians.' }] },
    { id: 'pledge', date: '1988-08-24', target: 'bush88', title: 'The Pledge of Allegiance',
      text: 'As governor, Dukakis vetoed a bill requiring teachers to lead the Pledge of Allegiance. Your team wants to make it a theme.',
      choices: [
        { label: 'Make the Pledge a campaign theme', effects: { nationalShift: 1, momentum: 1 } },
        { label: 'Stick to the economy', effects: { momentum: 0 } },
      ],
      real: [{ who: 'bush88', choice: 0, text: 'Bush led crowds in the Pledge and attacked the veto for weeks, putting Dukakis on the defensive.' }] },
    { id: 'harbor', date: '1988-09-01', target: 'bush88', title: 'Boston Harbor',
      text: 'Your team plans a boat tour of polluted Boston Harbor to attack Dukakis on the environment in his own state.',
      choices: [
        { label: 'Take the boat tour', effects: { nationalShift: 1 } },
        { label: 'Skip it', effects: { momentum: 0 } },
      ],
      real: [{ who: 'bush88', choice: 0, text: 'Bush toured the harbor on September 1, and an ad on the harbor\'s pollution followed.' }] },
    { id: 'tank', date: '1988-09-13', target: 'dukakis', title: 'The tank ride',
      text: 'At a defense plant in Michigan, your staff has set up a ride in an M1 tank to show you are strong on defense.',
      choices: [
        { label: 'Put on the helmet and ride for the cameras', effects: { momentum: -3, nationalShift: -1 } },
        { label: 'Tour the plant and skip the ride', effects: { momentum: 0 } },
      ],
      real: [{ who: 'dukakis', choice: 0, text: 'Dukakis rode in the tank wearing an oversized helmet. The footage was mocked and used in a Bush ad.' }] },
    { id: 'furlough-ads', date: '1988-09-22', target: 'dukakis', title: 'The furlough ads',
      text: 'An outside group is running an ad about a Massachusetts murderer who committed new crimes while on furlough. Bush\'s own "Revolving Door" ad is coming.',
      choices: [
        { label: 'Hit back hard right away', effects: { nationalShift: 1, momentum: -1 } },
        { label: 'Stay above it and talk about the economy', effects: { nationalShift: -2 } },
      ],
      real: [{ who: 'dukakis', choice: 1, text: 'Dukakis did not answer for weeks, and the ads did lasting damage.' }] },
    { id: 'jack-kennedy', date: '1988-10-06', target: 'R', requiresVp: 'quayle', title: '"Senator, you\'re no Jack Kennedy"',
      text: 'In the vice-presidential debate, your running mate compared his experience to John Kennedy\'s, and Bentsen cut him down. The clip is everywhere.',
      choices: [
        { label: 'Laugh it off: the top of the ticket is what counts', effects: { momentum: -1 } },
        { label: 'Send Quayle to small towns and keep him off national TV', effects: { momentum: -1, org: 1 } },
      ],
      real: [{ who: 'bush88', choice: 1, text: 'The Bush campaign kept Quayle mostly in smaller markets. Bentsen won the debate, but it barely moved the race.' }] },
    { id: 'liberal', date: '1988-10-30', target: 'dukakis', title: '"I\'m a liberal"',
      text: 'For months you have dodged Bush\'s charge that you are a liberal. Your advisers want you to own the word.',
      choices: [
        { label: 'Say you are a liberal in the tradition of Roosevelt, Truman and Kennedy', effects: { momentum: 2 } },
        { label: 'Keep calling it a label', effects: { momentum: -1 } },
      ],
      real: [{ who: 'dukakis', choice: 0, text: 'Dukakis embraced the word in the last days, and he closed the gap somewhat but lost by eight points.' }] },
  ],
};
