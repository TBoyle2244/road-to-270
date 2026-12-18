// 2024 presidential election.
// Sources: Wikipedia "2024 Republican Party presidential primaries" and "2024 Democratic Party presidential primaries"
// (calendars, delegate counts, candidate dates), "2024 United States presidential election" (state results, debates,
// Biden's withdrawal), "Robert F. Kennedy Jr. 2024 presidential campaign"; FEC (2024 public grant $123.6 million,
// primary spending limit about $61.8 million, $3,300 contribution limit); Edison Research national exit poll,
// November 5, 2024. Electoral votes follow the 2020 census.
// Democrats: delegates split by vote share above 15%. Superdelegates could not vote on the first ballot, so they are
// left out; 1,976 is the first-ballot majority of the 3,949 pledged delegates. Florida and Delaware canceled their
// primaries, and territories and Democrats Abroad are left out. Republicans: early states proportional; from March,
// most states gave all their delegates to a candidate who passed 50%, modeled here as winner-take-all (simplified).
// Delaware and South Dakota canceled their Republican primaries. Maine and Nebraska are modeled winner-take-all;
// their split districts went one each way.
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 2024
// Harris-minus-Trump margin with the home-state and regional pull removed, shifted 2 points toward Harris (see docs).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 2024,
  startDate: '2023-08-21',
  electionDay: '2024-11-05',
  conventions: { D: '2024-08-19', R: '2024-07-15' },
  houseControl: 'R',
  incumbentParty: 'D',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 1976, R: 1215 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are won statewide and in each congressional district, so a strong statewide win brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },

  realNominees: { D: { name: 'Kamala Harris', vp: 'Tim Walz' }, R: { name: 'Donald Trump', vp: 'JD Vance' } },
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'R', CA: 'D', CO: 'D', CT: 'D', DE: 'D', DC: 'D', FL: 'R', GA: 'R', HI: 'D', ID: 'R', IL: 'D', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'R', ME: 'D', MD: 'D', MA: 'D', MI: 'R', MN: 'D', MS: 'R', MO: 'R', MT: 'R', NE: 'R', NV: 'R', NH: 'D', NJ: 'D', NM: 'D', NY: 'D', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'D', PA: 'R', RI: 'D', SC: 'R', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'D', VA: 'D', WA: 'D', WV: 'R', WI: 'R', WY: 'R' },
  historicalResult: 'In real life, Donald Trump beat Vice President Kamala Harris 312 to 226 electoral votes, 49.8% to 48.3%, and won all seven swing states. He became the second president, after Grover Cleveland, to win two terms that were not back to back. Harris became the nominee after President Biden stepped aside on July 21. Robert F. Kennedy Jr. suspended his campaign in August, endorsed Trump, and won about half a percent.',
  blurb: 'Former President Donald Trump wants his old job back while facing four criminal cases, and he leads a Republican field that includes Ron DeSantis, Nikki Haley, Vivek Ramaswamy, Chris Christie and Mike Pence. President Joe Biden, 80, is running for a second term with only token opposition, but many voters worry about his age.',

  // Issue weights: the one issue that mattered most, Edison Research national exit poll of November 5, 2024: the state
  // of democracy 35%, the economy 31%, abortion 14%, immigration 11%, foreign policy 4%.
  // Appeal numbers and regional numbers (salience) are game estimates.
  issueSource: 'national exit poll, November 2024',
  issues: [
    { id: 'democracy', name: 'The state of democracy', weight: 1.5, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'protect', label: 'Protect democracy: respect election results and the rule of law', lean: -40, appeal: { D: 3, R: -1.5, general: 1 }, regions: { NE: 1, West: 0.5 } },
      { id: 'drain', label: 'Drain the swamp: stop the government from targeting its opponents', lean: 40, appeal: { D: -1.5, R: 2.5, general: 0.5 }, regions: { South: 1 } } ] },
    { id: 'economy', name: 'The economy', weight: 1.4, salience: { NE: 1, South: 1, Midwest: 1.2, West: 1 }, options: [
      { id: 'opportunity', label: 'An opportunity economy: lower housing and grocery costs, tax credits for families', lean: -25, appeal: { D: 2.5, R: -1.5, general: 1 }, regions: { NE: 0.5 } },
      { id: 'cutcosts', label: 'End inflation: cut taxes, drill for oil, put tariffs on imports', lean: 40, appeal: { D: -1.5, R: 2.5, general: 1.5 }, regions: { Midwest: 1, South: 0.5 } } ] },
    { id: 'abortion', name: 'Abortion', weight: 0.8, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1.1 }, options: [
      { id: 'restoreroe', label: 'Restore Roe v. Wade nationwide', lean: -40, appeal: { D: 3, R: -2, general: 1 }, regions: { NE: 1, West: 1 } },
      { id: 'states', label: 'Leave abortion to the states', lean: 30, appeal: { D: -1.5, R: 2, general: 0.5 }, regions: { South: 1 } } ] },
    { id: 'immigration', name: 'Immigration', weight: 0.7, salience: { NE: 0.9, South: 1.2, Midwest: 1, West: 1.2 }, options: [
      { id: 'borderbill', label: 'Pass the bipartisan border bill and a path to citizenship', lean: -20, appeal: { D: 1.5, R: -1, general: 0.5 }, regions: { West: 0.5 } },
      { id: 'deport', label: 'Seal the border and deport people here illegally', lean: 45, appeal: { D: -2, R: 3, general: 1 }, regions: { South: 1, West: 0.5 } } ] },
    { id: 'foreign', name: 'Foreign policy', weight: 0.3, salience: { NE: 1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'alliances', label: 'Stand with Ukraine, Israel and NATO', lean: -25, appeal: { D: 2, R: -1, general: 0.5 }, regions: { NE: 0.5 } },
      { id: 'americafirst', label: 'America First: end the wars and make allies pay their share', lean: 35, appeal: { D: -1, R: 2, general: 0.5 }, regions: { Midwest: 0.5 } } ] },
  ],

  debateQuestions: {
    democracy: 'Will you accept the results of this election, win or lose?',
    economy: 'Prices are up about 20% in four years. What will you do about the cost of living?',
    abortion: 'Since the Supreme Court overturned Roe v. Wade, what should the law on abortion be?',
    immigration: 'Record numbers crossed the southern border. How would you secure it?',
    foreign: 'How would you end the wars in Ukraine and Gaza?',
  },

  candidates: [
    { id: 'biden24', stances: { democracy: 'protect', economy: 'opportunity', abortion: 'restoreroe', immigration: 'borderbill', foreign: 'alliances' }, name: 'Joe Biden', party: 'D', home: 'DE', title: 'President of the United States', ideology: -20, incumbent: true, noMatching: true, noGeneralGrant: true,
      ratings: { money: 85, charisma: 45, organization: 85, debate: 35 }, historicalExit: null },
    { id: 'harris24', stances: { democracy: 'protect', economy: 'opportunity', abortion: 'restoreroe', immigration: 'borderbill', foreign: 'alliances' }, name: 'Kamala Harris', party: 'D', home: 'CA', title: 'Vice President of the United States', ideology: -30, entryDate: '2024-07-21', noMatching: true, noGeneralGrant: true,
      ratings: { money: 90, charisma: 65, organization: 80, debate: 65 }, historicalExit: null },
    { id: 'phillips', stances: { democracy: 'protect', economy: 'opportunity', abortion: 'restoreroe', immigration: 'borderbill', foreign: 'alliances' }, name: 'Dean Phillips', party: 'D', home: 'MN', title: 'U.S. Representative, Minnesota', ideology: -10, entryDate: '2023-10-27', noMatching: true,
      ratings: { money: 25, charisma: 30, organization: 15, debate: 45 }, historicalExit: '2024-03-06' },
    { id: 'williamson', stances: { democracy: 'protect', economy: 'opportunity', abortion: 'restoreroe', immigration: 'borderbill', foreign: 'americafirst' }, name: 'Marianne Williamson', party: 'D', home: 'DC', title: 'Author', ideology: -55, noMatching: true,
      ratings: { money: 15, charisma: 45, organization: 10, debate: 45 }, historicalExit: '2024-02-07' },
    { id: 'trump24', stances: { democracy: 'drain', economy: 'cutcosts', abortion: 'states', immigration: 'deport', foreign: 'americafirst' }, name: 'Donald Trump', party: 'R', home: 'FL', title: 'Former President', ideology: 40, noMatching: true, noGeneralGrant: true,
      ratings: { money: 90, charisma: 80, organization: 85, debate: 55 }, historicalExit: null },
    { id: 'haley', stances: { democracy: 'protect', economy: 'cutcosts', abortion: 'states', immigration: 'deport', foreign: 'alliances' }, name: 'Nikki Haley', party: 'R', home: 'SC', title: 'Former UN Ambassador and Governor of South Carolina', ideology: 30, noMatching: true,
      ratings: { money: 65, charisma: 60, organization: 55, debate: 70 }, historicalExit: '2024-03-06' },
    { id: 'desantis', stances: { democracy: 'drain', economy: 'cutcosts', abortion: 'states', immigration: 'deport', foreign: 'americafirst' }, name: 'Ron DeSantis', party: 'R', home: 'FL', title: 'Governor of Florida', ideology: 55, noMatching: true,
      ratings: { money: 75, charisma: 40, organization: 70, debate: 55 }, historicalExit: '2024-01-21' },
    { id: 'ramaswamy', stances: { democracy: 'drain', economy: 'cutcosts', abortion: 'states', immigration: 'deport', foreign: 'americafirst' }, name: 'Vivek Ramaswamy', party: 'R', home: 'OH', title: 'Entrepreneur', ideology: 45, noMatching: true,
      ratings: { money: 55, charisma: 55, organization: 35, debate: 65 }, historicalExit: '2024-01-15' },
    { id: 'christie24', stances: { democracy: 'protect', economy: 'cutcosts', abortion: 'states', immigration: 'deport', foreign: 'alliances' }, name: 'Chris Christie', party: 'R', home: 'NJ', title: 'Former Governor of New Jersey', ideology: 20, noMatching: true,
      ratings: { money: 30, charisma: 50, organization: 30, debate: 65 }, historicalExit: '2024-01-10' },
    { id: 'pence24', stances: { democracy: 'protect', economy: 'cutcosts', abortion: 'states', immigration: 'deport', foreign: 'alliances' }, name: 'Mike Pence', party: 'R', home: 'IN', title: 'Former Vice President', ideology: 50, noMatching: true,
      ratings: { money: 25, charisma: 35, organization: 35, debate: 55 }, historicalExit: '2023-10-28' },
    { id: 'tscott', stances: { democracy: 'drain', economy: 'cutcosts', abortion: 'states', immigration: 'deport', foreign: 'alliances' }, name: 'Tim Scott', party: 'R', home: 'SC', title: 'U.S. Senator, South Carolina', ideology: 45, noMatching: true,
      ratings: { money: 50, charisma: 50, organization: 40, debate: 45 }, historicalExit: '2023-11-12' },
    { id: 'burgum', stances: { democracy: 'drain', economy: 'cutcosts', abortion: 'states', immigration: 'deport', foreign: 'americafirst' }, name: 'Doug Burgum', party: 'R', home: 'ND', title: 'Governor of North Dakota', ideology: 30, noMatching: true,
      ratings: { money: 45, charisma: 30, organization: 30, debate: 40 }, historicalExit: '2023-12-04' },
    { id: 'hutchinson', stances: { democracy: 'protect', economy: 'cutcosts', abortion: 'states', immigration: 'deport', foreign: 'alliances' }, name: 'Asa Hutchinson', party: 'R', home: 'AR', title: 'Former Governor of Arkansas', ideology: 30, noMatching: true,
      ratings: { money: 10, charisma: 30, organization: 15, debate: 45 }, historicalExit: '2024-01-16' },
  ],

  // Biden steps aside for Harris on July 21, 2024 (see js/engine/handoff.js).
  handoff: { date: '2024-07-21', from: 'biden24', to: 'harris24', title: 'Stepping aside',
    guide: 'On July 21, 2024, President Biden stepped aside and endorsed Vice President Harris. If Biden is a computer candidate he does the same, and Harris takes over his delegates, money, staff and organization. Play as Biden and you decide.',
    guideHelps: 'The new nominee gets +3 momentum from a fresh start.',
    guideHurts: 'The new nominee has barely three months to campaign.' },

  staff: [
    { id: 'jchavezrodriguez', skill: 4, name: 'Julie Chavez Rodriguez', role: 'manager', with: 'biden24' },
    { id: 'jomalleydillon24', skill: 5, name: 'Jen O\'Malley Dillon', role: 'organizer', with: 'biden24' },
    { id: 'mtyler', skill: 3, name: 'Michael Tyler', role: 'press', with: 'biden24' },
    { id: 'swiles', skill: 5, name: 'Susie Wiles', role: 'manager', with: 'trump24' },
    { id: 'clacivita', skill: 4, name: 'Chris LaCivita', role: 'organizer', with: 'trump24' },
    { id: 'tfabrizio24', skill: 4, name: 'Tony Fabrizio', role: 'pollster', with: 'trump24' },
    { id: 'kleavitt', skill: 3, name: 'Karoline Leavitt', role: 'press', with: 'trump24' },
    { id: 'bankney', skill: 4, name: 'Betsy Ankney', role: 'manager', with: 'haley' },
    { id: 'juthmeier', skill: 3, name: 'James Uthmeier', role: 'manager', with: 'desantis' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former cable news producer (game)', role: 'press' },
    { id: 'g-press2', skill: 2, name: 'A podcast and streaming strategist (game)', role: 'press' },
    { id: 'g-pollster', skill: 3, name: 'A data-analytics whiz (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A digital ad producer (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A grassroots field organizer (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A church-network organizer (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'An online small-dollar fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'obama24', name: 'Barack Obama', title: 'Former President', party: 'D', home: 'IL', weight: 5, ideology: -25, real: 'Backed Biden, then endorsed Harris on July 26, 2024' },
    { id: 'clyburn24', name: 'Jim Clyburn', title: 'U.S. Representative, South Carolina', party: 'D', home: 'SC', weight: 4, ideology: -35, real: 'Co-chaired Biden\'s campaign, then backed Harris' },
    { id: 'aoc24', name: 'Alexandria Ocasio-Cortez', title: 'U.S. Representative, New York', party: 'D', home: 'NY', weight: 3, ideology: -75, real: 'Backed Biden, then Harris' },
    { id: 'sununu', name: 'Chris Sununu', title: 'Governor of New Hampshire', party: 'R', home: 'NH', weight: 4, ideology: 15, real: 'Endorsed Haley on December 12, 2023' },
    { id: 'kreynolds', name: 'Kim Reynolds', title: 'Governor of Iowa', party: 'R', home: 'IA', weight: 4, ideology: 50, real: 'Endorsed DeSantis on November 6, 2023' },
    { id: 'musk', name: 'Elon Musk', title: 'Business leader', party: 'R', home: 'TX', weight: 3, ideology: 30, real: 'Endorsed Trump on July 13, 2024, minutes after the Butler shooting' },
  ],

  thirdParty: [
    { id: 'kennedy-t', name: 'Robert F. Kennedy Jr.', title: 'Independent', home: 'CA', ideology: 10, startDate: '2023-10-09', playable: 'rfk24',
      share: 0.5, byState: { AL: 0.53, AK: 1.68, AZ: 0.0, AR: 1.12, CA: 1.25, CO: 1.12, CT: 0.48, DE: 0.9, DC: 0.85, FL: 0.0, GA: 0.0, HI: 0.0, ID: 1.42, IL: 1.43, IN: 1.0, IA: 0.79, KS: 1.23, KY: 0.81, LA: 0.3, ME: 0.0, MD: 0.95, MA: 0.0, MI: 0.47, MN: 0.74, MS: 0.44, MO: 0.0, MT: 1.96, NE: 0.0, NV: 0.0, NH: 0.0, NJ: 0.55, NM: 1.03, NY: 0.0, NC: 0.0, ND: 0.0, OH: 0.0, OK: 1.02, OR: 1.5, PA: 0.0, RI: 0.98, SC: 0.0, SD: 1.68, TN: 0.7, TX: 0.0, UT: 0.0, VT: 1.6, VA: 0.0, WA: 1.4, WV: 1.17, WI: 0.52, WY: 0.0 }, draws: { D: 0.45, R: 0.55 },
      real: 'Suspended his campaign on August 23, 2024 and endorsed Trump, but stayed on the ballot in many states and won about 0.5%',
      guide: 'Robert F. Kennedy Jr. left the Democratic race on October 9, 2023 to run as an independent. He polled as high as about 20% in late 2023, then suspended his campaign on August 23, 2024 and endorsed Trump. Here he wins what he really won, about half a percent, in the states where he stayed on the ballot.',
      guideHurts: 'He pulls a little more from the Republican.' },
    { id: 'stein24', name: 'Jill Stein', title: 'Green Party nominee', home: 'MA', ideology: -75, startDate: '2024-08-16',
      share: 0.6, draws: { D: 0.8, R: 0.2 },
      real: 'Won 0.6% of the national vote', guide: 'The Green nominee, running for the third time, won 0.6%.', guideHurts: 'She pulls mostly from the Democrat.' },
    { id: 'oliver', name: 'Chase Oliver', title: 'Libertarian Party nominee', home: 'GA', ideology: 25, startDate: '2024-05-26',
      share: 0.4, draws: { D: 0.4, R: 0.6 },
      real: 'Won 0.4% of the national vote', guide: 'The Libertarian nominee won 0.4%.', guideHurts: 'He pulls a bit more from the Republican.' },
  ],

  // Run as an independent: Robert F. Kennedy Jr., who really ran, or Dwayne "The Rock" Johnson, who was publicly
  // urged to run and said he had considered it, but never did.
  independent: {
    ballotDeadline: '2024-08-31',
    candidates: [
      { id: 'rock', name: 'Dwayne "The Rock" Johnson', title: 'Actor and former wrestling champion (What-if)', home: 'FL', ideology: 0, baseShare: 18,
        stances: { democracy: 'protect', economy: 'cutcosts', abortion: 'states', immigration: 'borderbill', foreign: 'alliances' },
        blurb: 'One of Hollywood\'s highest-paid actors and a former WWE champion, and a registered independent. In 2017 he called a run for president a "realistic consideration," a 2021 poll found 46% of Americans would back him, and he said both parties approached him in 2022. That year he said a run was off the table, because being a father came first. Here he runs.',
        strengths: 'Strengths: enormous fame and likability across both parties, and his own money. Weaknesses: no political experience, no organization and no party behind him.',
        realNote: 'He never ran. He said in 2022 that a run was off the table while his daughters were young.',
        ratings: { money: 80, charisma: 92, organization: 15, debate: 40 } },
      { id: 'rfk24', name: 'Robert F. Kennedy Jr.', title: 'Environmental lawyer and vaccine critic (ran in 2024)', home: 'CA', ideology: 10, baseShare: 26,
        stances: { democracy: 'drain', economy: 'opportunity', abortion: 'states', immigration: 'deport', foreign: 'americafirst' },
        blurb: 'The son of Robert F. Kennedy and nephew of President Kennedy, he challenged Biden for the Democratic nomination, then switched to an independent run on October 9, 2023. He polled near 20% at his peak. Here he runs all the way to November.',
        strengths: 'Strengths: the most famous name in Democratic politics, voters tired of both parties, and a loyal following. Weaknesses: a small organization, costly ballot fights in every state, and controversial views on vaccines.',
        realNote: 'He really ran. He suspended his campaign on August 23, 2024, endorsed Trump, and won about half a percent.',
        ratings: { money: 50, charisma: 60, organization: 30, debate: 45 } },
    ],
    vpShortlist: [
      { id: 'shanahan', debate: 40, name: 'Nicole Shanahan', home: 'CA', ideology: 0, real: true },
      { id: 'ind-gov24', debate: 55, name: 'A former governor who left his party (game)', home: 'NH', ideology: 0 },
      { id: 'ind-gen24', debate: 50, name: 'A retired four-star general (game)', home: 'TX', ideology: 10 },
    ],
  },

  guide: {
    delegateRules: 'Democrats: delegates split by vote share, and you need at least 15% to win any. Superdelegates cannot vote on the first ballot, so you need 1,976 pledged delegates. South Carolina voted first, on February 3. Republicans: the early states split delegates by vote share; from March, most states gave every delegate to a candidate who won a majority, modeled here as winner-take-all. You need 1,215.',
    lateEntrants: 'Dean Phillips entered the Democratic race on October 27, 2023. He gets six weeks before low polls can push him out. Kamala Harris enters only if Biden steps aside.',
    matching: 'Matching money started January 1, 2024. No major candidate took it.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about 61.8 million',
    debatesIntro: 'five real Republican debates, from Milwaukee in August 2023 to the Haley–DeSantis debate in Des Moines (Trump skipped them all), no Democratic debates, the Biden–Trump debate in Atlanta in June, before either convention, the Harris–Trump debate in Philadelphia, and the Vance–Walz debate in New York.',
    eventsSpan: '2023–24',
    whoseEvents: 'Play as Trump and you face the debates you skipped, the Fulton County mugshot, the New York verdict and Butler; play as Biden and you face the Atlanta debate and the choice to step aside; play as Harris and you face your first interview and The View.',
    historyExample: 'Trump skipped every Republican debate, won Iowa by 30 points, and Haley dropped out the day after Super Tuesday.',
    realMoment: 'Some debates include a choice that really happened. Play Biden in Atlanta and you may be offered his answer on Medicare.',
    realMomentHurts: 'History says rest up and keep your answers short.',
    historyRepeat: 'Haley or DeSantis can stop Trump, Biden can stay in and win, and Harris can win the swing states.',
    grantOptOut: 'Neither nominee took the public grant in 2024.',
    whoFirst: 'Donald Trump and Kamala Harris are the real nominees. Nikki Haley and Ron DeSantis are real challenges. Robert F. Kennedy Jr. (Independent) really ran; The Rock (Independent) is a what-if.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '2024-01-01', spendingLimit: 61800 },
    general: { publicGrant: 123600, privateFundraising: false, carryOver: false },
    summary: [
      'Individuals could give a candidate up to $3,300 per election.',
      'Candidates taking matching funds could spend about $61.8 million in the primaries. No major candidate took the money.',
      'Each major-party nominee could take a public grant of $123.6 million for the general election. Neither did.',
      'When Biden stepped aside, Harris kept the money his campaign had raised, because she was already on the ticket.',
      'Super PACs raised and spent unlimited money for and against candidates (not modeled).',
    ],
  },

  // Biden kept Harris; Harris's real finalists; Trump's real finalists.
  vpShortlist: {
    D: [
      { id: 'harrisVp24', debate: 65, name: 'Kamala Harris', home: 'CA', ideology: -30, keepWith: 'biden24' },
      { id: 'walz', debate: 50, name: 'Tim Walz', home: 'MN', ideology: -30 },
      { id: 'shapiro', debate: 65, name: 'Josh Shapiro', home: 'PA', ideology: -15 },
      { id: 'mkelly', debate: 55, name: 'Mark Kelly', home: 'AZ', ideology: -10 },
      { id: 'beshear', debate: 60, name: 'Andy Beshear', home: 'KY', ideology: -10 },
      { id: 'pbuttigieg24', debate: 70, name: 'Pete Buttigieg', home: 'MI', ideology: -25 },
    ],
    R: [
      { id: 'vance', debate: 60, name: 'JD Vance', home: 'OH', ideology: 55 },
      { id: 'burgumVp', debate: 45, name: 'Doug Burgum', home: 'ND', ideology: 30 },
      { id: 'rubio24', debate: 65, name: 'Marco Rubio', home: 'FL', ideology: 45 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -22, 'South'), S('AK', 'Alaska', 3, -13, 'West'), S('AZ', 'Arizona', 11, -6, 'West'),
    S('AR', 'Arkansas', 6, -23, 'South'), S('CA', 'California', 54, 14, 'West'), S('CO', 'Colorado', 10, 11, 'West'),
    S('CT', 'Connecticut', 7, 17, 'NE'), S('DE', 'Delaware', 3, 17, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 30, -3, 'South'), S('GA', 'Georgia', 16, 6, 'South'), S('HI', 'Hawaii', 4, 23, 'West'),
    S('ID', 'Idaho', 4, -36, 'West'), S('IL', 'Illinois', 19, 13, 'Midwest'), S('IN', 'Indiana', 11, -17, 'Midwest'),
    S('IA', 'Iowa', 6, -11, 'Midwest'), S('KS', 'Kansas', 6, -14, 'Midwest'), S('KY', 'Kentucky', 8, -23, 'South'),
    S('LA', 'Louisiana', 8, -14, 'South'), S('ME', 'Maine', 4, 9, 'NE'), S('MD', 'Maryland', 10, 31, 'NE'),
    S('MA', 'Massachusetts', 11, 27, 'NE'), S('MI', 'Michigan', 15, 1, 'Midwest'), S('MN', 'Minnesota', 10, 6, 'Midwest'),
    S('MS', 'Mississippi', 6, -15, 'South'), S('MO', 'Missouri', 10, -16, 'Midwest'), S('MT', 'Montana', 4, -20, 'West'),
    S('NE', 'Nebraska', 5, -18, 'Midwest'), S('NV', 'Nevada', 6, -3, 'West'), S('NH', 'New Hampshire', 4, 5, 'NE'),
    S('NJ', 'New Jersey', 14, 8, 'NE'), S('NM', 'New Mexico', 5, 6, 'West'), S('NY', 'New York', 28, 15, 'NE'),
    S('NC', 'North Carolina', 16, 5, 'South'), S('ND', 'North Dakota', 3, -34, 'Midwest'), S('OH', 'Ohio', 17, -9, 'Midwest'),
    S('OK', 'Oklahoma', 7, -26, 'South'), S('OR', 'Oregon', 8, 14, 'West'), S('PA', 'Pennsylvania', 19, 0, 'NE'),
    S('RI', 'Rhode Island', 4, 16, 'NE'), S('SC', 'South Carolina', 9, -10, 'South'), S('SD', 'South Dakota', 3, -27, 'Midwest'),
    S('TN', 'Tennessee', 11, -22, 'South'), S('TX', 'Texas', 40, -6, 'South'), S('UT', 'Utah', 6, -22, 'West'),
    S('VT', 'Vermont', 3, 34, 'NE'), S('VA', 'Virginia', 13, 14, 'South'), S('WA', 'Washington', 12, 18, 'West'),
    S('WV', 'West Virginia', 4, -34, 'South'), S('WI', 'Wisconsin', 10, 1, 'Midwest'), S('WY', 'Wyoming', 3, -46, 'West')
  ],

  calendar: [
    C('2024-02-03', 'SC', 'D', 55, 'primary'), C('2024-02-06', 'NV', 'D', 36, 'primary'), C('2024-02-27', 'MI', 'D', 117, 'primary'),
    C('2024-03-05', 'AL', 'D', 52, 'primary'), C('2024-03-05', 'AR', 'D', 31, 'primary'), C('2024-03-05', 'CA', 'D', 424, 'primary'),
    C('2024-03-05', 'CO', 'D', 72, 'primary'), C('2024-03-05', 'IA', 'D', 40, 'caucus'), C('2024-03-05', 'ME', 'D', 24, 'primary'),
    C('2024-03-05', 'MA', 'D', 92, 'primary'), C('2024-03-05', 'MN', 'D', 75, 'primary'), C('2024-03-05', 'NC', 'D', 116, 'primary'),
    C('2024-03-05', 'OK', 'D', 36, 'primary'), C('2024-03-05', 'TN', 'D', 63, 'primary'), C('2024-03-05', 'TX', 'D', 244, 'primary'),
    C('2024-03-05', 'UT', 'D', 30, 'primary'), C('2024-03-05', 'VT', 'D', 16, 'primary'), C('2024-03-05', 'VA', 'D', 99, 'primary'),
    C('2024-03-06', 'HI', 'D', 22, 'caucus'), C('2024-03-12', 'GA', 'D', 108, 'primary'), C('2024-03-12', 'MS', 'D', 35, 'primary'),
    C('2024-03-12', 'WA', 'D', 92, 'primary'), C('2024-03-19', 'AZ', 'D', 72, 'primary'), C('2024-03-19', 'IL', 'D', 147, 'primary'),
    C('2024-03-19', 'KS', 'D', 33, 'primary'), C('2024-03-19', 'OH', 'D', 127, 'primary'), C('2024-03-23', 'LA', 'D', 48, 'primary'),
    C('2024-03-23', 'MO', 'D', 64, 'primary'), C('2024-03-30', 'ND', 'D', 13, 'primary'), C('2024-04-02', 'CT', 'D', 60, 'primary'),
    C('2024-04-02', 'NY', 'D', 268, 'primary'), C('2024-04-02', 'RI', 'D', 26, 'primary'), C('2024-04-02', 'WI', 'D', 82, 'primary'),
    C('2024-04-13', 'AK', 'D', 15, 'caucus'), C('2024-04-13', 'WY', 'D', 13, 'caucus'), C('2024-04-23', 'PA', 'D', 159, 'primary'),
    C('2024-04-27', 'NH', 'D', 25, 'primary'), C('2024-04-28', 'PR', 'D', 55, 'primary'), C('2024-05-07', 'IN', 'D', 79, 'primary'),
    C('2024-05-14', 'MD', 'D', 95, 'primary'), C('2024-05-14', 'NE', 'D', 29, 'primary'), C('2024-05-14', 'WV', 'D', 20, 'primary'),
    C('2024-05-21', 'KY', 'D', 53, 'primary'), C('2024-05-21', 'OR', 'D', 66, 'primary'), C('2024-05-23', 'ID', 'D', 23, 'caucus'),
    C('2024-06-04', 'DC', 'D', 20, 'primary'), C('2024-06-04', 'MT', 'D', 20, 'primary'), C('2024-06-04', 'NJ', 'D', 126, 'primary'),
    C('2024-06-04', 'NM', 'D', 34, 'primary'), C('2024-06-04', 'SD', 'D', 16, 'primary'),
    C('2024-01-15', 'IA', 'R', 40, 'caucus'), C('2024-01-23', 'NH', 'R', 22, 'primary'), C('2024-02-08', 'NV', 'R', 26, 'caucus'),
    C('2024-02-24', 'SC', 'R', 50, 'primary', 'district'), C('2024-02-27', 'MI', 'R', 55, 'primary'), C('2024-03-02', 'ID', 'R', 32, 'caucus', 'wta'),
    C('2024-03-02', 'MO', 'R', 54, 'caucus', 'wta'), C('2024-03-03', 'DC', 'R', 19, 'primary', 'wta'), C('2024-03-04', 'ND', 'R', 29, 'caucus', 'wta'),
    C('2024-03-05', 'AL', 'R', 50, 'primary', 'wta'), C('2024-03-05', 'AK', 'R', 29, 'primary', 'wta'), C('2024-03-05', 'AR', 'R', 40, 'primary', 'wta'),
    C('2024-03-05', 'CA', 'R', 169, 'primary', 'wta'), C('2024-03-05', 'CO', 'R', 37, 'primary', 'wta'), C('2024-03-05', 'ME', 'R', 20, 'primary', 'wta'),
    C('2024-03-05', 'MA', 'R', 40, 'primary', 'wta'), C('2024-03-05', 'MN', 'R', 39, 'primary', 'wta'), C('2024-03-05', 'NC', 'R', 74, 'primary', 'wta'),
    C('2024-03-05', 'OK', 'R', 43, 'primary', 'wta'), C('2024-03-05', 'TN', 'R', 58, 'primary', 'wta'), C('2024-03-05', 'TX', 'R', 161, 'primary', 'wta'),
    C('2024-03-05', 'UT', 'R', 40, 'caucus', 'wta'), C('2024-03-05', 'VT', 'R', 17, 'primary', 'wta'), C('2024-03-05', 'VA', 'R', 48, 'primary', 'wta'),
    C('2024-03-12', 'GA', 'R', 59, 'primary', 'wta'), C('2024-03-12', 'HI', 'R', 19, 'caucus', 'wta'), C('2024-03-12', 'MS', 'R', 40, 'primary', 'wta'),
    C('2024-03-12', 'WA', 'R', 43, 'primary', 'wta'), C('2024-03-19', 'AZ', 'R', 43, 'primary', 'wta'), C('2024-03-19', 'FL', 'R', 125, 'primary', 'wta'),
    C('2024-03-19', 'IL', 'R', 64, 'primary', 'wta'), C('2024-03-19', 'KS', 'R', 39, 'primary', 'wta'), C('2024-03-19', 'OH', 'R', 79, 'primary', 'wta'),
    C('2024-03-23', 'LA', 'R', 47, 'primary', 'wta'), C('2024-04-02', 'CT', 'R', 28, 'primary', 'wta'), C('2024-04-02', 'NY', 'R', 91, 'primary', 'wta'),
    C('2024-04-02', 'RI', 'R', 19, 'primary', 'wta'), C('2024-04-02', 'WI', 'R', 41, 'primary', 'wta'), C('2024-04-20', 'WY', 'R', 29, 'caucus', 'wta'),
    C('2024-04-21', 'PR', 'R', 23, 'primary', 'wta'), C('2024-04-23', 'PA', 'R', 67, 'primary', 'wta'), C('2024-05-07', 'IN', 'R', 58, 'primary', 'wta'),
    C('2024-05-14', 'MD', 'R', 37, 'primary', 'wta'), C('2024-05-14', 'NE', 'R', 36, 'primary', 'wta'), C('2024-05-14', 'WV', 'R', 32, 'primary', 'wta'),
    C('2024-05-21', 'KY', 'R', 46, 'primary', 'wta'), C('2024-05-21', 'OR', 'R', 31, 'primary', 'wta'), C('2024-06-04', 'MT', 'R', 31, 'primary', 'wta'),
    C('2024-06-04', 'NJ', 'R', 12, 'primary', 'wta'), C('2024-06-04', 'NM', 'R', 22, 'primary', 'wta')
  ],

  debates: [
    { date: '2023-08-23', phase: 'primary', party: 'R', title: 'Fox News debate, Milwaukee', topics: ['economy', 'abortion', 'immigration', 'foreign'], absent: ['trump24'],
      note: 'Eight candidates. Trump skipped it.' },
    { date: '2023-09-27', phase: 'primary', party: 'R', title: 'Fox Business–Univision debate, Simi Valley', topics: ['economy', 'immigration', 'abortion', 'foreign'], absent: ['trump24'],
      note: 'At the Reagan Library. Trump spoke to autoworkers in Michigan instead.' },
    { date: '2023-11-08', phase: 'primary', party: 'R', title: 'NBC debate, Miami', topics: ['foreign', 'economy', 'abortion', 'immigration'], absent: ['trump24'] },
    { date: '2023-12-06', phase: 'primary', party: 'R', title: 'NewsNation debate, Tuscaloosa', topics: ['foreign', 'economy', 'immigration', 'democracy'], absent: ['trump24'] },
    { date: '2024-01-10', phase: 'primary', party: 'R', title: 'CNN debate, Des Moines', topics: ['economy', 'immigration', 'abortion', 'foreign'], absent: ['trump24'], participants: ['haley', 'desantis'],
      note: 'Haley and DeSantis alone, five days before Iowa.' },
    { date: '2024-06-27', phase: 'general', presumptive: true, title: 'Biden–Trump debate, Atlanta', topics: ['economy', 'immigration', 'abortion', 'democracy'],
      note: 'On CNN, before either convention, with muted microphones and no audience.',
      traps: [{ who: 'biden24', issue: 'economy', label: 'Lose your train of thought, then say "We finally beat Medicare"', points: -15,
        feedback: 'Biden stumbled through that answer and others. Democrats began calling for him to step aside the next morning. It really happened.' }] },
    { date: '2024-09-10', phase: 'general', title: 'Harris–Trump debate, Philadelphia', topics: ['economy', 'abortion', 'immigration', 'democracy'],
      note: 'On ABC. Their only debate; Trump turned down a second.' },
    { date: '2024-10-01', phase: 'vp', title: 'Vance–Walz debate, New York', topics: ['economy', 'immigration', 'abortion'] },
  ],

  events: [
    { id: 'trump-skip', date: '2023-08-23', target: 'trump24', title: 'The first debate',
      text: 'You lead the field by more than 40 points. Eight rivals will be on stage in Milwaukee tonight.',
      choices: [
        { label: 'Skip it and post an interview with Tucker Carlson instead', effects: { momentum: 1 } },
        { label: 'Show up and take them all on', effects: { org: 2 } },
      ],
      real: [{ who: 'trump24', choice: 0, text: 'Trump skipped the debate. His interview with Tucker Carlson was posted on X the same evening. He skipped every Republican debate.' }] },
    { id: 'mugshot', date: '2023-08-24', target: 'trump24', title: 'Fulton County',
      text: 'You must surrender at the Fulton County jail in Atlanta on charges of trying to overturn Georgia\'s 2020 result.',
      choices: [
        { label: 'Glare into the camera for the mugshot and raise money from it', effects: { money: 4000, momentum: 1 } },
        { label: 'Say as little as possible', effects: {} },
      ],
      real: [{ who: 'trump24', choice: 0, text: 'Trump\'s mugshot was taken on August 24, 2023. His campaign sold it on shirts and mugs and said it raised millions.' }] },
    { id: 'haley-civilwar', date: '2023-12-27', target: 'haley', title: 'A town hall in Berlin',
      text: 'A voter in New Hampshire asks you what caused the Civil War.',
      choices: [
        { label: 'Talk about the role of government and freedom', effects: { momentum: -2 } },
        { label: 'Say it was slavery', effects: {} },
      ],
      real: [{ who: 'haley', choice: 0, text: 'Haley did not mention slavery. Facing criticism, she said the next day, "Of course the Civil War was about slavery."' }] },
    { id: 'desantis-99', date: '2023-12-02', target: 'desantis', title: 'All 99 counties',
      text: 'You are staking your campaign on Iowa.',
      choices: [
        { label: 'Visit all 99 counties', effects: { org: 4, money: -500 } },
        { label: 'Spread your time across the early states', effects: { momentum: 1 } },
      ],
      real: [{ who: 'desantis', choice: 0, text: 'DeSantis finished his tour of all 99 Iowa counties on December 2, 2023. He came in second, 30 points behind Trump.' }] },
    { id: 'verdict', date: '2024-05-30', target: 'trump24', title: 'The verdict',
      text: 'A Manhattan jury has found you guilty on 34 felony counts of falsifying business records.',
      choices: [
        { label: 'Call it a rigged trial and ask supporters for help', effects: { money: 5000, momentum: -1 } },
        { label: 'Say you will appeal and move on to the issues', effects: { momentum: -1 } },
      ],
      real: [{ who: 'trump24', choice: 0, text: 'Trump called the trial "rigged." His campaign said it raised more than $50 million in the next day.' }] },
    { id: 'biden-stay', date: '2024-07-05', target: 'biden24', title: 'After Atlanta',
      text: 'After your debate, Democrats in Congress and major donors are asking you to step aside.',
      choices: [
        { label: 'Do a prime-time interview and insist you are staying in', effects: { momentum: -2 } },
        { label: 'Take questions at a long press conference', effects: { momentum: -1 } },
      ],
      real: [{ who: 'biden24', choice: 0, text: 'Biden told ABC\'s George Stephanopoulos on July 5 that only "the Lord Almighty" could get him out. Calls to step aside kept growing.' }] },
    { id: 'butler', date: '2024-07-13', target: 'trump24', title: 'Butler',
      text: 'At a rally in Butler, Pennsylvania, a gunman fires at you. A bullet grazes your ear. Agents are rushing you off the stage.',
      choices: [
        { label: 'Raise your fist to the crowd: "Fight, fight, fight!"', effects: { momentum: 3 } },
        { label: 'Let the Secret Service get you out', effects: { momentum: 1 } },
      ],
      real: [{ who: 'trump24', choice: 0, text: 'Trump raised his fist as agents moved him off the stage on July 13, 2024. A rally-goer, Corey Comperatore, was killed.' }] },
    { id: 'step-aside', date: '2024-07-21', target: 'biden24', title: 'Stepping aside',
      text: 'Top Democrats tell you privately that you cannot win. Your vice president is ready to take over.',
      choices: [
        { label: 'Step aside and endorse Kamala Harris', effects: { handoff: true } },
        { label: 'Stay in the race', effects: { momentum: -2 } },
      ],
      real: [{ who: 'biden24', choice: 0, text: 'Biden announced in a letter posted on X on July 21, 2024 that he would end his campaign, and endorsed Harris minutes later.' }] },
    { id: 'harris-cnn', date: '2024-08-29', target: 'harris24', title: 'Your first interview',
      text: 'You have not sat for a major interview since becoming the nominee. Reporters are asking why.',
      choices: [
        { label: 'Sit down with CNN, with your running mate beside you', effects: { momentum: 1 } },
        { label: 'Keep holding big rallies instead', effects: { momentum: -1, org: 2 } },
      ],
      real: [{ who: 'harris24', choice: 0, text: 'Harris and Tim Walz gave their first joint interview to CNN\'s Dana Bash on August 29, 2024.' }] },
    { id: 'the-view', date: '2024-10-08', target: 'harris24', title: 'The View',
      text: 'A host asks what you would have done differently from President Biden over the last four years.',
      choices: [
        { label: 'Say nothing comes to mind', effects: { momentum: -2 } },
        { label: 'Name something you would change', effects: { momentum: 1 } },
      ],
      real: [{ who: 'harris24', choice: 0, text: 'Harris said "there is not a thing that comes to mind." The Trump campaign used the clip in ads.' }] },

    // Robert F. Kennedy Jr.'s real independent run (only when you play him).
    { id: 'rfk-independent', date: '2023-10-09', target: 'rfk24', title: 'Declaring independence',
      text: 'The Democratic Party is lining up behind President Biden. You can keep fighting inside the party or go your own way.',
      choices: [
        { label: 'Announce an independent run in Philadelphia', effects: { momentum: 3 } },
        { label: 'Wait and build ballot teams first', effects: { org: 4 } },
      ],
      real: [{ who: 'rfk24', choice: 0, text: 'Kennedy announced his independent run in Philadelphia on October 9, 2023.' }] },
    { id: 'rfk-shanahan', date: '2024-03-26', target: 'rfk24', title: 'A running mate',
      text: 'You need a running mate to get on several states\' ballots, and ballot drives cost millions.',
      choices: [
        { label: 'Pick a wealthy tech lawyer who can fund your ballot drive', effects: { money: 4000 } },
        { label: 'Pick a well-known politician', effects: { momentum: 1 } },
      ],
      real: [{ who: 'rfk24', choice: 0, text: 'Kennedy named Nicole Shanahan on March 26, 2024. She gave millions to his campaign and to a super PAC backing him.' }] },
    { id: 'rfk-bear', date: '2024-08-04', target: 'rfk24', title: 'The bear story',
      text: 'A magazine is about to report that ten years ago you left a dead bear cub in Central Park.',
      choices: [
        { label: 'Get ahead of it with a video telling the story yourself', effects: { momentum: -2 } },
        { label: 'Decline to comment', effects: { momentum: -1 } },
      ],
      real: [{ who: 'rfk24', choice: 0, text: 'Kennedy posted a video telling the story himself on August 4, 2024. It drew wide ridicule. He suspended his campaign 19 days later.' }] },

    // The Rock's what-if run (only when you play him).
    { id: 'rock-announce', date: '2023-09-05', target: 'rock', title: 'The announcement', game: true,
      text: 'Your fans have been asking for years. You are ready to tell them.',
      choices: [
        { label: 'Announce in front of a sold-out stadium', effects: { momentum: 3, money: -1000 } },
        { label: 'Announce in a video to your hundreds of millions of followers', effects: { momentum: 2 } },
      ] },
    { id: 'rock-parties', date: '2023-11-15', target: 'rock', title: 'The parties call', game: true,
      text: 'Leaders of both parties ask you to run with them instead, with their money and their organizations.',
      choices: [
        { label: 'Stay independent: "I want to unite the country"', effects: { momentum: 1 } },
        { label: 'Hear them out and hire some of their organizers', effects: { org: 5 } },
      ] },
    { id: 'rock-family', date: '2024-04-10', target: 'rock', title: 'Your daughters', game: true,
      text: 'Reporters are camped outside your family\'s home.',
      choices: [
        { label: 'Ask the press to leave your daughters out of it', effects: { momentum: 1 } },
        { label: 'Bring your family on the trail', effects: { momentum: 2, org: -2 } },
      ] },
  ],
};
