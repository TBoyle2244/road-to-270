// 2012 presidential election.
// Sources: Wikipedia "2012 Republican Party presidential primaries" (calendar, delegates, winner-take-all states,
// 2,286 delegates and 1,144 to win, candidate dates), "2012 United States presidential election" (state results),
// "2012 Green National Convention" and "Third party and independent candidates for the 2012 United States presidential
// election" (Roseanne Barr); FEC 2012 spending limits ($45.6 million primary, $91.2 million general; neither nominee
// took public money); national exit poll, November 6, 2012. Electoral votes follow the 2010 census.
// Republicans: winner-take-all where the source says so. Democrats: President Obama was unopposed, so the Democratic
// calendar is simplified: the Republican dates, with 2008 Democratic delegate counts scaled to 4,750 pledged (game) and
// superdelegates making up the real 5,556.
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 2012
// Obama-minus-Romney margin with the home-state and regional pull removed, shifted 2 points toward Romney (see docs).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 2012,
  startDate: '2011-09-05',
  electionDay: '2012-11-06',
  conventions: { D: '2012-09-04', R: '2012-08-27' },
  houseControl: 'R',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 2779, R: 1144 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are elected directly in each congressional district, so a strong statewide win brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },
  superdelegates: { D: { count: 806, date: '2012-06-27' } },

  realNominees: { D: { name: 'Barack Obama', vp: 'Joe Biden' }, R: { name: 'Mitt Romney', vp: 'Paul Ryan' } },
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'R', CA: 'D', CO: 'D', CT: 'D', DE: 'D', DC: 'D', FL: 'D', GA: 'R', HI: 'D', ID: 'R', IL: 'D', IN: 'R', IA: 'D', KS: 'R', KY: 'R', LA: 'R', ME: 'D', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'R', MO: 'R', MT: 'R', NE: 'R', NV: 'D', NH: 'D', NJ: 'D', NM: 'D', NY: 'D', NC: 'R', ND: 'R', OH: 'D', OK: 'R', OR: 'D', PA: 'D', RI: 'D', SC: 'R', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'D', VA: 'D', WA: 'D', WV: 'R', WI: 'D', WY: 'R' },
  historicalResult: 'In real life, President Barack Obama beat Mitt Romney 332 to 206 electoral votes, 51.1% to 47.2%. Libertarian Gary Johnson won 1.0%, Green Jill Stein 0.4%, and Roseanne Barr, for the Peace and Freedom Party, about 0.05%.',
  blurb: 'Unemployment is still about 9%, the Tea Party swept Congress a year ago, and President Obama\'s health-care law is a battle cry for Republicans. Mitt Romney is the front-runner but can\'t break 25% in the polls, as Rick Perry, Herman Cain, Newt Gingrich and Rick Santorum each take turns at the top. Ron Paul has an army of young volunteers. And comedian Roseanne Barr says she is running too.',

  // Issue weights: the most important issue facing the country, national exit poll of November 6, 2012: the economy
  // 59%, health care 18%, the federal deficit 15%, foreign policy 5%. Taxes and same-sex marriage were not on the list;
  // their weights are game estimates. Appeal numbers and regional numbers (salience) are game estimates.
  issueSource: 'national exit poll, November 2012',
  issues: [
    { id: 'economy', name: 'The economy', weight: 2.0, salience: { NE: 1, South: 1, Midwest: 1.2, West: 1.1 }, options: [
      { id: 'forward', label: 'Forward: the recovery is working; grow the economy from the middle out', lean: -20, appeal: { D: 2.5, R: -1.5, general: 1.5 }, regions: { Midwest: 1, NE: 0.5 } },
      { id: 'jobsplan', label: 'Obama failed: a businessman\'s plan for 12 million jobs', lean: 40, appeal: { D: -1.5, R: 2.5, general: 1 }, regions: { South: 1, West: 0.5 } } ] },
    { id: 'health', name: 'Health care', weight: 1.1, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'keepaca', label: 'Keep the health-care law: no one turned away for a pre-existing condition', lean: -35, appeal: { D: 2.5, R: -2, general: 1 }, regions: { NE: 1, West: 0.5 } },
      { id: 'repeal', label: 'Repeal and replace Obamacare', lean: 45, appeal: { D: -2, R: 3, general: 0.5 }, regions: { South: 1, Midwest: 0.5 } } ] },
    { id: 'deficit', name: 'The deficit', weight: 0.9, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'balanced', label: 'A balanced approach: spending cuts plus higher taxes above $250,000', lean: -15, appeal: { D: 2, R: -1, general: 1 }, regions: { NE: 0.5, Midwest: 0.5 } },
      { id: 'cutspending', label: 'Cut spending, don\'t raise taxes', lean: 45, appeal: { D: -1.5, R: 3, general: 0.5 }, regions: { South: 1, West: 0.5 } } ] },
    { id: 'taxes', name: 'Taxes', weight: 0.6, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'fairshare', label: 'Ask the wealthy to pay their fair share', lean: -25, appeal: { D: 2, R: -1, general: 1 }, regions: { Midwest: 0.5, NE: 0.5 } },
      { id: 'cutrates', label: 'Cut every income tax rate by 20%', lean: 40, appeal: { D: -1, R: 2.5, general: 0.5 }, regions: { South: 1 } } ] },
    { id: 'values', name: 'Same-sex marriage', weight: 0.5, salience: { NE: 0.8, South: 1.3, Midwest: 1, West: 0.9 }, options: [
      { id: 'marriageeq', label: 'Same-sex couples should be able to marry', lean: -40, appeal: { D: 2, R: -2, general: 0.5 }, regions: { NE: 1, West: 1 } },
      { id: 'tradmarriage', label: 'Marriage is between a man and a woman', lean: 45, appeal: { D: -1, R: 2.5, general: 0.5 }, regions: { South: 1.5 } } ] },
    { id: 'world', name: 'Foreign policy', weight: 0.4, salience: { NE: 1, South: 1.1, Midwest: 0.9, West: 1 }, options: [
      { id: 'binladen', label: 'Bin Laden is dead and the Iraq war is over', lean: -15, appeal: { D: 2, R: -0.5, general: 1 }, regions: { NE: 0.5 } },
      { id: 'strength', label: 'Peace through strength: stand up to Iran and Russia', lean: 40, appeal: { D: -1, R: 2.5, general: 0.5 }, regions: { South: 1 } } ] },
  ],

  debateQuestions: {
    economy: 'Unemployment is about 8%. What will you do to create jobs?',
    health: 'Should the Affordable Care Act be repealed?',
    deficit: 'The national debt is 16 trillion dollars. How would you cut the deficit?',
    taxes: 'Will you raise taxes on anyone?',
    values: 'Should same-sex couples be allowed to marry?',
    world: 'What would you do if Iran gets close to a nuclear weapon?',
  },

  candidates: [
    { id: 'obama12', stances: { economy: 'forward', health: 'keepaca', deficit: 'balanced', taxes: 'fairshare', values: 'marriageeq', world: 'binladen' }, name: 'Barack Obama', party: 'D', home: 'IL', title: 'President of the United States', ideology: -25, incumbent: true, noMatching: true, noGeneralGrant: true,
      ratings: { money: 95, charisma: 85, organization: 95, debate: 60 }, historicalExit: null },
    { id: 'romney12', stances: { economy: 'jobsplan', health: 'repeal', deficit: 'cutspending', taxes: 'cutrates', values: 'tradmarriage', world: 'strength' }, name: 'Mitt Romney', party: 'R', home: 'MA', title: 'Former Governor of Massachusetts', ideology: 35, noMatching: true, noGeneralGrant: true,
      ratings: { money: 90, charisma: 50, organization: 85, debate: 70 }, historicalExit: null },
    { id: 'santorum', stances: { economy: 'jobsplan', health: 'repeal', deficit: 'cutspending', taxes: 'cutrates', values: 'tradmarriage', world: 'strength' }, name: 'Rick Santorum', party: 'R', home: 'PA', title: 'Former Senator from Pennsylvania', ideology: 75,
      ratings: { money: 30, charisma: 55, organization: 35, debate: 60 }, historicalExit: '2012-04-10' },
    { id: 'gingrich', stances: { economy: 'jobsplan', health: 'repeal', deficit: 'cutspending', taxes: 'cutrates', values: 'tradmarriage', world: 'strength' }, name: 'Newt Gingrich', party: 'R', home: 'GA', title: 'Former Speaker of the House', ideology: 55,
      ratings: { money: 45, charisma: 55, organization: 35, debate: 80 }, historicalExit: '2012-05-02' },
    { id: 'rpaul12', stances: { economy: 'jobsplan', health: 'repeal', deficit: 'cutspending', taxes: 'cutrates', values: 'tradmarriage', world: 'binladen' }, name: 'Ron Paul', party: 'R', home: 'TX', title: 'U.S. Representative, Texas', ideology: 60,
      ratings: { money: 60, charisma: 55, organization: 60, debate: 55 }, historicalExit: '2012-05-14' },
    { id: 'perry', stances: { economy: 'jobsplan', health: 'repeal', deficit: 'cutspending', taxes: 'cutrates', values: 'tradmarriage', world: 'strength' }, name: 'Rick Perry', party: 'R', home: 'TX', title: 'Governor of Texas', ideology: 60,
      ratings: { money: 75, charisma: 50, organization: 55, debate: 30 }, historicalExit: '2012-01-19' },
    { id: 'bachmann', stances: { economy: 'jobsplan', health: 'repeal', deficit: 'cutspending', taxes: 'cutrates', values: 'tradmarriage', world: 'strength' }, name: 'Michele Bachmann', party: 'R', home: 'MN', title: 'U.S. Representative, Minnesota', ideology: 75,
      ratings: { money: 45, charisma: 55, organization: 35, debate: 55 }, historicalExit: '2012-01-04' },
    { id: 'cain', stances: { economy: 'jobsplan', health: 'repeal', deficit: 'cutspending', taxes: 'cutrates', values: 'tradmarriage', world: 'strength' }, name: 'Herman Cain', party: 'R', home: 'GA', title: 'Former chief executive of Godfather\'s Pizza', ideology: 55,
      ratings: { money: 40, charisma: 70, organization: 20, debate: 55 }, historicalExit: '2011-12-03' },
    { id: 'huntsman', stances: { economy: 'jobsplan', health: 'repeal', deficit: 'cutspending', taxes: 'cutrates', values: 'marriageeq', world: 'strength' }, name: 'Jon Huntsman', party: 'R', home: 'UT', title: 'Former Governor of Utah and ambassador to China', ideology: 15,
      ratings: { money: 40, charisma: 40, organization: 30, debate: 50 }, historicalExit: '2012-01-16' },
  ],

  staff: [
    { id: 'jmessina', skill: 5, name: 'Jim Messina', role: 'manager', with: 'obama12' },
    { id: 'daxelrod12', skill: 5, name: 'David Axelrod', role: 'admaker', with: 'obama12' },
    { id: 'jbenenson12', skill: 4, name: 'Joel Benenson', role: 'pollster', with: 'obama12' },
    { id: 'blabolt', skill: 3, name: 'Ben LaBolt', role: 'press', with: 'obama12' },
    { id: 'jbird', skill: 5, name: 'Jeremy Bird', role: 'organizer', with: 'obama12' },
    { id: 'mrhoades', skill: 4, name: 'Matt Rhoades', role: 'manager', with: 'romney12' },
    { id: 'sstevens', skill: 3, name: 'Stuart Stevens', role: 'admaker', with: 'romney12' },
    { id: 'nnewhouse', skill: 4, name: 'Neil Newhouse', role: 'pollster', with: 'romney12' },
    { id: 'efehrnstrom', skill: 3, name: 'Eric Fehrnstrom', role: 'press', with: 'romney12' },
    { id: 'szwick', skill: 5, name: 'Spencer Zwick', role: 'fundraiser', with: 'romney12' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former cable news producer (game)', role: 'press' },
    { id: 'g-press2', skill: 2, name: 'A social-media director (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A data-analytics whiz (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A viral-video producer (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A Tea Party organizer (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A church-network organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'A super PAC-friendly donor (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'bclinton12', name: 'Bill Clinton', title: 'Former President', party: 'D', home: 'AR', weight: 5, ideology: -20, real: 'Gave the big speech for Obama at the Democratic convention' },
    { id: 'trumka', name: 'Richard Trumka', title: 'President of the AFL-CIO', party: 'D', home: 'PA', weight: 4, ideology: -50, real: 'The AFL-CIO backed Obama' },
    { id: 'christie12', name: 'Chris Christie', title: 'Governor of New Jersey', party: 'R', home: 'NJ', weight: 4, ideology: 30, real: 'Endorsed Romney in October 2011 and gave the convention keynote' },
    { id: 'haley', name: 'Nikki Haley', title: 'Governor of South Carolina', party: 'R', home: 'SC', weight: 3, ideology: 45, real: 'Endorsed Romney in December 2011' },
    { id: 'jebbush', name: 'Jeb Bush', title: 'Former Governor of Florida', party: 'R', home: 'FL', weight: 4, ideology: 35, real: 'Endorsed Romney in March 2012' },
    { id: 'trump12', name: 'Donald Trump', title: 'Businessman and TV host', party: 'R', home: 'NY', weight: 3, ideology: 30, real: 'Endorsed Romney in Las Vegas on February 2, 2012' },
    { id: 'perryEnd', name: 'Rick Perry', title: 'Governor of Texas', party: 'R', home: 'TX', weight: 3, ideology: 60, real: 'Dropped out and endorsed Gingrich on January 19, 2012' },
    { id: 'cainEnd', name: 'Herman Cain', title: 'Former candidate', party: 'R', home: 'GA', weight: 2, ideology: 55, real: 'Endorsed Gingrich in January 2012' },
  ],

  thirdParty: [
    { id: 'johnson12', name: 'Gary Johnson', title: 'Libertarian Party nominee', home: 'NM', ideology: 30, startDate: '2012-05-05',
      share: 1.0, byState: { AL: 0.59, AK: 2.46, AZ: 1.39, AR: 1.52, CA: 1.1, CO: 1.38, CT: 0.81, DE: 0.94, DC: 0.71, FL: 0.53, GA: 1.16, HI: 0.88, ID: 1.44, IL: 1.07, IN: 1.91, IA: 0.82, KS: 1.76, KY: 0.95, LA: 0.91, ME: 1.31, MD: 1.12, MA: 0.98, MI: 0.16, MN: 1.2, MS: 0.52, MO: 1.56, MT: 2.93, NE: 1.4, NV: 1.08, NH: 1.16, NJ: 0.58, NM: 3.55, NY: 0.67, NC: 0.99, ND: 1.62, OH: 0.89, OK: 0.05, OR: 1.35, PA: 0.87, RI: 0.98, SC: 0.83, SD: 1.59, TN: 0.76, TX: 1.11, UT: 1.24, VT: 1.17, VA: 0.81, WA: 1.35, WV: 0.94, WI: 0.67, WY: 2.14 }, draws: { D: 0.4, R: 0.6 },
      real: 'Won 1.0% of the national vote, a Libertarian record at the time', guide: 'The former Republican governor of New Mexico left the Republican race in December 2011 and won the Libertarian nomination. He won 1.0%, best in his home state.', guideHurts: 'He pulls a bit more from the Republican.' },
    { id: 'stein12', name: 'Jill Stein', title: 'Green Party nominee', home: 'MA', ideology: -70, startDate: '2012-07-14',
      share: 0.4, draws: { D: 0.7, R: 0.3 },
      real: 'Won 0.4% of the national vote', guide: 'A Massachusetts doctor who beat Roseanne Barr for the Green nomination in July 2012 and won 0.4%.', guideHurts: 'She pulls more from the Democrat.' },
  ],

  // Run as an independent: Roseanne Barr, who really ran: she lost the Green Party nomination to Jill Stein on
  // July 14, 2012, then won the Peace and Freedom Party's nomination on August 4.
  independent: {
    ballotDeadline: '2012-08-31',
    candidates: [
      { id: 'roseanne', name: 'Roseanne Barr', title: 'Comedian and star of "Roseanne" (ran in 2012)', home: 'HI', ideology: -55, baseShare: 26,
        stances: { economy: 'forward', health: 'keepaca', deficit: 'balanced', taxes: 'fairshare', values: 'marriageeq', world: 'binladen' },
        blurb: 'The star of one of TV\'s biggest sitcoms says the two parties have failed working people, and she is running for president. In real life she sought the Green Party nomination, lost it to Jill Stein, and ran on the Peace and Freedom ticket instead. Here she runs as an independent everywhere.',
        strengths: 'Strengths: famous, funny and blunt, with a working-class story. Weaknesses: far to the left of most voters, little money, no organization, and many people don\'t take her seriously.',
        realNote: 'She really ran: she lost the Green nomination, won the Peace and Freedom Party\'s, and got more than 50,000 votes in California alone.',
        ratings: { money: 35, charisma: 75, organization: 10, debate: 50 } },
    ],
    vpShortlist: [
      { id: 'sheehan', debate: 45, name: 'Cindy Sheehan', home: 'CA', ideology: -75, real: true },
      { id: 'ind-labor12', debate: 50, name: 'A union leader (game)', home: 'OH', ideology: -40 },
      { id: 'ind-gov12', debate: 55, name: 'A former Democratic governor (game)', home: 'NM', ideology: -20 },
    ],
  },

  guide: {
    delegateRules: 'Republicans: 2,286 delegates, 1,144 to win. Some states give every delegate to the winner; most split them by vote share. Democrats: President Obama ran unopposed.',
    lateEntrants: 'Every Republican is in the race on September 5, 2011. Rick Perry entered three weeks earlier and starts near the top.',
    matching: 'Matching money started January 1, 2012. Obama and Romney turned it down to spend without limits.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about 45.6 million',
    debatesIntro: 'six real Republican debates, from the Reagan Library in September 2011 to Mesa in February 2012, the three Obama–Romney debates in Denver, Hempstead and Boca Raton, and the Biden–Ryan debate in Danville.',
    eventsSpan: '2011–12',
    whoseEvents: 'Play as Romney and you face "I like being able to fire people," your tax returns, the "47 percent" video and Clint Eastwood\'s empty chair; play as Obama and you face "you didn\'t build that," same-sex marriage, Benghazi and Hurricane Sandy.',
    historyExample: 'Perry, Cain and Gingrich each led the national Republican polls in late 2011 before fading.',
    realMoment: 'Some debates include a choice that really happened. Play Perry in Michigan and you may be offered his "oops"; play Obama in Denver and you may be offered his flat first debate.',
    realMomentHurts: 'History says prepare.',
    historyRepeat: 'Gingrich, Santorum or Perry can beat Romney, and Romney can beat Obama.',
    grantOptOut: 'In 2012, for the first time, neither nominee took the public grant: Obama and Romney both raised their own money.',
    whoFirst: 'Barack Obama is the easiest start: no primary and the most money. Mitt Romney has money and organization but a restless party. Rick Santorum and Newt Gingrich are real challenges. Roseanne Barr (Independent) really ran.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '2012-01-01', spendingLimit: 45600 },
    general: { publicGrant: 91240, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate up to $2,500 per election.',
      'Candidates taking matching funds could spend about $45.6 million in the primaries. Obama and Romney turned the money down.',
      'Each major-party nominee could take a $91.2 million public grant for the general election. For the first time, neither did.',
      'After the Supreme Court\'s Citizens United decision (2010), "super PACs" could raise and spend unlimited money for or against candidates. They spent hundreds of millions (not modeled).',
    ],
  },

  // Romney's real finalists; Obama kept Biden.
  vpShortlist: {
    D: [
      { id: 'biden12', debate: 70, name: 'Joe Biden', home: 'DE', ideology: -20, keepWith: 'obama12' },
      { id: 'dGame12', debate: 55, name: 'Tim Kaine (game)', home: 'VA', ideology: -15 },
    ],
    R: [
      { id: 'pryan', debate: 60, name: 'Paul Ryan', home: 'WI', ideology: 55 },
      { id: 'portman', debate: 55, name: 'Rob Portman', home: 'OH', ideology: 30 },
      { id: 'pawlenty12', debate: 50, name: 'Tim Pawlenty', home: 'MN', ideology: 35 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -24, 'South'), S('AK', 'Alaska', 3, -16, 'West'), S('AZ', 'Arizona', 11, -11, 'West'),
    S('AR', 'Arkansas', 6, -26, 'South'), S('CA', 'California', 55, 21, 'West'), S('CO', 'Colorado', 9, 3, 'West'),
    S('CT', 'Connecticut', 7, 17, 'NE'), S('DE', 'Delaware', 3, 18, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 29, -1, 'South'), S('GA', 'Georgia', 16, -10, 'South'), S('HI', 'Hawaii', 4, 41, 'West'),
    S('ID', 'Idaho', 4, -34, 'West'), S('IL', 'Illinois', 20, 7, 'Midwest'), S('IN', 'Indiana', 11, -15, 'Midwest'),
    S('IA', 'Iowa', 6, 2, 'Midwest'), S('KS', 'Kansas', 6, -26, 'Midwest'), S('KY', 'Kentucky', 8, -25, 'South'),
    S('LA', 'Louisiana', 8, -19, 'South'), S('ME', 'Maine', 4, 15, 'NE'), S('MD', 'Maryland', 10, 26, 'NE'),
    S('MA', 'Massachusetts', 11, 29, 'NE'), S('MI', 'Michigan', 16, 5, 'Midwest'), S('MN', 'Minnesota', 10, 3, 'Midwest'),
    S('MS', 'Mississippi', 6, -14, 'South'), S('MO', 'Missouri', 10, -14, 'Midwest'), S('MT', 'Montana', 3, -16, 'West'),
    S('NE', 'Nebraska', 5, -26, 'Midwest'), S('NV', 'Nevada', 6, 4, 'West'), S('NH', 'New Hampshire', 4, 5, 'NE'),
    S('NJ', 'New Jersey', 14, 18, 'NE'), S('NM', 'New Mexico', 5, 7, 'West'), S('NY', 'New York', 29, 28, 'NE'),
    S('NC', 'North Carolina', 15, -4, 'South'), S('ND', 'North Dakota', 3, -24, 'Midwest'), S('OH', 'Ohio', 18, -1, 'Midwest'),
    S('OK', 'Oklahoma', 7, -36, 'South'), S('OR', 'Oregon', 7, 10, 'West'), S('PA', 'Pennsylvania', 20, 5, 'NE'),
    S('RI', 'Rhode Island', 4, 27, 'NE'), S('SC', 'South Carolina', 9, -13, 'South'), S('SD', 'South Dakota', 3, -22, 'Midwest'),
    S('TN', 'Tennessee', 11, -23, 'South'), S('TX', 'Texas', 38, -18, 'South'), S('UT', 'Utah', 6, -50, 'West'),
    S('VT', 'Vermont', 3, 35, 'NE'), S('VA', 'Virginia', 13, 2, 'South'), S('WA', 'Washington', 12, 13, 'West'),
    S('WV', 'West Virginia', 5, -29, 'South'), S('WI', 'Wisconsin', 10, 3, 'Midwest'), S('WY', 'Wyoming', 3, -43, 'West')
  ],

  calendar: [
    C('2012-01-03', 'IA', 'D', 60, 'caucus'), C('2012-01-10', 'NH', 'D', 29, 'primary'), C('2012-01-21', 'SC', 'D', 60, 'primary'),
    C('2012-01-31', 'FL', 'D', 248, 'primary'), C('2012-02-04', 'NV', 'D', 33, 'caucus'), C('2012-02-07', 'CO', 'D', 74, 'caucus'),
    C('2012-02-07', 'MN', 'D', 96, 'caucus'), C('2012-02-28', 'AZ', 'D', 75, 'primary'), C('2012-02-28', 'MI', 'D', 171, 'primary'),
    C('2012-02-29', 'WY', 'D', 16, 'caucus'), C('2012-03-03', 'ME', 'D', 32, 'caucus'), C('2012-03-03', 'WA', 'D', 104, 'caucus'),
    C('2012-03-06', 'AK', 'D', 17, 'caucus'), C('2012-03-06', 'GA', 'D', 116, 'primary'), C('2012-03-06', 'ID', 'D', 24, 'caucus'),
    C('2012-03-06', 'MA', 'D', 124, 'primary'), C('2012-03-06', 'ND', 'D', 17, 'caucus'), C('2012-03-06', 'OH', 'D', 189, 'primary'),
    C('2012-03-06', 'OK', 'D', 51, 'primary'), C('2012-03-06', 'TN', 'D', 91, 'primary'), C('2012-03-06', 'VT', 'D', 20, 'primary'),
    C('2012-03-06', 'VA', 'D', 111, 'primary'), C('2012-03-10', 'KS', 'D', 43, 'caucus'), C('2012-03-13', 'AL', 'D', 70, 'primary'),
    C('2012-03-13', 'HI', 'D', 27, 'caucus'), C('2012-03-13', 'MS', 'D', 44, 'primary'), C('2012-03-18', 'PR', 'D', 74, 'primary'),
    C('2012-03-20', 'IL', 'D', 205, 'primary'), C('2012-03-24', 'MO', 'D', 96, 'caucus'), C('2012-04-03', 'MD', 'D', 94, 'primary'),
    C('2012-04-03', 'DC', 'D', 20, 'primary'), C('2012-04-03', 'WI', 'D', 99, 'primary'), C('2012-04-24', 'CT', 'D', 64, 'primary'),
    C('2012-04-24', 'DE', 'D', 20, 'primary'), C('2012-04-24', 'NY', 'D', 311, 'primary'), C('2012-04-24', 'PA', 'D', 211, 'primary'),
    C('2012-04-24', 'RI', 'D', 28, 'primary'), C('2012-04-28', 'LA', 'D', 75, 'caucus'), C('2012-05-08', 'NC', 'D', 154, 'primary'),
    C('2012-05-08', 'IN', 'D', 96, 'primary'), C('2012-05-08', 'WV', 'D', 37, 'primary'), C('2012-05-15', 'OR', 'D', 70, 'primary'),
    C('2012-05-22', 'AR', 'D', 47, 'primary'), C('2012-05-22', 'KY', 'D', 68, 'primary'), C('2012-05-29', 'TX', 'D', 258, 'primary'),
    C('2012-06-05', 'CA', 'D', 499, 'primary'), C('2012-06-05', 'NJ', 'D', 143, 'primary'), C('2012-06-05', 'NM', 'D', 35, 'primary'),
    C('2012-06-05', 'SD', 'D', 20, 'primary'), C('2012-06-10', 'NE', 'D', 32, 'caucus'), C('2012-06-16', 'MT', 'D', 21, 'caucus'),
    C('2012-06-26', 'UT', 'D', 31, 'primary'),
    C('2012-01-03', 'IA', 'R', 28, 'caucus'), C('2012-01-10', 'NH', 'R', 12, 'primary'), C('2012-01-21', 'SC', 'R', 25, 'primary', 'wta'),
    C('2012-01-31', 'FL', 'R', 50, 'primary', 'wta'), C('2012-02-04', 'NV', 'R', 28, 'caucus'), C('2012-02-07', 'CO', 'R', 36, 'caucus'),
    C('2012-02-07', 'MN', 'R', 40, 'caucus'), C('2012-02-28', 'AZ', 'R', 29, 'primary', 'wta'), C('2012-02-28', 'MI', 'R', 30, 'primary', 'wta'),
    C('2012-02-29', 'WY', 'R', 29, 'caucus'), C('2012-03-03', 'ME', 'R', 24, 'caucus'), C('2012-03-03', 'WA', 'R', 43, 'caucus'),
    C('2012-03-06', 'AK', 'R', 27, 'caucus'), C('2012-03-06', 'GA', 'R', 76, 'primary'), C('2012-03-06', 'ID', 'R', 32, 'caucus', 'wta'),
    C('2012-03-06', 'MA', 'R', 41, 'primary'), C('2012-03-06', 'ND', 'R', 28, 'caucus'), C('2012-03-06', 'OH', 'R', 66, 'primary'),
    C('2012-03-06', 'OK', 'R', 43, 'primary'), C('2012-03-06', 'TN', 'R', 58, 'primary'), C('2012-03-06', 'VT', 'R', 17, 'primary'),
    C('2012-03-06', 'VA', 'R', 49, 'primary', 'wta'), C('2012-03-10', 'KS', 'R', 40, 'caucus'), C('2012-03-13', 'AL', 'R', 50, 'primary'),
    C('2012-03-13', 'HI', 'R', 20, 'caucus'), C('2012-03-13', 'MS', 'R', 40, 'primary'), C('2012-03-18', 'PR', 'R', 23, 'primary', 'wta'),
    C('2012-03-20', 'IL', 'R', 69, 'primary'), C('2012-03-24', 'MO', 'R', 52, 'caucus'), C('2012-04-03', 'MD', 'R', 37, 'primary', 'wta'),
    C('2012-04-03', 'DC', 'R', 19, 'primary', 'wta'), C('2012-04-03', 'WI', 'R', 42, 'primary', 'wta'), C('2012-04-24', 'CT', 'R', 28, 'primary', 'wta'),
    C('2012-04-24', 'DE', 'R', 17, 'primary', 'wta'), C('2012-04-24', 'NY', 'R', 95, 'primary', 'wta'), C('2012-04-24', 'PA', 'R', 72, 'primary'),
    C('2012-04-24', 'RI', 'R', 19, 'primary'), C('2012-04-28', 'LA', 'R', 46, 'caucus'), C('2012-05-08', 'NC', 'R', 55, 'primary'),
    C('2012-05-08', 'IN', 'R', 46, 'primary', 'wta'), C('2012-05-08', 'WV', 'R', 31, 'primary'), C('2012-05-15', 'OR', 'R', 28, 'primary'),
    C('2012-05-22', 'AR', 'R', 36, 'primary'), C('2012-05-22', 'KY', 'R', 45, 'primary'), C('2012-05-29', 'TX', 'R', 155, 'primary'),
    C('2012-06-05', 'CA', 'R', 172, 'primary', 'wta'), C('2012-06-05', 'NJ', 'R', 50, 'primary', 'wta'), C('2012-06-05', 'NM', 'R', 23, 'primary'),
    C('2012-06-05', 'SD', 'R', 28, 'primary'), C('2012-06-10', 'NE', 'R', 35, 'caucus'), C('2012-06-16', 'MT', 'R', 26, 'caucus'),
    C('2012-06-26', 'UT', 'R', 40, 'primary', 'wta')
  ],

  debates: [
    { date: '2011-09-07', phase: 'primary', party: 'R', title: 'Reagan Library debate, Simi Valley', topics: ['economy', 'health', 'deficit', 'world'],
      note: 'Rick Perry\'s first debate. He called Social Security a "Ponzi scheme."' },
    { date: '2011-09-22', phase: 'primary', party: 'R', title: 'Fox News–Google debate, Orlando', topics: ['economy', 'health', 'taxes', 'world'] },
    { date: '2011-11-09', phase: 'primary', party: 'R', title: 'CNBC debate, Rochester, Michigan', topics: ['economy', 'taxes', 'deficit', 'health'],
      traps: [{ who: 'perry', issue: 'deficit', label: 'Promise to kill three federal agencies, then forget the third', points: -10,
        feedback: '"Commerce, Education and the, uh, what\'s the third one there?" After nearly a minute, Perry said "Oops." It really happened.' }] },
    { date: '2011-12-10', phase: 'primary', party: 'R', title: 'ABC debate, Des Moines', topics: ['economy', 'health', 'taxes', 'values'],
      traps: [{ who: 'romney12', issue: 'health', label: 'Offer Perry a $10,000 bet on stage', points: -4,
        feedback: 'Romney offered Perry a $10,000 bet over what his book said about health care. Rivals said it showed he was out of touch. It really happened.' }] },
    { date: '2012-01-19', phase: 'primary', party: 'R', title: 'CNN debate, Charleston', topics: ['economy', 'taxes', 'values', 'health'],
      note: 'Two days before South Carolina. Gingrich tore into the moderator, got a standing ovation, and won the primary.' },
    { date: '2012-02-22', phase: 'primary', party: 'R', title: 'CNN debate, Mesa', topics: ['economy', 'deficit', 'world', 'values'],
      note: 'The last of 20 Republican debates, before Arizona and Michigan.' },
    { date: '2012-10-03', phase: 'general', title: 'Obama–Romney debate, Denver', topics: ['economy', 'deficit', 'health', 'taxes'],
      note: 'At the University of Denver.',
      traps: [{ who: 'obama12', issue: 'economy', label: 'Look down at your notes and let Romney set the terms', points: -8,
        feedback: 'Obama seemed flat and distracted, and polls had Romney winning the debate by a wide margin. The race tightened for weeks. It really happened.' }] },
    { date: '2012-10-11', phase: 'vp', title: 'Biden–Ryan debate, Danville', topics: ['economy', 'world', 'health'] },
    { date: '2012-10-16', phase: 'general', title: 'Town hall debate, Hempstead', topics: ['economy', 'taxes', 'world', 'health'],
      note: 'At Hofstra University. Moderator Candy Crowley fact-checked Romney on Libya.',
      traps: [{ who: 'romney12', issue: 'economy', label: 'Say women were brought to you in "whole binders full of women"', points: -3,
        feedback: 'Romney\'s answer on hiring women for his cabinet became an instant internet joke. It really happened.' }] },
    { date: '2012-10-22', phase: 'general', title: 'Obama–Romney debate, Boca Raton', topics: ['world', 'economy', 'deficit', 'taxes'],
      note: 'At Lynn University, on foreign policy.' },
  ],

  events: [
    { id: 'cain-allegations', date: '2011-10-30', target: 'cain', title: 'Old allegations',
      text: 'Politico reports that two women accused you of sexual harassment in the 1990s, when you led the National Restaurant Association.',
      choices: [
        { label: 'Deny it all and call it a smear', effects: { momentum: -2 } },
        { label: 'Give a full accounting right away', effects: { momentum: -1, org: -1 } },
      ],
      real: [{ who: 'cain', choice: 0, text: 'Cain denied the reports. More accusations followed, and he suspended his campaign on December 3, 2011.' }] },
    { id: 'fire-people', date: '2012-01-09', target: 'romney12', title: '"I like being able to fire people"',
      text: 'In New Hampshire, you are explaining why people should be able to switch health insurers.',
      choices: [
        { label: 'Say "I like being able to fire people who provide services to me"', effects: { momentum: -2 } },
        { label: 'Say people should be able to choose their own plan', effects: {} },
      ],
      real: [{ who: 'romney12', choice: 0, text: 'Romney said it on January 9, 2012. Rivals and Democrats tied it to layoffs at his old firm, Bain Capital.' }] },
    { id: 'tax-returns', date: '2012-01-24', target: 'romney12', title: 'Your tax returns',
      text: 'Gingrich just beat you in South Carolina, partly by hammering you for not releasing your tax returns.',
      choices: [
        { label: 'Release your 2010 return and an estimate for 2011', effects: { momentum: 1 } },
        { label: 'Keep them private', effects: { momentum: -2 } },
      ],
      real: [{ who: 'romney12', choice: 0, text: 'Romney released his 2010 return on January 24, 2012, showing he paid about 14% in taxes. Democrats kept pressing him for more years all year.' }] },
    { id: 'etch-a-sketch', date: '2012-03-21', target: 'romney12', title: 'Etch A Sketch',
      text: 'On CNN, your senior adviser is asked whether you have been pushed too far right to win in November.',
      choices: [
        { label: 'He says the fall campaign is "almost like an Etch A Sketch: you can kind of shake it up"', effects: { momentum: -2 } },
        { label: 'He says your principles won\'t change', effects: {} },
      ],
      real: [{ who: 'romney12', choice: 0, text: 'Eric Fehrnstrom said it on March 21, 2012. Santorum and Gingrich waved Etch A Sketches at rallies.' }] },
    { id: 'marriage12', date: '2012-05-09', target: 'obama12', title: 'Same-sex marriage',
      text: 'Vice President Biden has just said he is comfortable with same-sex marriage. Reporters want to know where you stand.',
      choices: [
        { label: 'Say you now support it', effects: { momentum: 1, org: 2 } },
        { label: 'Say your views are still "evolving"', effects: { momentum: -1 } },
      ],
      real: [{ who: 'obama12', choice: 0, text: 'On May 9, 2012, Obama told ABC News he supported same-sex marriage, the first sitting president to do so.' }] },
    { id: 'doing-fine', date: '2012-06-08', target: 'obama12', title: '"Doing fine"',
      text: 'At a press conference, you want to make the case that state and local layoffs are holding back the recovery.',
      choices: [
        { label: 'Say "the private sector is doing fine"', effects: { momentum: -2 } },
        { label: 'Say the private sector is growing but needs help', effects: {} },
      ],
      real: [{ who: 'obama12', choice: 0, text: 'Obama said it on June 8, 2012, and walked it back hours later. Romney used the line in ads.' }] },
    { id: 'build-that', date: '2012-07-13', target: 'obama12', title: '"You didn\'t build that"',
      text: 'At a rally in Roanoke, Virginia, you are arguing that success depends on roads, schools and teachers too.',
      choices: [
        { label: 'Say "If you\'ve got a business, you didn\'t build that"', effects: { momentum: -2, nationalShift: -1 } },
        { label: 'Say "Nobody succeeds alone"', effects: {} },
      ],
      real: [{ who: 'obama12', choice: 0, text: 'Obama said it on July 13, 2012, meaning the roads and bridges. Republicans built a night of their convention around "We built it."' }] },
    { id: 'olympics', date: '2012-07-26', target: 'romney12', title: 'London',
      text: 'You are in London for the Olympics. A reporter asks whether the city is ready.',
      choices: [
        { label: 'Say some reports are "disconcerting"', effects: { momentum: -1 } },
        { label: 'Praise the host city', effects: {} },
      ],
      real: [{ who: 'romney12', choice: 0, text: 'Romney\'s comment angered the British press and the prime minister, overshadowing his foreign trip.' }] },
    { id: 'eastwood', date: '2012-08-30', target: 'romney12', title: 'Clint Eastwood',
      text: 'Clint Eastwood will speak right before your acceptance speech. Your team hasn\'t seen what he plans to say.',
      choices: [
        { label: 'Let him speak, no script', effects: { momentum: -1 } },
        { label: 'Ask him for a short prepared speech', effects: { momentum: 1 } },
      ],
      real: [{ who: 'romney12', choice: 0, text: 'Eastwood talked to an empty chair standing in for Obama for 12 minutes. It took over the coverage of Romney\'s big night.' }] },
    { id: 'benghazi', date: '2012-09-11', target: 'both', title: 'Benghazi',
      text: 'Attackers storm the American compound in Benghazi, Libya. The U.S. ambassador is among four Americans killed.',
      choices: [
        { label: 'Criticize the other side\'s response right away', effects: { momentum: -1 } },
        { label: 'Wait for the facts and honor the dead', effects: {} },
      ],
      real: [{ who: 'romney12', choice: 0, text: 'Romney attacked the administration\'s response that night, before the deaths were known. Even some Republicans said he moved too fast.' },
        { who: 'obama12', choice: 1, text: 'Obama spoke from the Rose Garden the next day. Republicans spent months questioning the administration\'s account.' }] },
    { id: 'forty-seven', date: '2012-09-17', target: 'romney12', title: 'The 47 percent',
      text: 'Mother Jones publishes a secret video from a May fundraiser. You said 47 percent of Americans "believe that they are victims" and pay no income tax.',
      choices: [
        { label: 'Say it was "not elegantly stated" but stand by the point', effects: { momentum: -3, nationalShift: -1 } },
        { label: 'Apologize: "I was completely wrong"', effects: { momentum: -2 } },
      ],
      real: [{ who: 'romney12', choice: 0, text: 'Romney first called his words "not elegantly stated." Weeks later he said they were "completely wrong." Obama\'s ads ran the video for the rest of the campaign.' }] },
    { id: 'sandy', date: '2012-10-29', target: 'both', title: 'Hurricane Sandy',
      text: 'A superstorm slams into New Jersey and New York a week before the election.',
      choices: [
        { label: 'Stop campaigning and focus on the storm', effects: { momentum: 1 } },
        { label: 'Keep campaigning in swing states', effects: { momentum: -1 } },
      ],
      real: [{ who: 'obama12', choice: 0, text: 'Obama toured the damage in New Jersey with Republican Governor Chris Christie, who praised him. It halted Romney\'s momentum.' },
        { who: 'romney12', choice: 0, text: 'Romney turned an Ohio rally into a storm relief event.' }] },

    // Roseanne Barr's real 2012 run (only when you play her).
    { id: 'roseanne-green', date: '2012-02-02', target: 'roseanne', title: 'Which ticket?',
      text: 'You want to run outside the two parties. The Green Party is looking for a nominee.',
      choices: [
        { label: 'Seek the Green Party nomination', effects: { org: 3 } },
        { label: 'Run as an independent from the start', effects: { momentum: 1, org: -1 } },
      ],
      real: [{ who: 'roseanne', choice: 0, text: 'Barr filed to seek the Green Party nomination and said on February 2, 2012 that she was a longtime Green supporter.' }] },
    { id: 'roseanne-convention', date: '2012-07-14', target: 'roseanne', title: 'The Green convention',
      text: 'At the Green convention in Baltimore, the delegates choose physician Jill Stein over you.',
      choices: [
        { label: 'Keep running, on another party\'s line', effects: { momentum: -1 } },
        { label: 'Endorse Stein and quit', effects: { momentum: -6, nationalShift: -6 } },
      ],
      real: [{ who: 'roseanne', choice: 0, text: 'Stein won 193½ delegate votes to Barr\'s 72. On August 4, Barr won the Peace and Freedom Party\'s nomination instead, with antiwar activist Cindy Sheehan as her running mate.' }] },
  ],
};
