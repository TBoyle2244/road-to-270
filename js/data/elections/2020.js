// 2020 presidential election.
// Sources: Wikipedia "2020 Democratic Party presidential primaries" (calendar with the dates contests were actually held
// after COVID-19 postponements, 3,979 pledged delegates, 1,991 to win on the first ballot, candidate dates),
// "2020 United States presidential election" (state results), "Kanye West presidential campaigns"; Toner and Trainer
// ("The Fourteen Billion Dollar Election": primary limit about $51 million); the general grant of $103.7 million;
// Edison Research national exit poll, November 3, 2020. Electoral votes follow the 2010 census.
// Democrats: delegates split by vote share above 15%. Under a 2018 rule, superdelegates could not vote on the first
// ballot, so they are left out. Territories and Democrats Abroad are left out. Republicans: President Trump faced only
// token opposition, so the Republican calendar is simplified: the Democratic dates, with counts scaled to the real
// 2,550 (game). Maine and Nebraska are modeled winner-take-all; their split districts went one each way.
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 2020
// Biden-minus-Trump margin with the home-state and regional pull removed, shifted 2 points toward Trump (see docs).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 2020,
  startDate: '2019-09-09',
  electionDay: '2020-11-03',
  conventions: { D: '2020-08-17', R: '2020-08-24' },
  houseControl: 'D',
  incumbentParty: 'R',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 1991, R: 1276 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are elected directly in each congressional district, so a strong statewide win brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },

  realNominees: { D: { name: 'Joe Biden', vp: 'Kamala Harris' }, R: { name: 'Donald Trump', vp: 'Mike Pence' } },
  realWinners: { AL: 'R', AK: 'R', AZ: 'D', AR: 'R', CA: 'D', CO: 'D', CT: 'D', DE: 'D', DC: 'D', FL: 'R', GA: 'D', HI: 'D', ID: 'R', IL: 'D', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'R', ME: 'D', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'R', MO: 'R', MT: 'R', NE: 'R', NV: 'D', NH: 'D', NJ: 'D', NM: 'D', NY: 'D', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'D', PA: 'D', RI: 'D', SC: 'R', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'D', VA: 'D', WA: 'D', WV: 'R', WI: 'D', WY: 'R' },
  historicalResult: 'In real life, Joe Biden beat President Donald Trump 306 to 232 electoral votes, 51.3% to 46.9%, in an election held during a pandemic, with record turnout and record mail voting. Arizona, Georgia and Wisconsin were each decided by less than a point. Jo Jorgensen won 1.2%, and Kanye West about 70,000 votes in the 12 states where he was on the ballot.',
  blurb: 'President Trump is running for a second term with a strong economy and a loyal base, and no serious primary challenger. More than 20 Democrats have entered the race: former Vice President Joe Biden leads the polls, with Bernie Sanders, Elizabeth Warren, Pete Buttigieg and Kamala Harris close behind. Nobody yet knows that a pandemic is coming.',

  // Issue weights: the one issue that mattered most, Edison Research national exit poll of November 3, 2020: the economy
  // 35%, racial inequality 20%, the coronavirus pandemic 17%, crime and safety 11%, health care policy 11%.
  // Appeal numbers and regional numbers (salience) are game estimates.
  issueSource: 'national exit poll, November 2020',
  issues: [
    { id: 'economy', name: 'The economy', weight: 1.5, salience: { NE: 1, South: 1, Midwest: 1.2, West: 1 }, options: [
      { id: 'rebuild', label: 'Build back better: invest in jobs and raise taxes on the wealthy', lean: -25, appeal: { D: 2.5, R: -1.5, general: 1 }, regions: { NE: 0.5, Midwest: 0.5 } },
      { id: 'reopen', label: 'Reopen the economy and keep taxes low', lean: 40, appeal: { D: -1.5, R: 2.5, general: 1 }, regions: { South: 1, Midwest: 0.5 } } ] },
    { id: 'race', name: 'Racial inequality', weight: 1.0, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'justice', label: 'Confront systemic racism: police reform and closing the wealth gap', lean: -40, appeal: { D: 3, R: -1.5, general: 0.5 }, regions: { NE: 1, West: 1 } },
      { id: 'opportunity', label: 'Opportunity zones and the criminal-justice reform already passed', lean: 30, appeal: { D: -1, R: 2, general: 0.5 }, regions: { South: 0.5 } } ] },
    { id: 'covid', name: 'The coronavirus pandemic', weight: 0.9, salience: { NE: 1.2, South: 0.9, Midwest: 1, West: 1 }, options: [
      { id: 'caution', label: 'Follow the scientists: masks, testing and caution', lean: -30, appeal: { D: 2.5, R: -1.5, general: 1.5 }, regions: { NE: 1, West: 1 } },
      { id: 'reopenschools', label: 'Reopen schools and businesses; vaccines are coming', lean: 35, appeal: { D: -1.5, R: 2.5, general: 0.5 }, regions: { South: 1, Midwest: 0.5 } } ] },
    { id: 'crime', name: 'Crime and safety', weight: 0.6, salience: { NE: 1, South: 1.1, Midwest: 1.1, West: 1 }, options: [
      { id: 'reformpolice', label: 'Reform policing, but don\'t defund the police', lean: -10, appeal: { D: 1.5, R: 0, general: 1 }, regions: { Midwest: 0.5 } },
      { id: 'lawandorder', label: 'Law and order: back the police', lean: 40, appeal: { D: -1.5, R: 3, general: 0.5 }, regions: { South: 1 } } ] },
    { id: 'health', name: 'Health care', weight: 0.6, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'publicoption', label: 'Build on Obamacare and add a public option', lean: -35, appeal: { D: 2, R: -1.5, general: 1 }, regions: { NE: 0.5, Midwest: 0.5 } },
      { id: 'replaceaca', label: 'Replace Obamacare while protecting pre-existing conditions', lean: 35, appeal: { D: -1.5, R: 2.5, general: 0 }, regions: { South: 1 } } ] },
  ],

  debateQuestions: {
    economy: 'Millions lost their jobs this spring. How do you bring them back?',
    race: 'After George Floyd\'s death, what would you do about racial injustice?',
    covid: 'More than 200,000 Americans have died of COVID-19. What would you do now?',
    crime: 'Some cities have seen violent protests. How would you keep Americans safe?',
    health: 'What should replace or improve the Affordable Care Act?',
  },

  candidates: [
    { id: 'biden20', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Joe Biden', party: 'D', home: 'DE', title: 'Former Vice President', ideology: -20, noMatching: true, noGeneralGrant: true,
      ratings: { money: 80, charisma: 60, organization: 85, debate: 55 }, historicalExit: null },
    { id: 'sanders20', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Bernie Sanders', party: 'D', home: 'VT', title: 'U.S. Senator, Vermont', ideology: -70, noMatching: true,
      ratings: { money: 90, charisma: 75, organization: 75, debate: 65 }, historicalExit: '2020-04-08' },
    { id: 'warren', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Elizabeth Warren', party: 'D', home: 'MA', title: 'U.S. Senator, Massachusetts', ideology: -60, noMatching: true,
      ratings: { money: 70, charisma: 60, organization: 75, debate: 70 }, historicalExit: '2020-03-05' },
    { id: 'buttigieg', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Pete Buttigieg', party: 'D', home: 'IN', title: 'Former Mayor of South Bend, Indiana', ideology: -25, noMatching: true,
      ratings: { money: 70, charisma: 60, organization: 55, debate: 70 }, historicalExit: '2020-03-01' },
    { id: 'klobuchar', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Amy Klobuchar', party: 'D', home: 'MN', title: 'U.S. Senator, Minnesota', ideology: -15, noMatching: true,
      ratings: { money: 40, charisma: 50, organization: 40, debate: 65 }, historicalExit: '2020-03-02' },
    { id: 'bloomberg', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'lawandorder', health: 'publicoption' }, name: 'Michael Bloomberg', party: 'D', home: 'NY', title: 'Former Mayor of New York', ideology: -10, entryDate: '2019-11-24', noMatching: true,
      ratings: { money: 99, charisma: 35, organization: 70, debate: 30 }, historicalExit: '2020-03-04' },
    { id: 'harris20', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Kamala Harris', party: 'D', home: 'CA', title: 'U.S. Senator, California', ideology: -35, noMatching: true,
      ratings: { money: 60, charisma: 60, organization: 50, debate: 65 }, historicalExit: '2019-12-03' },
    { id: 'booker20', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Cory Booker', party: 'D', home: 'NJ', title: 'U.S. Senator, New Jersey', ideology: -40, noMatching: true,
      ratings: { money: 40, charisma: 60, organization: 40, debate: 65 }, historicalExit: '2020-01-13' },
    { id: 'yang', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Andrew Yang', party: 'D', home: 'NY', title: 'Entrepreneur', ideology: -30, noMatching: true,
      ratings: { money: 45, charisma: 65, organization: 35, debate: 55 }, historicalExit: '2020-02-11' },
    { id: 'orourke', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Beto O\'Rourke', party: 'D', home: 'TX', title: 'Former U.S. Representative, Texas', ideology: -35, noMatching: true,
      ratings: { money: 50, charisma: 60, organization: 35, debate: 50 }, historicalExit: '2019-11-01' },
    { id: 'castro', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Julián Castro', party: 'D', home: 'TX', title: 'Former Housing Secretary', ideology: -40, noMatching: true,
      ratings: { money: 20, charisma: 45, organization: 25, debate: 55 }, historicalExit: '2020-01-02' },
    { id: 'steyer', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Tom Steyer', party: 'D', home: 'CA', title: 'Investor and activist', ideology: -40, noMatching: true,
      ratings: { money: 95, charisma: 35, organization: 40, debate: 40 }, historicalExit: '2020-02-29' },
    { id: 'gabbard', stances: { economy: 'rebuild', race: 'justice', covid: 'caution', crime: 'reformpolice', health: 'publicoption' }, name: 'Tulsi Gabbard', party: 'D', home: 'HI', title: 'U.S. Representative, Hawaii', ideology: -25, noMatching: true,
      ratings: { money: 30, charisma: 50, organization: 25, debate: 55 }, historicalExit: '2020-03-19' },
    { id: 'trump20', stances: { economy: 'reopen', race: 'opportunity', covid: 'reopenschools', crime: 'lawandorder', health: 'replaceaca' }, name: 'Donald Trump', party: 'R', home: 'FL', title: 'President of the United States', ideology: 35, incumbent: true, noMatching: true, noGeneralGrant: true,
      ratings: { money: 95, charisma: 75, organization: 90, debate: 55 }, historicalExit: null },
    { id: 'weld', stances: { economy: 'reopen', race: 'opportunity', covid: 'caution', crime: 'reformpolice', health: 'replaceaca' }, name: 'Bill Weld', party: 'R', home: 'MA', title: 'Former Governor of Massachusetts', ideology: 0,
      ratings: { money: 10, charisma: 35, organization: 10, debate: 45 }, historicalExit: '2020-03-18' },
    { id: 'jwalsh', stances: { economy: 'reopen', race: 'opportunity', covid: 'caution', crime: 'lawandorder', health: 'replaceaca' }, name: 'Joe Walsh', party: 'R', home: 'IL', title: 'Former U.S. Representative, Illinois', ideology: 45,
      ratings: { money: 10, charisma: 35, organization: 10, debate: 45 }, historicalExit: '2020-02-07' },
  ],

  staff: [
    { id: 'jomalleydillon', skill: 5, name: 'Jen O\'Malley Dillon', role: 'manager', with: 'biden20' },
    { id: 'mdonilon', skill: 4, name: 'Mike Donilon', role: 'admaker', with: 'biden20' },
    { id: 'janzalone', skill: 4, name: 'John Anzalone', role: 'pollster', with: 'biden20' },
    { id: 'kbedingfield', skill: 4, name: 'Kate Bedingfield', role: 'press', with: 'biden20' },
    { id: 'fshakir', skill: 4, name: 'Faiz Shakir', role: 'manager', with: 'sanders20' },
    { id: 'bparscale20', skill: 4, name: 'Brad Parscale', role: 'manager', with: 'trump20' },
    { id: 'bstepien', skill: 4, name: 'Bill Stepien', role: 'organizer', with: 'trump20' },
    { id: 'tfabrizio20', skill: 4, name: 'Tony Fabrizio', role: 'pollster', with: 'trump20' },
    { id: 'tmurtaugh', skill: 3, name: 'Tim Murtaugh', role: 'press', with: 'trump20' },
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
    { id: 'clyburn', name: 'Jim Clyburn', title: 'House Majority Whip, South Carolina', party: 'D', home: 'SC', weight: 5, ideology: -35, real: 'Endorsed Biden on February 26, 2020, three days before South Carolina' },
    { id: 'aoc', name: 'Alexandria Ocasio-Cortez', title: 'U.S. Representative, New York', party: 'D', home: 'NY', weight: 4, ideology: -75, real: 'Endorsed Sanders in October 2019' },
    { id: 'obama20', name: 'Barack Obama', title: 'Former President', party: 'D', home: 'IL', weight: 5, ideology: -25, real: 'Stayed neutral in the primaries, then endorsed Biden on April 14, 2020' },
    { id: 'haley20', name: 'Nikki Haley', title: 'Former UN Ambassador', party: 'R', home: 'SC', weight: 3, ideology: 45, real: 'Backed Trump and spoke at the Republican convention' },
    { id: 'cruz20', name: 'Ted Cruz', title: 'U.S. Senator, Texas', party: 'R', home: 'TX', weight: 3, ideology: 75, real: 'Backed Trump' },
    { id: 'lgraham20', name: 'Lindsey Graham', title: 'U.S. Senator, South Carolina', party: 'R', home: 'SC', weight: 3, ideology: 40, real: 'Backed Trump' },
  ],

  thirdParty: [
    { id: 'jorgensen', name: 'Jo Jorgensen', title: 'Libertarian Party nominee', home: 'SC', ideology: 30, startDate: '2020-05-23',
      share: 1.2, byState: { AL: 1.08, AK: 2.47, AZ: 1.52, AR: 1.08, CA: 1.07, CO: 1.61, CT: 1.11, DE: 0.99, DC: 0.59, FL: 0.64, GA: 1.24, HI: 0.96, ID: 1.89, IL: 1.1, IN: 1.94, IA: 1.16, KS: 2.23, KY: 1.23, LA: 1.01, ME: 1.73, MD: 1.1, MA: 1.29, MI: 1.09, MN: 1.07, MS: 0.61, MO: 1.36, MT: 2.53, NE: 2.12, NV: 1.05, NH: 1.64, NJ: 0.7, NM: 1.36, NY: 0.7, NC: 0.88, ND: 2.59, OH: 1.14, OK: 1.58, OR: 1.75, PA: 1.14, RI: 0.98, SC: 1.11, SD: 2.63, TN: 0.98, TX: 1.12, UT: 2.58, VT: 0.98, VA: 1.45, WA: 1.97, WV: 1.34, WI: 1.17, WY: 2.08 }, draws: { D: 0.45, R: 0.55 },
      real: 'Won 1.2% of the national vote', guide: 'A Clemson University lecturer, the Libertarian nominee won 1.2%.', guideHurts: 'She pulls a bit more from the Republican.' },
    { id: 'hawkins', name: 'Howie Hawkins', title: 'Green Party nominee', home: 'NY', ideology: -75, startDate: '2020-07-11',
      share: 0.3, draws: { D: 0.75, R: 0.25 },
      real: 'Won 0.3% of the national vote', guide: 'The Green nominee won 0.3%.', guideHurts: 'He pulls more from the Democrat.' },
  ],

  // Run as an independent: Kanye West, who really ran. He announced on July 4, 2020, got on the ballot in 12 states,
  // and won about 70,000 votes.
  independent: {
    ballotDeadline: '2020-08-31',
    candidates: [
      { id: 'kanye', name: 'Kanye West', title: 'Rapper, producer and fashion designer (ran in 2020)', home: 'WY', ideology: 20, baseShare: 14,
        stances: { economy: 'reopen', race: 'justice', covid: 'reopenschools', crime: 'reformpolice', health: 'publicoption' },
        blurb: 'One of the most famous musicians in the world, he told the 2015 MTV Video Music Awards he would run for president in 2020. He did: he announced on July 4, 2020, running under his own "Birthday Party." In real life he started too late to get on most ballots. Here he runs all year.',
        strengths: 'Strengths: enormous fame, money of his own, and millions of fans online. Weaknesses: no organization, no experience, no party, and a campaign many voters did not take seriously.',
        realNote: 'He really ran: he got on the ballot in 12 states and won about 70,000 votes.',
        ratings: { money: 75, charisma: 70, organization: 10, debate: 30 } },
    ],
    vpShortlist: [
      { id: 'tidball', debate: 35, name: 'Michelle Tidball', home: 'WY', ideology: 30, real: true },
      { id: 'ind-ceo20', debate: 50, name: 'A tech entrepreneur (game)', home: 'CA', ideology: 0 },
      { id: 'ind-gov20', debate: 55, name: 'A former governor who left her party (game)', home: 'CO', ideology: 0 },
    ],
  },

  guide: {
    delegateRules: 'Democrats: delegates split by vote share, and you need at least 15% to win any. Since a 2018 rule change, superdelegates cannot vote on the first ballot, so you need 1,991 pledged delegates. Many spring contests were moved later because of the pandemic. Republicans: President Trump faced only token opposition.',
    lateEntrants: 'Michael Bloomberg entered on November 24, 2019, skipped the four early states, and spent his own fortune on ads. He gets six weeks to build support before low polls can push him out.',
    matching: 'Matching money started January 1, 2020. Nearly every major candidate turned it down.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about 51 million',
    debatesIntro: 'nine real Democratic debates, from Houston in September 2019 to the audience-free Biden–Sanders debate in March 2020, no Republican debates, the two Biden–Trump debates in Cleveland and Nashville (the second was canceled), and the Harris–Pence debate in Salt Lake City.',
    eventsSpan: '2019–20',
    whoseEvents: 'Play as Biden and you face Iowa, Jim Clyburn, campaigning from home, and the Hunter Biden laptop story; play as Trump and you face impeachment, the pandemic, Lafayette Square, Tulsa and your own COVID diagnosis.',
    historyExample: 'Biden finished fourth in Iowa and fifth in New Hampshire, then won South Carolina and swept Super Tuesday.',
    realMoment: 'Some debates include a choice that really happened. Play Bloomberg in Las Vegas and you may be offered his first debate.',
    realMomentHurts: 'History says prepare for the attack you know is coming.',
    historyRepeat: 'Sanders, Warren or Buttigieg can beat Biden, and Trump can win a second term.',
    grantOptOut: 'Neither nominee took the public grant in 2020.',
    whoFirst: 'Joe Biden and Donald Trump are the real nominees. Bernie Sanders, Elizabeth Warren and Pete Buttigieg are real challenges. Kanye West (Independent) really ran.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '2020-01-01', spendingLimit: 51000 },
    general: { publicGrant: 103700, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate up to $2,800 per election.',
      'Candidates taking matching funds could spend about $51 million in the primaries. Nearly every major candidate turned the money down.',
      'Each major-party nominee could take a public grant of $103.7 million for the general election. Neither did.',
      'Super PACs raised and spent unlimited money for and against candidates (not modeled). It was the most expensive election in American history.',
    ],
  },

  // Biden's real finalists; Trump kept Pence.
  vpShortlist: {
    D: [
      { id: 'harrisVp', debate: 65, name: 'Kamala Harris', home: 'CA', ideology: -35 },
      { id: 'whitmer', debate: 55, name: 'Gretchen Whitmer', home: 'MI', ideology: -25 },
      { id: 'srice', debate: 60, name: 'Susan Rice', home: 'DC', ideology: -25 },
      { id: 'kbass', debate: 50, name: 'Karen Bass', home: 'CA', ideology: -45 },
      { id: 'duckworth', debate: 55, name: 'Tammy Duckworth', home: 'IL', ideology: -25 },
    ],
    R: [
      { id: 'pence20', debate: 65, name: 'Mike Pence', home: 'IN', ideology: 60, keepWith: 'trump20' },
      { id: 'rGame20', debate: 55, name: 'Nikki Haley (game)', home: 'SC', ideology: 45 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -22, 'South'), S('AK', 'Alaska', 3, -12, 'West'), S('AZ', 'Arizona', 11, -2, 'West'),
    S('AR', 'Arkansas', 6, -24, 'South'), S('CA', 'California', 55, 27, 'West'), S('CO', 'Colorado', 9, 11, 'West'),
    S('CT', 'Connecticut', 7, 16, 'NE'), S('DE', 'Delaware', 3, 9, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 29, 3, 'South'), S('GA', 'Georgia', 16, 4, 'South'), S('HI', 'Hawaii', 4, 27, 'West'),
    S('ID', 'Idaho', 4, -33, 'West'), S('IL', 'Illinois', 20, 15, 'Midwest'), S('IN', 'Indiana', 11, -18, 'Midwest'),
    S('IA', 'Iowa', 6, -10, 'Midwest'), S('KS', 'Kansas', 6, -17, 'Midwest'), S('KY', 'Kentucky', 8, -22, 'South'),
    S('LA', 'Louisiana', 8, -15, 'South'), S('ME', 'Maine', 4, 5, 'NE'), S('MD', 'Maryland', 10, 29, 'NE'),
    S('MA', 'Massachusetts', 11, 29, 'NE'), S('MI', 'Michigan', 16, 1, 'Midwest'), S('MN', 'Minnesota', 10, 5, 'Midwest'),
    S('MS', 'Mississippi', 6, -13, 'South'), S('MO', 'Missouri', 10, -18, 'Midwest'), S('MT', 'Montana', 3, -19, 'West'),
    S('NE', 'Nebraska', 5, -21, 'Midwest'), S('NV', 'Nevada', 6, 0, 'West'), S('NH', 'New Hampshire', 4, 3, 'NE'),
    S('NJ', 'New Jersey', 14, 12, 'NE'), S('NM', 'New Mexico', 5, 9, 'West'), S('NY', 'New York', 29, 19, 'NE'),
    S('NC', 'North Carolina', 15, 3, 'South'), S('ND', 'North Dakota', 3, -36, 'Midwest'), S('OH', 'Ohio', 18, -10, 'Midwest'),
    S('OK', 'Oklahoma', 7, -29, 'South'), S('OR', 'Oregon', 7, 14, 'West'), S('PA', 'Pennsylvania', 20, -3, 'NE'),
    S('RI', 'Rhode Island', 4, 17, 'NE'), S('SC', 'South Carolina', 9, -8, 'South'), S('SD', 'South Dakota', 3, -28, 'Midwest'),
    S('TN', 'Tennessee', 11, -19, 'South'), S('TX', 'Texas', 38, -2, 'South'), S('UT', 'Utah', 6, -23, 'West'),
    S('VT', 'Vermont', 3, 31, 'NE'), S('VA', 'Virginia', 13, 14, 'South'), S('WA', 'Washington', 12, 17, 'West'),
    S('WV', 'West Virginia', 5, -35, 'South'), S('WI', 'Wisconsin', 10, -1, 'Midwest'), S('WY', 'Wyoming', 3, -46, 'West')
  ],

  calendar: [
    C('2020-02-03', 'IA', 'D', 41, 'caucus'), C('2020-02-11', 'NH', 'D', 24, 'primary'), C('2020-02-22', 'NV', 'D', 36, 'caucus'),
    C('2020-02-29', 'SC', 'D', 54, 'primary'), C('2020-03-03', 'AL', 'D', 52, 'primary'), C('2020-03-03', 'AR', 'D', 31, 'primary'),
    C('2020-03-03', 'CA', 'D', 415, 'primary'), C('2020-03-03', 'CO', 'D', 67, 'primary'), C('2020-03-03', 'ME', 'D', 24, 'primary'),
    C('2020-03-03', 'MA', 'D', 91, 'primary'), C('2020-03-03', 'MN', 'D', 75, 'primary'), C('2020-03-03', 'NC', 'D', 110, 'primary'),
    C('2020-03-03', 'OK', 'D', 37, 'primary'), C('2020-03-03', 'TN', 'D', 64, 'primary'), C('2020-03-03', 'TX', 'D', 228, 'primary'),
    C('2020-03-03', 'UT', 'D', 29, 'primary'), C('2020-03-03', 'VT', 'D', 16, 'primary'), C('2020-03-03', 'VA', 'D', 99, 'primary'),
    C('2020-03-10', 'ID', 'D', 20, 'primary'), C('2020-03-10', 'MI', 'D', 125, 'primary'), C('2020-03-10', 'MS', 'D', 36, 'primary'),
    C('2020-03-10', 'MO', 'D', 68, 'primary'), C('2020-03-10', 'ND', 'D', 14, 'caucus'), C('2020-03-10', 'WA', 'D', 89, 'primary'),
    C('2020-03-17', 'AZ', 'D', 67, 'primary'), C('2020-03-17', 'FL', 'D', 219, 'primary'), C('2020-03-17', 'IL', 'D', 155, 'primary'),
    C('2020-04-07', 'WI', 'D', 84, 'primary'), C('2020-04-10', 'AK', 'D', 15, 'primary'), C('2020-04-17', 'WY', 'D', 14, 'caucus'),
    C('2020-04-28', 'OH', 'D', 136, 'primary'), C('2020-05-02', 'KS', 'D', 39, 'primary'), C('2020-05-12', 'NE', 'D', 29, 'primary'),
    C('2020-05-19', 'OR', 'D', 61, 'primary'), C('2020-05-22', 'HI', 'D', 24, 'primary'), C('2020-06-02', 'DC', 'D', 20, 'primary'),
    C('2020-06-02', 'IN', 'D', 82, 'primary'), C('2020-06-02', 'MD', 'D', 96, 'primary'), C('2020-06-02', 'MT', 'D', 19, 'primary'),
    C('2020-06-02', 'NM', 'D', 34, 'primary'), C('2020-06-02', 'PA', 'D', 186, 'primary'), C('2020-06-02', 'RI', 'D', 26, 'primary'),
    C('2020-06-02', 'SD', 'D', 16, 'primary'), C('2020-06-09', 'GA', 'D', 105, 'primary'), C('2020-06-09', 'WV', 'D', 28, 'primary'),
    C('2020-06-23', 'KY', 'D', 54, 'primary'), C('2020-06-23', 'NY', 'D', 274, 'primary'), C('2020-07-07', 'DE', 'D', 21, 'primary'),
    C('2020-07-07', 'NJ', 'D', 126, 'primary'), C('2020-07-11', 'LA', 'D', 54, 'primary'), C('2020-07-12', 'PR', 'D', 51, 'primary'),
    C('2020-08-11', 'CT', 'D', 60, 'primary'),
    C('2020-02-03', 'IA', 'R', 27, 'caucus'), C('2020-02-11', 'NH', 'R', 16, 'primary'), C('2020-02-22', 'NV', 'R', 23, 'caucus'),
    C('2020-02-29', 'SC', 'R', 35, 'primary'), C('2020-03-03', 'AL', 'R', 34, 'primary'), C('2020-03-03', 'AR', 'R', 20, 'primary'),
    C('2020-03-03', 'CA', 'R', 268, 'primary'), C('2020-03-03', 'CO', 'R', 43, 'primary'), C('2020-03-03', 'ME', 'R', 16, 'primary'),
    C('2020-03-03', 'MA', 'R', 59, 'primary'), C('2020-03-03', 'MN', 'R', 49, 'primary'), C('2020-03-03', 'NC', 'R', 71, 'primary'),
    C('2020-03-03', 'OK', 'R', 24, 'primary'), C('2020-03-03', 'TN', 'R', 41, 'primary'), C('2020-03-03', 'TX', 'R', 148, 'primary'),
    C('2020-03-03', 'UT', 'R', 19, 'primary'), C('2020-03-03', 'VT', 'R', 10, 'primary'), C('2020-03-03', 'VA', 'R', 64, 'primary'),
    C('2020-03-10', 'ID', 'R', 13, 'primary'), C('2020-03-10', 'MI', 'R', 81, 'primary'), C('2020-03-10', 'MS', 'R', 23, 'primary'),
    C('2020-03-10', 'MO', 'R', 44, 'primary'), C('2020-03-10', 'ND', 'R', 9, 'caucus'), C('2020-03-10', 'WA', 'R', 58, 'primary'),
    C('2020-03-17', 'AZ', 'R', 43, 'primary'), C('2020-03-17', 'FL', 'R', 142, 'primary'), C('2020-03-17', 'IL', 'R', 100, 'primary'),
    C('2020-04-07', 'WI', 'R', 54, 'primary'), C('2020-04-10', 'AK', 'R', 10, 'primary'), C('2020-04-17', 'WY', 'R', 9, 'caucus'),
    C('2020-04-28', 'OH', 'R', 88, 'primary'), C('2020-05-02', 'KS', 'R', 25, 'primary'), C('2020-05-12', 'NE', 'R', 19, 'primary'),
    C('2020-05-19', 'OR', 'R', 39, 'primary'), C('2020-05-22', 'HI', 'R', 16, 'primary'), C('2020-06-02', 'DC', 'R', 13, 'primary'),
    C('2020-06-02', 'IN', 'R', 53, 'primary'), C('2020-06-02', 'MD', 'R', 62, 'primary'), C('2020-06-02', 'MT', 'R', 12, 'primary'),
    C('2020-06-02', 'NM', 'R', 22, 'primary'), C('2020-06-02', 'PA', 'R', 120, 'primary'), C('2020-06-02', 'RI', 'R', 17, 'primary'),
    C('2020-06-02', 'SD', 'R', 10, 'primary'), C('2020-06-09', 'GA', 'R', 68, 'primary'), C('2020-06-09', 'WV', 'R', 18, 'primary'),
    C('2020-06-23', 'KY', 'R', 35, 'primary'), C('2020-06-23', 'NY', 'R', 177, 'primary'), C('2020-07-07', 'DE', 'R', 14, 'primary'),
    C('2020-07-07', 'NJ', 'R', 82, 'primary'), C('2020-07-11', 'LA', 'R', 35, 'primary'), C('2020-07-12', 'PR', 'R', 33, 'primary'),
    C('2020-08-11', 'CT', 'R', 39, 'primary')
  ],

  debates: [
    { date: '2019-09-12', phase: 'primary', party: 'D', title: 'ABC debate, Houston', topics: ['health', 'economy', 'race', 'crime'],
      note: 'The first debate with the top ten on one stage.' },
    { date: '2019-10-15', phase: 'primary', party: 'D', title: 'CNN–New York Times debate, Westerville', topics: ['health', 'economy', 'crime', 'race'],
      note: 'Twelve candidates, the most ever on one debate stage.' },
    { date: '2019-11-20', phase: 'primary', party: 'D', title: 'MSNBC debate, Atlanta', topics: ['economy', 'health', 'race', 'crime'] },
    { date: '2019-12-19', phase: 'primary', party: 'D', title: 'PBS–Politico debate, Los Angeles', topics: ['economy', 'health', 'race', 'crime'] },
    { date: '2020-01-14', phase: 'primary', party: 'D', title: 'CNN debate, Des Moines', topics: ['health', 'economy', 'race', 'crime'],
      note: 'Three weeks before Iowa.' },
    { date: '2020-02-07', phase: 'primary', party: 'D', title: 'ABC debate, Manchester', topics: ['health', 'economy', 'race', 'crime'],
      note: 'Four days after the troubled Iowa caucuses.' },
    { date: '2020-02-19', phase: 'primary', party: 'D', title: 'NBC debate, Las Vegas', topics: ['economy', 'health', 'race', 'crime'],
      note: 'Michael Bloomberg\'s first debate.',
      traps: [{ who: 'bloomberg', issue: 'race', label: 'Struggle to answer Warren about women who signed nondisclosure agreements at your company', points: -10,
        feedback: 'Warren pressed Bloomberg on nondisclosure agreements, and he was widely seen as having lost the night. It really happened.' }] },
    { date: '2020-02-25', phase: 'primary', party: 'D', title: 'CBS debate, Charleston', topics: ['economy', 'health', 'race', 'crime'],
      note: 'Four days before South Carolina.' },
    { date: '2020-03-15', phase: 'primary', party: 'D', title: 'CNN–Univision debate, Washington', topics: ['covid', 'health', 'economy', 'race'],
      note: 'Biden and Sanders alone, with no audience, because of the pandemic.' },
    { date: '2020-09-29', phase: 'general', title: 'Biden–Trump debate, Cleveland', topics: ['covid', 'economy', 'race', 'health'],
      note: 'At Case Western Reserve University. Constant interruptions; most viewers called it the most chaotic debate ever.' },
    { date: '2020-10-07', phase: 'vp', title: 'Harris–Pence debate, Salt Lake City', topics: ['covid', 'economy', 'health'] },
    { date: '2020-10-22', phase: 'general', title: 'Biden–Trump debate, Nashville', topics: ['covid', 'race', 'economy', 'health'],
      note: 'At Belmont University, with muted microphones. The October 15 debate was canceled after the commission made it virtual.' },
  ],

  events: [
    { id: 'impeachment', date: '2019-12-18', target: 'trump20', title: 'Impeachment',
      text: 'The House votes on two articles of impeachment over your dealings with Ukraine.',
      choices: [
        { label: 'Call it a hoax and rally your supporters', effects: { momentum: 1, org: 2 } },
        { label: 'Keep a low profile and let the Senate handle it', effects: {} },
      ],
      real: [{ who: 'trump20', choice: 0, text: 'The House impeached Trump on December 18, 2019. The Senate acquitted him on February 5, 2020, and his approval among Republicans stayed high.' }] },
    { id: 'bloomberg-money', date: '2019-11-25', target: 'bloomberg', title: 'A late start',
      text: 'You entered too late for Iowa and New Hampshire. You can afford to skip them and blanket the Super Tuesday states with ads.',
      choices: [
        { label: 'Skip the early states and spend whatever it takes', effects: { money: 5000, momentum: 1 } },
        { label: 'Compete everywhere', effects: { org: 2 } },
      ],
      real: [{ who: 'bloomberg', choice: 0, text: 'Bloomberg spent about $1 billion of his own money. He won only American Samoa and dropped out the day after Super Tuesday.' }] },
    { id: 'iowa-app', date: '2020-02-03', target: 'buttigieg', title: 'Iowa night',
      text: 'The Iowa Democratic Party\'s new reporting app has failed and no results are coming. Your numbers look good.',
      choices: [
        { label: 'Declare victory before any results are out', effects: { momentum: 2 } },
        { label: 'Wait for official results', effects: {} },
      ],
      real: [{ who: 'buttigieg', choice: 0, text: 'Buttigieg declared victory that night. Days later he narrowly led in delegates while Sanders won the popular vote.' }] },
    { id: 'biden-nh', date: '2020-02-11', target: 'biden20', title: 'Leave New Hampshire',
      text: 'You finished fourth in Iowa and are headed for a bad night in New Hampshire.',
      choices: [
        { label: 'Fly to South Carolina before the results come in', effects: { momentum: 1 } },
        { label: 'Stay and face the results', effects: { momentum: -1 } },
      ],
      real: [{ who: 'biden20', choice: 0, text: 'Biden left for South Carolina on primary night. He finished fifth in New Hampshire.' }] },
    { id: 'clyburn-endorse', date: '2020-02-26', target: 'biden20', title: 'Jim Clyburn',
      text: 'South Carolina\'s most powerful Democrat is ready to endorse you, three days before the primary.',
      choices: [
        { label: 'Accept and campaign together across the state', effects: { momentum: 4, org: 3 } },
        { label: 'Accept quietly', effects: { momentum: 2 } },
      ],
      real: [{ who: 'biden20', choice: 0, text: 'Clyburn endorsed Biden on February 26, 2020. Biden won South Carolina by nearly 30 points and swept Super Tuesday days later.' }] },
    { id: 'covid-emergency', date: '2020-03-13', target: 'trump20', title: 'A pandemic',
      text: 'A new coronavirus is spreading across the country. Schools and businesses are closing.',
      choices: [
        { label: 'Declare a national emergency and lead daily briefings', effects: { momentum: 1 } },
        { label: 'Say the virus is under control and focus on the economy', effects: { momentum: -2 } },
      ],
      real: [{ who: 'trump20', choice: 0, text: 'Trump declared a national emergency on March 13, 2020, and held near-daily White House briefings for weeks.' }] },
    { id: 'campaign-home', date: '2020-03-25', target: 'biden20', title: 'Campaigning from home',
      text: 'The pandemic has shut down rallies. Your aides build a TV studio in your basement in Delaware.',
      choices: [
        { label: 'Campaign from home and follow public-health advice', effects: { momentum: -1, nationalShift: 1 } },
        { label: 'Get back on the road as soon as possible', effects: { momentum: 1 } },
      ],
      real: [{ who: 'biden20', choice: 0, text: 'Biden campaigned mostly from home through the spring and summer, with small, distanced events in the fall.' }] },
    { id: 'breakfast-club', date: '2020-05-22', target: 'biden20', title: 'The Breakfast Club',
      text: 'On a popular radio show, the host presses you about Black voters who are still undecided.',
      choices: [
        { label: 'Say "you ain\'t black" if they can\'t decide between you and Trump', effects: { momentum: -2 } },
        { label: 'Talk about your record and your plans', effects: {} },
      ],
      real: [{ who: 'biden20', choice: 0, text: 'Biden said it on May 22, 2020, and apologized the same day, saying he "shouldn\'t have been so cavalier."' }] },
    { id: 'lafayette', date: '2020-06-01', target: 'trump20', title: 'Lafayette Square',
      text: 'Protests over the killing of George Floyd have reached the White House. You want to show strength.',
      choices: [
        { label: 'Walk across cleared Lafayette Square and hold up a Bible at St. John\'s Church', effects: { momentum: -1, org: 2 } },
        { label: 'Give a speech on unity from the Oval Office', effects: {} },
      ],
      real: [{ who: 'trump20', choice: 0, text: 'Police and National Guard troops cleared protesters from the square before Trump\'s walk on June 1, 2020. Critics condemned it; supporters praised a show of order.' }] },
    { id: 'tulsa', date: '2020-06-20', target: 'trump20', title: 'Back on the road',
      text: 'You want to restart rallies. Your campaign says a million people have asked for tickets to Tulsa.',
      choices: [
        { label: 'Hold the big indoor rally', effects: { momentum: -2 } },
        { label: 'Hold smaller outdoor rallies', effects: { momentum: 1 } },
      ],
      real: [{ who: 'trump20', choice: 0, text: 'The Tulsa rally on June 20, 2020 drew a crowd far smaller than the arena\'s capacity.' }] },
    { id: 'covid-diagnosis', date: '2020-10-02', target: 'trump20', title: 'A positive test',
      text: 'You and the First Lady have tested positive for COVID-19.',
      choices: [
        { label: 'Go to Walter Reed, then return quickly and say "don\'t be afraid of COVID"', effects: { momentum: -1 } },
        { label: 'Stay off the trail for two weeks', effects: { momentum: -2 } },
      ],
      real: [{ who: 'trump20', choice: 0, text: 'Trump spent three nights at Walter Reed hospital and was back at rallies within about ten days.' }] },
    { id: 'hunter-laptop', date: '2020-10-14', target: 'biden20', title: 'The laptop story',
      text: 'The New York Post publishes emails it says came from your son Hunter\'s laptop.',
      choices: [
        { label: 'Call it a smear and refuse to discuss it', effects: { momentum: -1 } },
        { label: 'Answer every question about it', effects: { momentum: -2 } },
      ],
      real: [{ who: 'biden20', choice: 0, text: 'Biden called the story a smear. Twitter and Facebook limited its spread at first, which became its own controversy.' }] },

    // Kanye West's real 2020 run (only when you play him).
    { id: 'kanye-announce', date: '2020-07-04', target: 'kanye', title: '#2020VISION',
      text: 'Five years after you promised it at the MTV Video Music Awards, you are ready to announce.',
      choices: [
        { label: 'Announce on Twitter, on the Fourth of July', effects: { momentum: 3 } },
        { label: 'Wait until your ballot team is ready', effects: { org: 5 } },
      ],
      real: [{ who: 'kanye', choice: 0, text: 'West announced his run on Twitter on July 4, 2020, after the filing deadlines in several states had already passed.' }] },
    { id: 'kanye-rally', date: '2020-07-19', target: 'kanye', title: 'North Charleston',
      text: 'You are holding your first campaign event, in South Carolina.',
      choices: [
        { label: 'Speak with no script, from the heart', effects: { momentum: -2 } },
        { label: 'Give a prepared speech on your platform', effects: { momentum: 1 } },
      ],
      real: [{ who: 'kanye', choice: 0, text: 'West spoke without notes on religion, abortion and history. The emotional, rambling event drew heavy criticism, and he missed South Carolina\'s ballot deadline.' }] },
  ],
};
