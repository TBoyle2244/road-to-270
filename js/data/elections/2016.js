// 2016 presidential election.
// Sources: Wikipedia "2016 Democratic Party presidential primaries" (calendar, pledged delegates, 4,763 delegates,
// candidate dates), "2016 Republican Party presidential primaries" (2,472 delegates, 1,237 to win, candidate dates,
// winner-take-all states), "2016 United States presidential election" (state results); FEC (the $2,700 contribution
// limit); Toner and Trainer in Sabato's "Trumped" (primary limit about $48 million, general grant about $96 million;
// neither nominee took either); national exit poll, November 8, 2016. Electoral votes follow the 2010 census.
// Republican delegate counts by state are from the party's 2016 allocation (states only, plus Puerto Rico; worth
// re-checking, see docs). Democratic superdelegates are the rest of the 4,763.
// Maine and Nebraska are modeled winner-take-all; Trump really won one Maine elector (the 2nd district).
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 2016
// Clinton-minus-Trump margin with the third-party pull added back, shifted not at all (see docs). Both nominees were from
// New York, so the home-state pulls cancel.

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 2016,
  startDate: '2015-09-14',
  electionDay: '2016-11-08',
  conventions: { D: '2016-07-25', R: '2016-07-18' },
  houseControl: 'R',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 2382, R: 1237 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are elected directly in each congressional district, so a strong statewide win brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },
  superdelegates: { D: { count: 751, date: '2016-06-15' } },

  realNominees: { D: { name: 'Hillary Clinton', vp: 'Tim Kaine' }, R: { name: 'Donald Trump', vp: 'Mike Pence' } },
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'R', CA: 'D', CO: 'D', CT: 'D', DE: 'D', DC: 'D', FL: 'R', GA: 'R', HI: 'D', ID: 'R', IL: 'D', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'R', ME: 'D', MD: 'D', MA: 'D', MI: 'R', MN: 'D', MS: 'R', MO: 'R', MT: 'R', NE: 'R', NV: 'D', NH: 'D', NJ: 'D', NM: 'D', NY: 'D', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'D', PA: 'R', RI: 'D', SC: 'R', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'D', VA: 'D', WA: 'D', WV: 'R', WI: 'R', WY: 'R' },
  historicalResult: 'In real life, Donald Trump beat Hillary Clinton 304 to 227 electoral votes, after seven electors broke their pledges, while Clinton won the national popular vote 48.2% to 46.1%. Trump narrowly carried Pennsylvania, Michigan and Wisconsin. Gary Johnson won 3.3%, Jill Stein 1.1%, and Evan McMullin 21.5% in Utah.',
  blurb: 'President Obama is finishing his second term. Former Secretary of State Hillary Clinton is the Democratic favorite, but Senator Bernie Sanders, a democratic socialist from Vermont, is drawing huge crowds. Seventeen Republicans entered the race: Jeb Bush has the most money, Ted Cruz the most organized conservatives, Marco Rubio the establishment\'s hopes, and businessman and TV star Donald Trump leads the polls.',

  // Issue weights: the most important issue facing the country, national exit poll of November 8, 2016: the economy
  // 52%, terrorism 18%, foreign policy 13%, immigration 13%. Trade and health care were not on the list; their weights
  // are game estimates. Appeal numbers and regional numbers (salience) are game estimates.
  issueSource: 'national exit poll, November 2016',
  issues: [
    { id: 'economy', name: 'The economy', weight: 1.8, salience: { NE: 1, South: 1, Midwest: 1.2, West: 1 }, options: [
      { id: 'buildon', label: 'Build on the recovery: raise the minimum wage and invest in jobs', lean: -25, appeal: { D: 2.5, R: -1.5, general: 1 }, regions: { NE: 0.5, West: 0.5 } },
      { id: 'bigchange', label: 'Shake things up: cut taxes and regulations to bring jobs back', lean: 35, appeal: { D: -1.5, R: 2.5, general: 1 }, regions: { Midwest: 1, South: 0.5 } } ] },
    { id: 'terror', name: 'Terrorism', weight: 0.9, salience: { NE: 1.1, South: 1.1, Midwest: 1, West: 0.9 }, options: [
      { id: 'allies', label: 'Defeat ISIS with our allies, without religious tests', lean: -25, appeal: { D: 2, R: -1, general: 0.5 }, regions: { NE: 0.5, West: 0.5 } },
      { id: 'tough', label: 'Get tough on ISIS and tighten vetting of people entering the country', lean: 40, appeal: { D: -1, R: 2.5, general: 1 }, regions: { South: 1 } } ] },
    { id: 'world', name: 'Foreign policy', weight: 0.7, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'steady', label: 'Steady, experienced leadership and strong alliances', lean: -15, appeal: { D: 2, R: 0, general: 1 }, regions: { NE: 0.5 } },
      { id: 'americafirst16', label: 'America First: make allies pay their share', lean: 35, appeal: { D: -1, R: 2, general: 0.5 }, regions: { Midwest: 0.5, South: 0.5 } } ] },
    { id: 'immigration', name: 'Immigration', weight: 0.7, salience: { NE: 0.9, South: 1.1, Midwest: 1, West: 1.1 }, options: [
      { id: 'pathway', label: 'A path to citizenship for undocumented immigrants', lean: -35, appeal: { D: 2.5, R: -1.5, general: 0.5 }, regions: { West: 1, NE: 0.5 } },
      { id: 'wall', label: 'Build a wall on the southern border', lean: 45, appeal: { D: -2, R: 3, general: 0.5 }, regions: { South: 1, Midwest: 0.5 } } ] },
    { id: 'trade', name: 'Trade', weight: 0.6, salience: { NE: 0.9, South: 0.9, Midwest: 1.5, West: 0.9 }, options: [
      { id: 'stoptpp', label: 'Oppose the Pacific trade deal (TPP) and protect American workers', lean: 0, appeal: { D: 1.5, R: 1, general: 1.5 }, regions: { Midwest: 1.5 } },
      { id: 'freetrade16', label: 'Free-trade deals open markets for American goods', lean: 25, appeal: { D: -0.5, R: 0.5, general: -0.5 }, regions: { West: 0.5 } } ] },
    { id: 'health', name: 'Health care', weight: 0.5, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'fixaca', label: 'Keep the Affordable Care Act and fix it', lean: -35, appeal: { D: 2, R: -2, general: 0.5 }, regions: { NE: 1 } },
      { id: 'repeal16', label: 'Repeal and replace Obamacare', lean: 45, appeal: { D: -2, R: 3, general: 0.5 }, regions: { South: 1 } } ] },
  ],

  debateQuestions: {
    economy: 'How will you bring good-paying jobs back to places that have lost them?',
    terror: 'How would you defeat ISIS?',
    world: 'Should America keep its commitments to NATO allies?',
    immigration: 'What would you do about the 11 million undocumented immigrants in the country?',
    trade: 'Should the United States approve the Trans-Pacific Partnership?',
    health: 'Premiums under the Affordable Care Act are rising. What would you do?',
  },

  candidates: [
    { id: 'hclinton16', stances: { economy: 'buildon', terror: 'allies', world: 'steady', immigration: 'pathway', trade: 'stoptpp', health: 'fixaca' }, name: 'Hillary Clinton', party: 'D', home: 'NY', title: 'Former Secretary of State', ideology: -25, noMatching: true, noGeneralGrant: true,
      ratings: { money: 95, charisma: 55, organization: 95, debate: 75 }, historicalExit: null },
    { id: 'sanders', stances: { economy: 'buildon', terror: 'allies', world: 'steady', immigration: 'pathway', trade: 'stoptpp', health: 'fixaca' }, name: 'Bernie Sanders', party: 'D', home: 'VT', title: 'U.S. Senator, Vermont', ideology: -70, noMatching: true,
      ratings: { money: 85, charisma: 80, organization: 65, debate: 65 }, historicalExit: '2016-07-26' },
    { id: 'omalley', stances: { economy: 'buildon', terror: 'allies', world: 'steady', immigration: 'pathway', trade: 'stoptpp', health: 'fixaca' }, name: 'Martin O\'Malley', party: 'D', home: 'MD', title: 'Former Governor of Maryland', ideology: -35,
      ratings: { money: 25, charisma: 45, organization: 30, debate: 55 }, historicalExit: '2016-02-01' },
    { id: 'webb', stances: { economy: 'buildon', terror: 'tough', world: 'steady', immigration: 'pathway', trade: 'stoptpp', health: 'fixaca' }, name: 'Jim Webb', party: 'D', home: 'VA', title: 'Former Senator from Virginia', ideology: -5,
      ratings: { money: 15, charisma: 35, organization: 15, debate: 45 }, historicalExit: '2015-10-20' },
    { id: 'chafee', stances: { economy: 'buildon', terror: 'allies', world: 'steady', immigration: 'pathway', trade: 'stoptpp', health: 'fixaca' }, name: 'Lincoln Chafee', party: 'D', home: 'RI', title: 'Former Governor of Rhode Island', ideology: -20,
      ratings: { money: 10, charisma: 25, organization: 10, debate: 35 }, historicalExit: '2015-10-23' },
    { id: 'trump16', stances: { economy: 'bigchange', terror: 'tough', world: 'americafirst16', immigration: 'wall', trade: 'stoptpp', health: 'repeal16' }, name: 'Donald Trump', party: 'R', home: 'NY', title: 'Businessman and TV host', ideology: 30, noMatching: true, noGeneralGrant: true,
      ratings: { money: 85, charisma: 85, organization: 45, debate: 60 }, historicalExit: null },
    { id: 'cruz', stances: { economy: 'bigchange', terror: 'tough', world: 'americafirst16', immigration: 'wall', trade: 'freetrade16', health: 'repeal16' }, name: 'Ted Cruz', party: 'R', home: 'TX', title: 'U.S. Senator, Texas', ideology: 75, noMatching: true,
      ratings: { money: 75, charisma: 50, organization: 80, debate: 75 }, historicalExit: '2016-05-03' },
    { id: 'rubio', stances: { economy: 'bigchange', terror: 'tough', world: 'steady', immigration: 'pathway', trade: 'freetrade16', health: 'repeal16' }, name: 'Marco Rubio', party: 'R', home: 'FL', title: 'U.S. Senator, Florida', ideology: 45, noMatching: true,
      ratings: { money: 65, charisma: 65, organization: 55, debate: 65 }, historicalExit: '2016-03-15' },
    { id: 'kasich', stances: { economy: 'bigchange', terror: 'tough', world: 'steady', immigration: 'pathway', trade: 'freetrade16', health: 'repeal16' }, name: 'John Kasich', party: 'R', home: 'OH', title: 'Governor of Ohio', ideology: 20, noMatching: true,
      ratings: { money: 45, charisma: 45, organization: 45, debate: 55 }, historicalExit: '2016-05-04' },
    { id: 'carson', stances: { economy: 'bigchange', terror: 'tough', world: 'americafirst16', immigration: 'wall', trade: 'freetrade16', health: 'repeal16' }, name: 'Ben Carson', party: 'R', home: 'MD', title: 'Retired neurosurgeon', ideology: 60, noMatching: true,
      ratings: { money: 70, charisma: 60, organization: 30, debate: 40 }, historicalExit: '2016-03-04' },
    { id: 'jebbush16', stances: { economy: 'bigchange', terror: 'tough', world: 'steady', immigration: 'pathway', trade: 'freetrade16', health: 'repeal16' }, name: 'Jeb Bush', party: 'R', home: 'FL', title: 'Former Governor of Florida', ideology: 25, noMatching: true,
      ratings: { money: 95, charisma: 35, organization: 70, debate: 45 }, historicalExit: '2016-02-20' },
    { id: 'christie16', stances: { economy: 'bigchange', terror: 'tough', world: 'steady', immigration: 'wall', trade: 'freetrade16', health: 'repeal16' }, name: 'Chris Christie', party: 'R', home: 'NJ', title: 'Governor of New Jersey', ideology: 30, noMatching: true,
      ratings: { money: 40, charisma: 55, organization: 40, debate: 70 }, historicalExit: '2016-02-10' },
    { id: 'fiorina', stances: { economy: 'bigchange', terror: 'tough', world: 'steady', immigration: 'wall', trade: 'freetrade16', health: 'repeal16' }, name: 'Carly Fiorina', party: 'R', home: 'CA', title: 'Former chief executive of Hewlett-Packard', ideology: 45, noMatching: true,
      ratings: { money: 40, charisma: 50, organization: 30, debate: 65 }, historicalExit: '2016-02-10' },
    { id: 'randpaul', stances: { economy: 'bigchange', terror: 'allies', world: 'americafirst16', immigration: 'wall', trade: 'freetrade16', health: 'repeal16' }, name: 'Rand Paul', party: 'R', home: 'KY', title: 'U.S. Senator, Kentucky', ideology: 55, noMatching: true,
      ratings: { money: 45, charisma: 45, organization: 45, debate: 55 }, historicalExit: '2016-02-03' },
    { id: 'huckabee16', stances: { economy: 'bigchange', terror: 'tough', world: 'americafirst16', immigration: 'wall', trade: 'stoptpp', health: 'repeal16' }, name: 'Mike Huckabee', party: 'R', home: 'AR', title: 'Former Governor of Arkansas', ideology: 60,
      ratings: { money: 25, charisma: 55, organization: 30, debate: 60 }, historicalExit: '2016-02-01' },
    { id: 'santorum16', stances: { economy: 'bigchange', terror: 'tough', world: 'americafirst16', immigration: 'wall', trade: 'stoptpp', health: 'repeal16' }, name: 'Rick Santorum', party: 'R', home: 'PA', title: 'Former Senator from Pennsylvania', ideology: 70,
      ratings: { money: 15, charisma: 40, organization: 30, debate: 50 }, historicalExit: '2016-02-03' },
    { id: 'walker', stances: { economy: 'bigchange', terror: 'tough', world: 'americafirst16', immigration: 'wall', trade: 'freetrade16', health: 'repeal16' }, name: 'Scott Walker', party: 'R', home: 'WI', title: 'Governor of Wisconsin', ideology: 55, noMatching: true,
      ratings: { money: 50, charisma: 35, organization: 45, debate: 40 }, historicalExit: '2015-09-21' },
    { id: 'jindal', stances: { economy: 'bigchange', terror: 'tough', world: 'americafirst16', immigration: 'wall', trade: 'freetrade16', health: 'repeal16' }, name: 'Bobby Jindal', party: 'R', home: 'LA', title: 'Governor of Louisiana', ideology: 60,
      ratings: { money: 20, charisma: 30, organization: 20, debate: 45 }, historicalExit: '2015-11-17' },
    { id: 'lgraham', stances: { economy: 'bigchange', terror: 'tough', world: 'steady', immigration: 'pathway', trade: 'freetrade16', health: 'repeal16' }, name: 'Lindsey Graham', party: 'R', home: 'SC', title: 'U.S. Senator, South Carolina', ideology: 35,
      ratings: { money: 20, charisma: 40, organization: 20, debate: 50 }, historicalExit: '2015-12-21' },
    { id: 'pataki16', stances: { economy: 'bigchange', terror: 'tough', world: 'steady', immigration: 'pathway', trade: 'freetrade16', health: 'repeal16' }, name: 'George Pataki', party: 'R', home: 'NY', title: 'Former Governor of New York', ideology: 15,
      ratings: { money: 10, charisma: 30, organization: 10, debate: 40 }, historicalExit: '2015-12-29' },
    { id: 'gilmore', stances: { economy: 'bigchange', terror: 'tough', world: 'steady', immigration: 'wall', trade: 'freetrade16', health: 'repeal16' }, name: 'Jim Gilmore', party: 'R', home: 'VA', title: 'Former Governor of Virginia', ideology: 40,
      ratings: { money: 5, charisma: 20, organization: 5, debate: 35 }, historicalExit: '2016-02-12' },
  ],

  staff: [
    { id: 'rmook', skill: 4, name: 'Robby Mook', role: 'manager', with: 'hclinton16' },
    { id: 'jbenenson16', skill: 4, name: 'Joel Benenson', role: 'pollster', with: 'hclinton16' },
    { id: 'jpalmieri', skill: 4, name: 'Jennifer Palmieri', role: 'press', with: 'hclinton16' },
    { id: 'jweaver16', skill: 3, name: 'Jeff Weaver', role: 'manager', with: 'sanders' },
    { id: 'tdevine', skill: 4, name: 'Tad Devine', role: 'admaker', with: 'sanders' },
    { id: 'clewandowski', skill: 3, name: 'Corey Lewandowski', role: 'manager', with: 'trump16' },
    { id: 'kconway', skill: 4, name: 'Kellyanne Conway', role: 'pollster', with: 'trump16' },
    { id: 'hhicks', skill: 3, name: 'Hope Hicks', role: 'press', with: 'trump16' },
    { id: 'bparscale', skill: 4, name: 'Brad Parscale', role: 'admaker', with: 'trump16' },
    { id: 'jroe', skill: 4, name: 'Jeff Roe', role: 'manager', with: 'cruz' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former cable news producer (game)', role: 'press' },
    { id: 'g-press2', skill: 2, name: 'A social-media director (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A data-analytics whiz (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A digital ad producer (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A grassroots field organizer (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A church-network organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'An online small-dollar fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'obamaEnd', name: 'Barack Obama', title: 'President of the United States', party: 'D', home: 'IL', weight: 5, ideology: -25, real: 'Endorsed Clinton on June 9, 2016' },
    { id: 'warren', name: 'Elizabeth Warren', title: 'U.S. Senator, Massachusetts', party: 'D', home: 'MA', weight: 4, ideology: -65, real: 'Stayed neutral in the primaries, then endorsed Clinton on June 9, 2016' },
    { id: 'aflcio16', name: 'Richard Trumka', title: 'President of the AFL-CIO', party: 'D', home: 'PA', weight: 4, ideology: -50, real: 'The AFL-CIO endorsed Clinton in June 2016' },
    { id: 'christieEnd', name: 'Chris Christie', title: 'Governor of New Jersey', party: 'R', home: 'NJ', weight: 4, ideology: 30, real: 'Dropped out and endorsed Trump on February 26, 2016' },
    { id: 'palin16', name: 'Sarah Palin', title: 'Former Governor of Alaska', party: 'R', home: 'AK', weight: 3, ideology: 65, real: 'Endorsed Trump in Iowa on January 19, 2016' },
    { id: 'falwell', name: 'Jerry Falwell Jr.', title: 'President of Liberty University', party: 'R', home: 'VA', weight: 3, ideology: 70, real: 'Endorsed Trump on January 26, 2016' },
    { id: 'haley16', name: 'Nikki Haley', title: 'Governor of South Carolina', party: 'R', home: 'SC', weight: 4, ideology: 45, real: 'Endorsed Rubio before the South Carolina primary' },
    { id: 'pryanEnd', name: 'Paul Ryan', title: 'Speaker of the House', party: 'R', home: 'WI', weight: 4, ideology: 50, real: 'Endorsed Trump on June 2, 2016, after weeks of holding back' },
  ],

  thirdParty: [
    { id: 'johnson16', name: 'Gary Johnson', title: 'Libertarian Party nominee', home: 'NM', ideology: 25, startDate: '2016-05-29',
      share: 3.3, byState: { AL: 2.09, AK: 5.88, AZ: 4.13, AR: 2.64, CA: 3.37, CO: 5.18, CT: 2.96, DE: 3.32, DC: 1.57, FL: 2.2, GA: 3.05, HI: 3.72, ID: 4.1, IL: 3.79, IN: 4.9, IA: 3.78, KS: 4.68, KY: 2.79, LA: 1.87, ME: 5.09, MD: 2.86, MA: 4.15, MI: 3.59, MN: 3.84, MS: 1.19, MO: 3.47, MT: 5.64, NE: 4.61, NV: 3.29, NH: 4.15, NJ: 1.87, NM: 9.34, NY: 2.29, NC: 2.74, ND: 6.22, OH: 3.17, OK: 5.75, OR: 4.71, PA: 2.38, RI: 3.18, SC: 2.34, SD: 5.63, TN: 2.81, TX: 3.16, UT: 3.5, VT: 3.2, VA: 2.97, WA: 4.85, WV: 3.22, WI: 3.58, WY: 5.19 }, draws: { D: 0.45, R: 0.55 },
      real: 'Won 3.3% of the national vote, the most for a Libertarian', guide: 'The former New Mexico governor ran again for the Libertarians and won 3.3%, best in New Mexico.', guideHurts: 'He pulls a bit more from the Republican.' },
    { id: 'stein16', name: 'Jill Stein', title: 'Green Party nominee', home: 'MA', ideology: -70, startDate: '2016-08-06',
      share: 1.1, byState: { AL: 0.44, AK: 1.8, AZ: 1.33, AR: 0.84, CA: 1.96, CO: 1.38, CT: 1.39, DE: 1.37, DC: 1.36, FL: 0.68, GA: 0.19, HI: 2.97, ID: 1.23, IL: 1.39, IN: 0.29, IA: 0.73, KS: 1.98, KY: 0.72, LA: 0.69, ME: 1.91, MD: 1.29, MA: 1.43, MI: 1.07, MN: 1.26, MS: 0.31, MO: 0.91, MT: 1.6, NE: 1.04, NV: 0.05, NH: 0.88, NJ: 0.98, NM: 1.24, NY: 1.4, NC: 0.26, ND: 1.1, OH: 0.84, OK: 0.05, OR: 2.5, PA: 0.81, RI: 1.34, SC: 0.62, SD: 0.05, TN: 0.64, TX: 0.8, UT: 0.83, VT: 2.14, VA: 0.69, WA: 1.76, WV: 1.13, WI: 1.04, WY: 0.98 }, draws: { D: 0.75, R: 0.25 },
      real: 'Won 1.1% of the national vote', guide: 'The Green nominee again, she won 1.1%.', guideHurts: 'She pulls more from the Democrat.' },
    { id: 'mcmullin', name: 'Evan McMullin', title: 'Independent', home: 'UT', ideology: 40, startDate: '2016-08-08',
      share: 0.5, byState: { AL: 0.0, AK: 0.0, AZ: 0.68, AR: 1.17, CA: 0.28, CO: 1.04, CT: 0.13, DE: 0.16, DC: 0.0, FL: 0.0, GA: 0.0, HI: 0.0, ID: 6.73, IL: 0.21, IN: 0.0, IA: 0.79, KS: 0.55, KY: 1.18, LA: 0.42, ME: 0.25, MD: 0.35, MA: 0.08, MI: 0.17, MN: 1.8, MS: 0.0, MO: 0.25, MT: 0.46, NE: 0.0, NV: 0.0, NH: 0.14, NJ: 0.0, NM: 0.73, NY: 0.13, NC: 0.0, ND: 0.0, OH: 0.23, OK: 0.0, OR: 0.0, PA: 0.11, RI: 0.11, SC: 1.0, SD: 0.0, TN: 0.48, TX: 0.47, UT: 21.54, VT: 0.2, VA: 1.36, WA: 0.0, WV: 0.15, WI: 0.4, WY: 0.0 }, draws: { D: 0.2, R: 0.8 },
      real: 'Won 21.5% in Utah and 0.5% nationally', guide: 'A former CIA officer and House Republican staffer who ran as an independent conservative. He won 21.5% in Utah.', guideHurts: 'He pulls mostly from the Republican, mainly in Utah and Idaho.' },
  ],

  // Run as an independent: Mark Cuban, a what-if. The Dallas Mavericks owner said in May 2016 he would "absolutely"
  // consider being either nominee's running mate, but that there wasn't enough time to run himself. He endorsed Clinton
  // on July 30, 2016.
  independent: {
    ballotDeadline: '2016-08-31',
    candidates: [
      { id: 'cuban', name: 'Mark Cuban', title: 'Billionaire owner of the Dallas Mavericks and "Shark Tank" star (What-if)', home: 'TX', ideology: 0, baseShare: 21,
        stances: { economy: 'bigchange', terror: 'allies', world: 'steady', immigration: 'pathway', trade: 'freetrade16', health: 'fixaca' },
        blurb: 'What-if: the outspoken tech billionaire and "Shark Tank" investor calls himself "fiercely independent," and many fans want him to run. In real life he said there wasn\'t enough time, offered to be either nominee\'s running mate, and then endorsed Clinton. Here he runs himself, as a centrist outsider.',
        strengths: 'Strengths: famous, rich enough to pay his own way, and popular with independents. Weaknesses: no party, no campaign team, and a habit of saying exactly what he thinks.',
        realNote: 'In real life he never ran; he endorsed Hillary Clinton on July 30, 2016.',
        ratings: { money: 95, charisma: 75, organization: 20, debate: 55 } },
    ],
    vpShortlist: [
      { id: 'ind-gov16', debate: 55, name: 'A former two-term governor (game)', home: 'CO', ideology: 10 },
      { id: 'ind-adm16', debate: 50, name: 'A retired admiral (game)', home: 'VA', ideology: 15 },
      { id: 'ind-ceo16', debate: 50, name: 'A Silicon Valley founder (game)', home: 'CA', ideology: -10 },
    ],
  },

  guide: {
    delegateRules: 'Democrats: delegates split by vote share, and you need at least 15% to win any. About 750 superdelegates declare after the last primaries. Republicans: 1,237 to win. Florida, Ohio, Arizona and several later states give every delegate to the winner; most early states split them by vote share.',
    lateEntrants: 'Every candidate is already in the race on September 14, 2015. Rick Perry and Scott Walker have already dropped out or are about to.',
    matching: 'Matching money started January 1, 2016. Nearly every major candidate turned it down.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about 48 million',
    debatesIntro: 'five real Republican debates (Donald Trump skipped the one in Des Moines), three real Democratic debates, the three Clinton–Trump debates in Hempstead, St. Louis and Las Vegas, and the Kaine–Pence debate in Farmville.',
    eventsSpan: '2015–16',
    whoseEvents: 'Play as Clinton and you face the Benghazi hearing, the FBI\'s email findings, the hacked DNC emails and the Comey letter; play as Trump and you face the Fox News debate, the Khan family, the birther question and the Access Hollywood tape.',
    historyExample: 'Sanders won more than 20 contests against Clinton; Trump beat 16 other Republicans.',
    realMoment: 'Some debates include a choice that really happened. Play Rubio in New Hampshire and you may be offered the talking point he repeated four times.',
    realMomentHurts: 'History says don\'t sound scripted.',
    historyRepeat: 'Sanders can beat Clinton, Cruz or Rubio can beat Trump, and the general election can go either way.',
    grantOptOut: 'Neither nominee took the public grant in 2016.',
    whoFirst: 'Hillary Clinton and Donald Trump are the real nominees. Bernie Sanders, Ted Cruz and Marco Rubio are real challenges. Mark Cuban (Independent) is a what-if.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '2016-01-01', spendingLimit: 48070 },
    general: { publicGrant: 96140, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate up to $2,700 per election.',
      'Candidates taking matching funds could spend about $48 million in the primaries. Nearly every major candidate turned the money down.',
      'Each major-party nominee could take a public grant of about $96 million for the general election. Neither did.',
      'Super PACs raised and spent unlimited money for and against candidates (not modeled).',
    ],
  },

  // Real finalists for both tickets.
  vpShortlist: {
    D: [
      { id: 'kaine16', debate: 55, name: 'Tim Kaine', home: 'VA', ideology: -20 },
      { id: 'vilsack16', debate: 50, name: 'Tom Vilsack', home: 'IA', ideology: -15 },
      { id: 'warrenVp', debate: 65, name: 'Elizabeth Warren', home: 'MA', ideology: -65 },
      { id: 'booker', debate: 60, name: 'Cory Booker', home: 'NJ', ideology: -35 },
    ],
    R: [
      { id: 'pence', debate: 65, name: 'Mike Pence', home: 'IN', ideology: 60 },
      { id: 'christieVp', debate: 60, name: 'Chris Christie', home: 'NJ', ideology: 30 },
      { id: 'gingrichVp', debate: 65, name: 'Newt Gingrich', home: 'GA', ideology: 55 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -28, 'South'), S('AK', 'Alaska', 3, -14, 'West'), S('AZ', 'Arizona', 11, -4, 'West'),
    S('AR', 'Arkansas', 6, -27, 'South'), S('CA', 'California', 55, 31, 'West'), S('CO', 'Colorado', 9, 4, 'West'),
    S('CT', 'Connecticut', 7, 14, 'NE'), S('DE', 'Delaware', 3, 12, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 29, -1, 'South'), S('GA', 'Georgia', 16, -5, 'South'), S('HI', 'Hawaii', 4, 33, 'West'),
    S('ID', 'Idaho', 4, -36, 'West'), S('IL', 'Illinois', 20, 17, 'Midwest'), S('IN', 'Indiana', 11, -20, 'Midwest'),
    S('IA', 'Iowa', 6, -10, 'Midwest'), S('KS', 'Kansas', 6, -20, 'Midwest'), S('KY', 'Kentucky', 8, -30, 'South'),
    S('LA', 'Louisiana', 8, -20, 'South'), S('ME', 'Maine', 4, 3, 'NE'), S('MD', 'Maryland', 10, 27, 'NE'),
    S('MA', 'Massachusetts', 11, 27, 'NE'), S('MI', 'Michigan', 16, 0, 'Midwest'), S('MN', 'Minnesota', 10, 1, 'Midwest'),
    S('MS', 'Mississippi', 6, -18, 'South'), S('MO', 'Missouri', 10, -19, 'Midwest'), S('MT', 'Montana', 3, -20, 'West'),
    S('NE', 'Nebraska', 5, -25, 'Midwest'), S('NV', 'Nevada', 6, 2, 'West'), S('NH', 'New Hampshire', 4, 0, 'NE'),
    S('NJ', 'New Jersey', 14, 14, 'NE'), S('NM', 'New Mexico', 5, 7, 'West'), S('NY', 'New York', 29, 23, 'NE'),
    S('NC', 'North Carolina', 15, -4, 'South'), S('ND', 'North Dakota', 3, -36, 'Midwest'), S('OH', 'Ohio', 18, -8, 'Midwest'),
    S('OK', 'Oklahoma', 7, -37, 'South'), S('OR', 'Oregon', 7, 12, 'West'), S('PA', 'Pennsylvania', 20, -1, 'NE'),
    S('RI', 'Rhode Island', 4, 16, 'NE'), S('SC', 'South Carolina', 9, -15, 'South'), S('SD', 'South Dakota', 3, -30, 'Midwest'),
    S('TN', 'Tennessee', 11, -26, 'South'), S('TX', 'Texas', 38, -9, 'South'), S('UT', 'Utah', 6, -31, 'West'),
    S('VT', 'Vermont', 3, 27, 'NE'), S('VA', 'Virginia', 13, 5, 'South'), S('WA', 'Washington', 12, 16, 'West'),
    S('WV', 'West Virginia', 5, -42, 'South'), S('WI', 'Wisconsin', 10, -1, 'Midwest'), S('WY', 'Wyoming', 3, -46, 'West')
  ],

  calendar: [
    C('2016-02-01', 'IA', 'D', 44, 'caucus'), C('2016-02-09', 'NH', 'D', 24, 'primary'), C('2016-02-20', 'NV', 'D', 35, 'caucus'),
    C('2016-02-27', 'SC', 'D', 53, 'primary'), C('2016-03-01', 'AL', 'D', 53, 'primary'), C('2016-03-01', 'AR', 'D', 32, 'primary'),
    C('2016-03-01', 'CO', 'D', 66, 'caucus'), C('2016-03-01', 'GA', 'D', 102, 'primary'), C('2016-03-01', 'MA', 'D', 91, 'primary'),
    C('2016-03-01', 'MN', 'D', 77, 'caucus'), C('2016-03-01', 'OK', 'D', 38, 'primary'), C('2016-03-01', 'TN', 'D', 67, 'primary'),
    C('2016-03-01', 'TX', 'D', 222, 'primary'), C('2016-03-01', 'VT', 'D', 16, 'primary'), C('2016-03-01', 'VA', 'D', 95, 'primary'),
    C('2016-03-05', 'KS', 'D', 33, 'caucus'), C('2016-03-05', 'LA', 'D', 51, 'primary'), C('2016-03-05', 'NE', 'D', 25, 'caucus'),
    C('2016-03-06', 'ME', 'D', 25, 'caucus'), C('2016-03-08', 'MI', 'D', 130, 'primary'), C('2016-03-08', 'MS', 'D', 36, 'primary'),
    C('2016-03-15', 'FL', 'D', 214, 'primary'), C('2016-03-15', 'IL', 'D', 156, 'primary'), C('2016-03-15', 'MO', 'D', 71, 'primary'),
    C('2016-03-15', 'NC', 'D', 107, 'primary'), C('2016-03-15', 'OH', 'D', 143, 'primary'), C('2016-03-22', 'AZ', 'D', 75, 'primary'),
    C('2016-03-22', 'ID', 'D', 23, 'caucus'), C('2016-03-22', 'UT', 'D', 33, 'caucus'), C('2016-03-26', 'AK', 'D', 16, 'caucus'),
    C('2016-03-26', 'HI', 'D', 25, 'caucus'), C('2016-03-26', 'WA', 'D', 101, 'caucus'), C('2016-04-05', 'WI', 'D', 86, 'primary'),
    C('2016-04-09', 'WY', 'D', 14, 'caucus'), C('2016-04-19', 'NY', 'D', 247, 'primary'), C('2016-04-26', 'CT', 'D', 55, 'primary'),
    C('2016-04-26', 'DE', 'D', 21, 'primary'), C('2016-04-26', 'MD', 'D', 95, 'primary'), C('2016-04-26', 'PA', 'D', 189, 'primary'),
    C('2016-04-26', 'RI', 'D', 24, 'primary'), C('2016-05-03', 'IN', 'D', 83, 'primary'), C('2016-05-10', 'WV', 'D', 29, 'primary'),
    C('2016-05-17', 'KY', 'D', 55, 'primary'), C('2016-05-17', 'OR', 'D', 61, 'primary'), C('2016-06-05', 'PR', 'D', 60, 'primary'),
    C('2016-06-07', 'CA', 'D', 475, 'primary'), C('2016-06-07', 'MT', 'D', 21, 'primary'), C('2016-06-07', 'NJ', 'D', 126, 'primary'),
    C('2016-06-07', 'NM', 'D', 34, 'primary'), C('2016-06-07', 'ND', 'D', 18, 'caucus'), C('2016-06-07', 'SD', 'D', 20, 'primary'),
    C('2016-06-14', 'DC', 'D', 20, 'primary'),
    C('2016-02-01', 'IA', 'R', 30, 'caucus'), C('2016-02-09', 'NH', 'R', 23, 'primary'), C('2016-02-20', 'SC', 'R', 50, 'primary', 'wta'),
    C('2016-02-23', 'NV', 'R', 30, 'caucus'), C('2016-03-01', 'AL', 'R', 50, 'primary'), C('2016-03-01', 'AK', 'R', 28, 'caucus'),
    C('2016-03-01', 'AR', 'R', 40, 'primary'), C('2016-03-01', 'GA', 'R', 76, 'primary'), C('2016-03-01', 'MA', 'R', 42, 'primary'),
    C('2016-03-01', 'MN', 'R', 38, 'caucus'), C('2016-03-01', 'OK', 'R', 43, 'primary'), C('2016-03-01', 'TN', 'R', 58, 'primary'),
    C('2016-03-01', 'TX', 'R', 155, 'primary'), C('2016-03-01', 'VT', 'R', 16, 'primary'), C('2016-03-01', 'VA', 'R', 49, 'primary'),
    C('2016-03-05', 'KS', 'R', 40, 'caucus'), C('2016-03-05', 'KY', 'R', 46, 'caucus'), C('2016-03-05', 'LA', 'R', 46, 'primary'),
    C('2016-03-05', 'ME', 'R', 23, 'caucus'), C('2016-03-06', 'PR', 'R', 23, 'primary'), C('2016-03-08', 'HI', 'R', 19, 'caucus'),
    C('2016-03-08', 'ID', 'R', 32, 'primary'), C('2016-03-08', 'MI', 'R', 59, 'primary'), C('2016-03-08', 'MS', 'R', 40, 'primary'),
    C('2016-03-12', 'DC', 'R', 19, 'caucus'), C('2016-03-12', 'WY', 'R', 29, 'caucus'), C('2016-03-15', 'FL', 'R', 99, 'primary', 'wta'),
    C('2016-03-15', 'IL', 'R', 69, 'primary'), C('2016-03-15', 'MO', 'R', 52, 'primary'), C('2016-03-15', 'NC', 'R', 72, 'primary'),
    C('2016-03-15', 'OH', 'R', 66, 'primary', 'wta'), C('2016-03-22', 'AZ', 'R', 58, 'primary', 'wta'), C('2016-03-22', 'UT', 'R', 40, 'caucus'),
    C('2016-04-01', 'ND', 'R', 28, 'caucus'), C('2016-04-05', 'WI', 'R', 42, 'primary'), C('2016-04-09', 'CO', 'R', 37, 'caucus'),
    C('2016-04-19', 'NY', 'R', 95, 'primary'), C('2016-04-26', 'CT', 'R', 28, 'primary'), C('2016-04-26', 'DE', 'R', 16, 'primary', 'wta'),
    C('2016-04-26', 'MD', 'R', 38, 'primary'), C('2016-04-26', 'PA', 'R', 71, 'primary'), C('2016-04-26', 'RI', 'R', 19, 'primary'),
    C('2016-05-03', 'IN', 'R', 57, 'primary', 'wta'), C('2016-05-10', 'NE', 'R', 36, 'primary', 'wta'), C('2016-05-10', 'WV', 'R', 34, 'primary'),
    C('2016-05-17', 'OR', 'R', 28, 'primary'), C('2016-05-24', 'WA', 'R', 44, 'primary'), C('2016-06-07', 'CA', 'R', 172, 'primary', 'wta'),
    C('2016-06-07', 'MT', 'R', 27, 'primary', 'wta'), C('2016-06-07', 'NJ', 'R', 51, 'primary', 'wta'), C('2016-06-07', 'NM', 'R', 24, 'primary'),
    C('2016-06-07', 'SD', 'R', 29, 'primary', 'wta')
  ],

  debates: [
    { date: '2015-09-16', phase: 'primary', party: 'R', title: 'CNN debate, Simi Valley', topics: ['economy', 'immigration', 'world', 'terror'],
      note: 'Eleven candidates on stage at the Reagan Library.' },
    { date: '2015-10-13', phase: 'primary', party: 'D', title: 'CNN debate, Las Vegas', topics: ['economy', 'health', 'world', 'immigration'],
      note: 'The first Democratic debate. Sanders said the country was "sick and tired of hearing about your damn emails."' },
    { date: '2015-10-28', phase: 'primary', party: 'R', title: 'CNBC debate, Boulder', topics: ['economy', 'trade', 'health', 'immigration'],
      note: 'Cruz drew cheers by attacking the moderators\' questions.' },
    { date: '2016-01-28', phase: 'primary', party: 'R', title: 'Fox News debate, Des Moines', topics: ['terror', 'immigration', 'economy', 'world'], absent: ['trump16'],
      note: 'Trump skipped it after a dispute with Fox News and held a veterans fundraiser across town.' },
    { date: '2016-02-04', phase: 'primary', party: 'D', title: 'MSNBC debate, Durham', topics: ['economy', 'health', 'world', 'trade'],
      note: 'The first one-on-one Clinton–Sanders debate, five days before New Hampshire.' },
    { date: '2016-02-06', phase: 'primary', party: 'R', title: 'ABC debate, Manchester', topics: ['economy', 'terror', 'immigration', 'health'],
      traps: [{ who: 'rubio', issue: 'economy', label: 'Answer Christie\'s attack by repeating your line about Obama again', points: -10,
        feedback: 'Rubio repeated nearly the same sentence four times, and Christie mocked it on stage. Rubio fell to fifth in New Hampshire. It really happened.' }] },
    { date: '2016-03-03', phase: 'primary', party: 'R', title: 'Fox News debate, Detroit', topics: ['economy', 'trade', 'immigration', 'world'],
      note: 'Hours after Mitt Romney gave a speech urging voters to stop Trump.' },
    { date: '2016-04-14', phase: 'primary', party: 'D', title: 'CNN debate, Brooklyn', topics: ['economy', 'trade', 'world', 'health'],
      note: 'Five days before New York, the sharpest Clinton–Sanders debate.' },
    { date: '2016-09-26', phase: 'general', title: 'Clinton–Trump debate, Hempstead', topics: ['economy', 'trade', 'terror', 'world'],
      note: 'At Hofstra University, the most-watched presidential debate ever at the time.' },
    { date: '2016-10-04', phase: 'vp', title: 'Kaine–Pence debate, Farmville', topics: ['economy', 'immigration', 'world'] },
    { date: '2016-10-09', phase: 'general', title: 'Town hall debate, St. Louis', topics: ['health', 'economy', 'terror', 'immigration'],
      note: 'At Washington University, two days after the Access Hollywood tape.' },
    { date: '2016-10-19', phase: 'general', title: 'Clinton–Trump debate, Las Vegas', topics: ['immigration', 'economy', 'world', 'health'],
      note: 'At UNLV. Asked whether he would accept the result, Trump said he would "keep you in suspense."' },
  ],

  events: [
    { id: 'benghazi-hearing', date: '2015-10-22', target: 'hclinton16', title: 'The Benghazi committee',
      text: 'A House select committee has called you to testify about the 2012 attack in Benghazi.',
      choices: [
        { label: 'Answer every question, however long it takes', effects: { momentum: 2 } },
        { label: 'Give a statement and limit your time', effects: { momentum: -1 } },
      ],
      real: [{ who: 'hclinton16', choice: 0, text: 'Clinton testified for about 11 hours on October 22, 2015. Most coverage said she came out stronger.' }] },
    { id: 'shutdown-proposal', date: '2015-12-07', target: 'trump16', title: 'After San Bernardino',
      text: 'Days after a terrorist attack in San Bernardino, California, you are deciding what to propose.',
      choices: [
        { label: 'Call for a "total and complete shutdown" of Muslims entering the country', effects: { momentum: 2, nationalShift: -1 } },
        { label: 'Call for tougher screening of visitors from terror hot spots', effects: { momentum: 1 } },
      ],
      real: [{ who: 'trump16', choice: 0, text: 'Trump proposed it on December 7, 2015. Leaders of both parties condemned it, and his lead among Republican voters grew.' }] },
    { id: 'skip-fox', date: '2016-01-26', target: 'trump16', title: 'The Fox News debate',
      text: 'You are feuding with Fox News and moderator Megyn Kelly days before Iowa.',
      choices: [
        { label: 'Skip the debate and hold a fundraiser for veterans', effects: { momentum: -1, money: 500 } },
        { label: 'Show up and debate', effects: {} },
      ],
      real: [{ who: 'trump16', choice: 0, text: 'Trump skipped the January 28 debate. He finished second in Iowa to Cruz.' }] },
    { id: 'cruz-fiorina', date: '2016-04-27', target: 'cruz', title: 'A running mate now?',
      text: 'Trump swept the Northeast yesterday. You need something to change the race before Indiana.',
      choices: [
        { label: 'Name Carly Fiorina as your running mate now', effects: { momentum: 1 } },
        { label: 'Stay focused on Indiana', effects: { org: 2 } },
      ],
      real: [{ who: 'cruz', choice: 0, text: 'Cruz named Fiorina on April 27, 2016. He lost Indiana on May 3 and dropped out that night.' }] },
    { id: 'comey', date: '2016-07-05', target: 'hclinton16', title: 'The FBI\'s findings',
      text: 'FBI Director James Comey announces he will not recommend charges over your private email server, but calls your handling of classified information "extremely careless."',
      choices: [
        { label: 'Say you are glad it is over and move on', effects: { momentum: -1 } },
        { label: 'Take full responsibility and apologize again', effects: { momentum: -1, org: 1 } },
      ],
      real: [{ who: 'hclinton16', choice: 0, text: 'Clinton\'s campaign said it was glad the matter was resolved. Republicans quoted "extremely careless" for the rest of the race.' }] },
    { id: 'dnc-emails', date: '2016-07-22', target: 'hclinton16', title: 'The hacked DNC emails',
      text: 'WikiLeaks publishes emails hacked from the Democratic National Committee, some showing officials favoring you over Sanders. The convention opens in three days.',
      choices: [
        { label: 'Let the party chair resign and reach out to Sanders voters', effects: { momentum: -1, org: 1 } },
        { label: 'Defend the party\'s staff', effects: { momentum: -3 } },
      ],
      real: [{ who: 'hclinton16', choice: 0, text: 'DNC chair Debbie Wasserman Schultz resigned on July 24. Sanders endorsed Clinton, but some of his delegates booed at the convention.' }] },
    { id: 'khan', date: '2016-07-30', target: 'trump16', title: 'The Khan family',
      text: 'At the Democratic convention, Khizr Khan, whose son, an Army captain, was killed in Iraq, criticized you. An interviewer asks for your response.',
      choices: [
        { label: 'Hit back at the Khans', effects: { momentum: -2 } },
        { label: 'Honor their son and change the subject', effects: {} },
      ],
      real: [{ who: 'trump16', choice: 0, text: 'Trump criticized the Khans in interviews. Leading Republicans distanced themselves, and his polls dipped in August.' }] },
    { id: 'deplorables', date: '2016-09-09', target: 'hclinton16', title: 'At a fundraiser',
      text: 'At a New York fundraiser, you are describing Trump\'s supporters.',
      choices: [
        { label: 'Say half of them belong in a "basket of deplorables"', effects: { momentum: -2 } },
        { label: 'Say many feel left behind and you want to win them over', effects: {} },
      ],
      real: [{ who: 'hclinton16', choice: 0, text: 'Clinton said it on September 9, 2016, and the next day said she regretted saying "half." Trump\'s supporters embraced "deplorables" as a badge.' }] },
    { id: 'birther', date: '2016-09-16', target: 'trump16', title: 'Where was Obama born?',
      text: 'For years you questioned whether President Obama was born in the United States. Reporters keep asking where you stand now.',
      choices: [
        { label: 'Say "President Obama was born in the United States, period"', effects: { momentum: 1 } },
        { label: 'Refuse to answer', effects: { momentum: -1 } },
      ],
      real: [{ who: 'trump16', choice: 0, text: 'Trump said it on September 16, 2016, and wrongly blamed Clinton\'s 2008 campaign for starting the rumor.' }] },
    { id: 'access-hollywood', date: '2016-10-07', target: 'trump16', title: 'The Access Hollywood tape',
      text: 'The Washington Post publishes a 2005 recording of you making crude remarks about women. Some Republicans are calling on you to quit the race.',
      choices: [
        { label: 'Apologize in a video, call it "locker room talk," and stay in', effects: { momentum: -3, nationalShift: -1 } },
        { label: 'Refuse to apologize', effects: { momentum: -4, nationalShift: -2 } },
      ],
      real: [{ who: 'trump16', choice: 0, text: 'Trump apologized in a video that night, called it "locker room talk," and stayed in. Dozens of Republicans withdrew their support, and some returned.' }] },
    { id: 'comey-letter', date: '2016-10-28', target: 'hclinton16', title: 'The Comey letter',
      text: 'Eleven days before the election, FBI Director Comey tells Congress the bureau is reviewing newly found emails that may relate to your server.',
      choices: [
        { label: 'Demand the FBI release all the facts right away', effects: { momentum: -2 } },
        { label: 'Say nothing and keep campaigning', effects: { momentum: -2 } },
      ],
      real: [{ who: 'hclinton16', choice: 0, text: 'Clinton called on the FBI to release the facts. On November 6, Comey said the review had not changed his July finding. Her polling lead had already narrowed.' }] },

    // Mark Cuban what-if events (only when you run as him). The real moments behind them are noted.
    { id: 'cuban-mtp', date: '2016-05-22', target: 'cuban', title: 'On Meet the Press',
      text: 'Chuck Todd asks whether you would join either major ticket.',
      choices: [
        { label: 'Say you\'d "absolutely" consider being either nominee\'s running mate', effects: { momentum: -1 } },
        { label: 'Say you are running to win, on your own', effects: { momentum: 2 } },
      ],
      real: [{ who: 'cuban', choice: 0, text: 'On May 22, 2016, Cuban said on Meet the Press he would "absolutely" consider being Clinton\'s or Trump\'s running mate.' }] },
    { id: 'cuban-endorse', date: '2016-07-30', target: 'cuban', title: 'Pittsburgh',
      text: 'The Clinton campaign invites you to a rally in your hometown of Pittsburgh.',
      choices: [
        { label: 'Stay in the race as an independent', effects: { momentum: 1 } },
        { label: 'Go to the rally and endorse Clinton', effects: { momentum: -6, nationalShift: -6 } },
      ],
      real: [{ who: 'cuban', choice: 1, text: 'Cuban endorsed Clinton at a Pittsburgh rally on July 30, 2016, and campaigned for her that fall.' }] },
  ],
};
