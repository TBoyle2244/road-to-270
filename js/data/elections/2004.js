// 2004 presidential election.
// Sources: Wikipedia "2004 Democratic Party presidential primaries" (calendar, pledged delegates, 4,322 total,
// 2,162 to win, candidate dates), "2004 United States presidential election" (state results, debates, the Minnesota
// faithless elector); FEC (the $74.62 million general grant; Bush, Dean and Kerry declined matching funds);
// Congressional Research Service (the $37.31 million primary limit); national exit poll, November 2, 2004 (the one
// issue that mattered most). Electoral votes follow the 2000 census.
// Democrats: delegates split by vote share above 15%; superdelegates are the rest of the 4,322. Territories other than
// Puerto Rico and Democrats Abroad are left out. Republicans: President Bush was unopposed, so the Republican calendar
// is simplified: the Democratic dates with delegate counts scaled to the real 2,509 (game).
// Candidate ratings, ideology, issue appeal and state leans are game estimates, not historical figures.
// lean: + favors Democrats, - favors Republicans, before candidate home-state effects. Leans are the real 2004
// Kerry-minus-Bush margin with the home-state and regional pull removed, shifted 2 points toward Bush (re-tuned in v1.36.0 so that with the computer playing everyone, the real winner's party is favored).

const S = (code, name, ev, lean, region) => ({ code, name, ev, lean, region });
const C = (date, state, party, delegates, type, rule = 'proportional') => ({ date, state, party, delegates, type, rule });

export default {
  year: 2004,
  startDate: '2003-09-08',
  electionDay: '2004-11-02',
  conventions: { D: '2004-07-26', R: '2004-08-30' },
  houseControl: 'R',
  incumbentParty: 'R',
  parties: { D: 'Democratic', R: 'Republican' },
  delegatesToWin: { D: 2162, R: 1255 },
  thresholds: { D: 15, R: 0 },
  ruleNotes: {
    proportional: 'Delegates split by vote share.',
    district: 'Delegates are elected directly in each congressional district, so a strong statewide win brings most of them.',
    wta: 'Winner-take-all: the statewide winner takes every delegate.',
    uncommitted: 'Delegates go to the convention uncommitted and choose a side there.',
  },
  superdelegates: { D: { count: 817, date: '2004-06-09' } },

  realNominees: { D: { name: 'John Kerry', vp: 'John Edwards' }, R: { name: 'George W. Bush', vp: 'Dick Cheney' } },
  realWinners: { AL: 'R', AK: 'R', AZ: 'R', AR: 'R', CA: 'D', CO: 'R', CT: 'D', DE: 'D', DC: 'D', FL: 'R', GA: 'R', HI: 'D', ID: 'R', IL: 'D', IN: 'R', IA: 'R', KS: 'R', KY: 'R', LA: 'R', ME: 'D', MD: 'D', MA: 'D', MI: 'D', MN: 'D', MS: 'R', MO: 'R', MT: 'R', NE: 'R', NV: 'R', NH: 'D', NJ: 'D', NM: 'R', NY: 'D', NC: 'R', ND: 'R', OH: 'R', OK: 'R', OR: 'D', PA: 'D', RI: 'D', SC: 'R', SD: 'R', TN: 'R', TX: 'R', UT: 'R', VT: 'D', VA: 'R', WA: 'D', WV: 'R', WI: 'D', WY: 'R' },
  historicalResult: 'In real life, President George W. Bush beat John Kerry 286 to 251 electoral votes, 50.7% to 48.3%. Ohio decided it. One Minnesota elector voted for John Edwards. Ralph Nader won 0.4% as an independent.',
  blurb: 'Two years after 9/11 and six months into the Iraq war, President Bush has no primary challenger. Nine Democrats want to face him. Vermont Governor Howard Dean leads on the internet and against the war; John Kerry, a decorated Vietnam veteran, is the early favorite; John Edwards, Dick Gephardt, Joe Lieberman and General Wesley Clark, about to be drafted into the race, round out the field.',

  // Issue weights: the one issue that mattered most, national exit poll of November 2, 2004: moral values 22%,
  // economy and jobs 20%, terrorism 19%, Iraq 15%, health care 8%, taxes 5%, education 4%.
  // Appeal numbers and regional numbers (salience) are game estimates.
  issueSource: 'national exit poll, November 2004',
  issues: [
    { id: 'values', name: 'Moral values', weight: 1.2, salience: { NE: 0.7, South: 1.4, Midwest: 1.1, West: 0.9 }, options: [
      { id: 'traditional', label: 'Faith, family, and a ban on same-sex marriage', lean: 55, appeal: { D: -1.5, R: 3, general: 1 }, regions: { South: 1.5, Midwest: 0.5 } },
      { id: 'tolerance', label: 'Keep government out of private lives', lean: -40, appeal: { D: 2, R: -1.5, general: 0 }, regions: { NE: 1, West: 1 } } ] },
    { id: 'economy', name: 'Jobs and the economy', weight: 1.1, salience: { NE: 1, South: 0.9, Midwest: 1.3, West: 1 }, options: [
      { id: 'growth04', label: 'The tax cuts are bringing jobs back', lean: 40, appeal: { D: -1.5, R: 2.5, general: 0.5 }, regions: { South: 1, West: 0.5 } },
      { id: 'jobs', label: 'Stop shipping jobs overseas; build up the middle class', lean: -30, appeal: { D: 2.5, R: -1, general: 1.5 }, regions: { Midwest: 1.5, NE: 0.5 } } ] },
    { id: 'terror', name: 'Terrorism', weight: 1.1, salience: { NE: 1.1, South: 1.1, Midwest: 1, West: 0.9 }, options: [
      { id: 'offense', label: 'Stay on the offense: fight them there so we don\'t fight them here', lean: 45, appeal: { D: -1, R: 3, general: 1.5 }, regions: { South: 1 } },
      { id: 'smarter', label: 'A tougher, smarter war on terror, with our allies', lean: -20, appeal: { D: 2, R: -0.5, general: 0.5 }, regions: { NE: 0.5 } } ] },
    { id: 'iraq', name: 'Iraq', weight: 1.0, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'staycourse', label: 'Stay the course in Iraq', lean: 45, appeal: { D: -2, R: 3, general: 0.5 }, regions: { South: 1 } },
      { id: 'wrongwar', label: 'The wrong war at the wrong time: bring in allies and bring troops home', lean: -40, appeal: { D: 3, R: -1.5, general: 0.5 }, regions: { NE: 1, West: 1 } } ] },
    { id: 'health', name: 'Health care', weight: 0.6, salience: { NE: 1.1, South: 1, Midwest: 1, West: 1 }, options: [
      { id: 'coverage', label: 'Health coverage for every child and cheaper prescription drugs', lean: -35, appeal: { D: 2.5, R: -1, general: 1.5 }, regions: { NE: 1, Midwest: 0.5 } },
      { id: 'hsas', label: 'Health savings accounts and limits on lawsuits', lean: 35, appeal: { D: -1, R: 2, general: 0 }, regions: { South: 0.5 } } ] },
    { id: 'taxes', name: 'Taxes', weight: 0.4, salience: { NE: 1, South: 1.1, Midwest: 1, West: 1 }, options: [
      { id: 'permanent', label: 'Make the Bush tax cuts permanent', lean: 45, appeal: { D: -1.5, R: 3, general: 0.5 }, regions: { South: 1, West: 0.5 } },
      { id: 'rollback', label: 'Roll back the tax cuts for people earning over $200,000', lean: -30, appeal: { D: 2, R: -1, general: 1 }, regions: { NE: 0.5, Midwest: 0.5 } } ] },
  ],

  debateQuestions: {
    values: 'Should the Constitution ban same-sex marriage?',
    economy: 'The country has lost manufacturing jobs for three years. What would you do?',
    terror: 'Is America safer than it was on September 11, 2001?',
    iraq: 'There were no weapons of mass destruction in Iraq. Was the war a mistake?',
    health: 'Forty-five million Americans have no health insurance. What is your plan?',
    taxes: 'Should the tax cuts of 2001 and 2003 be made permanent?',
  },

  candidates: [
    { id: 'kerry', stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'wrongwar', health: 'coverage', taxes: 'rollback' }, name: 'John Kerry', party: 'D', home: 'MA', title: 'U.S. Senator, Massachusetts', ideology: -35, noMatching: true,
      ratings: { money: 85, charisma: 50, organization: 85, debate: 70 }, historicalExit: null },
    { id: 'dean', stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'wrongwar', health: 'coverage', taxes: 'rollback' }, name: 'Howard Dean', party: 'D', home: 'VT', title: 'Former Governor of Vermont', ideology: -40, noMatching: true,
      ratings: { money: 80, charisma: 60, organization: 60, debate: 55 }, historicalExit: '2004-02-18' },
    { id: 'edwards', stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'wrongwar', health: 'coverage', taxes: 'rollback' }, name: 'John Edwards', party: 'D', home: 'NC', title: 'U.S. Senator, North Carolina', ideology: -25,
      ratings: { money: 55, charisma: 70, organization: 45, debate: 70 }, historicalExit: '2004-03-03' },
    { id: 'clark', stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'wrongwar', health: 'coverage', taxes: 'rollback' }, name: 'Wesley Clark', party: 'D', home: 'AR', title: 'Retired general, former NATO commander', ideology: -15, entryDate: '2003-09-17',
      ratings: { money: 55, charisma: 50, organization: 40, debate: 45 }, historicalExit: '2004-02-11' },
    { id: 'gephardt04', stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'staycourse', health: 'coverage', taxes: 'rollback' }, name: 'Dick Gephardt', party: 'D', home: 'MO', title: 'U.S. Representative, Missouri', ideology: -30,
      ratings: { money: 55, charisma: 45, organization: 70, debate: 55 }, historicalExit: '2004-01-20' },
    { id: 'lieberman04', stances: { values: 'traditional', economy: 'jobs', terror: 'offense', iraq: 'staycourse', health: 'coverage', taxes: 'rollback' }, name: 'Joe Lieberman', party: 'D', home: 'CT', title: 'U.S. Senator, Connecticut', ideology: -5,
      ratings: { money: 50, charisma: 40, organization: 45, debate: 55 }, historicalExit: '2004-02-03' },
    { id: 'kucinich', stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'wrongwar', health: 'coverage', taxes: 'rollback' }, name: 'Dennis Kucinich', party: 'D', home: 'OH', title: 'U.S. Representative, Ohio', ideology: -80,
      ratings: { money: 20, charisma: 45, organization: 25, debate: 60 }, historicalExit: '2004-07-22' },
    { id: 'sharpton', stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'wrongwar', health: 'coverage', taxes: 'rollback' }, name: 'Al Sharpton', party: 'D', home: 'NY', title: 'Civil rights activist', ideology: -70,
      ratings: { money: 10, charisma: 70, organization: 20, debate: 70 }, historicalExit: '2004-03-15' },
    { id: 'moseleybraun', stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'wrongwar', health: 'coverage', taxes: 'rollback' }, name: 'Carol Moseley Braun', party: 'D', home: 'IL', title: 'Former Senator from Illinois', ideology: -50,
      ratings: { money: 10, charisma: 45, organization: 15, debate: 50 }, historicalExit: '2004-01-15' },
    { id: 'graham04', stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'wrongwar', health: 'coverage', taxes: 'rollback' }, name: 'Bob Graham', party: 'D', home: 'FL', title: 'U.S. Senator, Florida', ideology: -15,
      ratings: { money: 30, charisma: 35, organization: 35, debate: 45 }, historicalExit: '2003-10-06' },
    { id: 'bush04', stances: { values: 'traditional', economy: 'growth04', terror: 'offense', iraq: 'staycourse', health: 'hsas', taxes: 'permanent' }, name: 'George W. Bush', party: 'R', home: 'TX', title: 'President of the United States', ideology: 40, incumbent: true, noMatching: true,
      ratings: { money: 99, charisma: 60, organization: 95, debate: 50 }, historicalExit: null },
  ],

  staff: [
    { id: 'mbcahill', skill: 4, name: 'Mary Beth Cahill', role: 'manager', with: 'kerry' },
    { id: 'bshrum04', skill: 4, name: 'Bob Shrum', role: 'admaker', with: 'kerry' },
    { id: 'mmellman', skill: 4, name: 'Mark Mellman', role: 'pollster', with: 'kerry' },
    { id: 'scutter', skill: 3, name: 'Stephanie Cutter', role: 'press', with: 'kerry' },
    { id: 'jtrippi', skill: 4, name: 'Joe Trippi', role: 'manager', with: 'dean' },
    { id: 'kmehlman', skill: 5, name: 'Ken Mehlman', role: 'manager', with: 'bush04' },
    { id: 'krove04', skill: 5, name: 'Karl Rove', role: 'organizer', with: 'bush04' },
    { id: 'mdowd04', skill: 4, name: 'Matthew Dowd', role: 'pollster', with: 'bush04' },
    { id: 'mmckinnon04', skill: 4, name: 'Mark McKinnon', role: 'admaker', with: 'bush04' },
    { id: 'g-manager1', skill: 3, name: 'A veteran campaign manager (game)', role: 'manager' },
    { id: 'g-manager2', skill: 2, name: 'A young hotshot manager (game)', role: 'manager' },
    { id: 'g-press', skill: 3, name: 'A former cable news producer (game)', role: 'press' },
    { id: 'g-press2', skill: 2, name: 'A political blogger (game)', role: 'press' },
    { id: 'g-pollster', skill: 2, name: 'A university pollster (game)', role: 'pollster' },
    { id: 'g-admaker', skill: 3, name: 'A Madison Avenue ad man (game)', role: 'admaker' },
    { id: 'g-organizer', skill: 3, name: 'A labor-union field organizer (game)', role: 'organizer' },
    { id: 'g-organizer2', skill: 2, name: 'A Meetup.com volunteer coordinator (game)', role: 'organizer' },
    { id: 'g-fund1', skill: 3, name: 'A Wall Street finance chair (game)', role: 'fundraiser' },
    { id: 'g-fund2', skill: 3, name: 'An online small-dollar fundraiser (game)', role: 'fundraiser' },
  ],

  endorsers: [
    { id: 'gore04', name: 'Al Gore', title: 'Former Vice President', party: 'D', home: 'TN', weight: 5, ideology: -30, real: 'Endorsed Dean on December 9, 2003' },
    { id: 'tkennedy04', name: 'Ted Kennedy', title: 'U.S. Senator, Massachusetts', party: 'D', home: 'MA', weight: 4, ideology: -60, real: 'Backed Kerry and campaigned for him in Iowa' },
    { id: 'harkin04', name: 'Tom Harkin', title: 'U.S. Senator, Iowa', party: 'D', home: 'IA', weight: 3, ideology: -55, real: 'Endorsed Dean before the Iowa caucuses' },
    { id: 'bradley04', name: 'Bill Bradley', title: 'Former Senator from New Jersey', party: 'D', home: 'NJ', weight: 3, ideology: -40, real: 'Endorsed Dean in January 2004' },
    { id: 'seiu', name: 'Andy Stern', title: 'President of the Service Employees union (SEIU)', party: 'D', home: 'DC', weight: 4, ideology: -50, real: 'SEIU endorsed Dean in November 2003' },
    { id: 'mmoore', name: 'Michael Moore', title: 'Filmmaker', party: 'D', home: 'MI', weight: 2, ideology: -75, real: 'Backed Wesley Clark' },
    { id: 'mccain04', name: 'John McCain', title: 'U.S. Senator, Arizona', party: 'R', home: 'AZ', weight: 5, ideology: 25, real: 'Turned down Kerry\'s approach and campaigned for Bush' },
    { id: 'giuliani04', name: 'Rudy Giuliani', title: 'Former Mayor of New York', party: 'R', home: 'NY', weight: 4, ideology: 15, real: 'Backed Bush and spoke at the convention' },
    { id: 'arnold', name: 'Arnold Schwarzenegger', title: 'Governor of California', party: 'R', home: 'CA', weight: 4, ideology: 10, real: 'Backed Bush and spoke at the convention' },
    { id: 'zmiller', name: 'Zell Miller', title: 'Democratic Senator from Georgia', party: 'R', home: 'GA', weight: 3, ideology: 40, real: 'A Democrat who gave the keynote speech at the Republican convention' },
  ],

  // Ralph Nader ran as an independent (with the Reform Party's backing in some states). byState is his real share.
  thirdParty: [
    { id: 'nader04', name: 'Ralph Nader', title: 'Independent', home: 'CT', ideology: -65, startDate: '2004-02-22',
      share: 0.4, byState: { AL: 0.36, AK: 1.62, AZ: 0.14, AR: 0.58, CA: 0.17, CO: 0.6, CT: 0.82, DE: 0.57, DC: 0.65, FL: 0.43, GA: 0.07, HI: 0.05, ID: 0.19, IL: 0.07, IN: 0.05, IA: 0.4, KS: 0.79, KY: 0.49, LA: 0.36, ME: 1.09, MD: 0.5, MA: 0.17, MI: 0.5, MN: 0.66, MS: 0.28, MO: 0.05, MT: 1.37, NE: 0.73, NV: 0.58, NH: 0.66, NJ: 0.54, NM: 0.54, NY: 1.35, NC: 0.05, ND: 1.2, OH: 0.05, OK: 0.05, OR: 0.05, PA: 0.05, RI: 1.06, SC: 0.34, SD: 1.11, TN: 0.37, TX: 0.12, UT: 1.22, VT: 1.44, VA: 0.07, WA: 0.81, WV: 0.54, WI: 0.55, WY: 1.13 }, draws: { D: 0.7, R: 0.3 },
      real: 'Won 0.4% of the national vote and no states',
      guide: 'Nader announced on February 22, 2004 that he would run again, this time as an independent. Democrats fought to keep him off ballots, and he won 0.4%.',
      guideHurts: 'He pulls more from the Democrat, but barely matters this time.' },
  ],

  // Run as an independent: Jesse Ventura, a what-if. The pro wrestler turned Minnesota governor left office in January
  // 2003 and floated independent presidential runs for years, but never ran.
  independent: {
    ballotDeadline: '2004-08-31',
    candidates: [
      { id: 'ventura04', name: 'Jesse Ventura', title: 'Former pro wrestler and Governor of Minnesota (What-if)', home: 'MN', ideology: 0, baseShare: 18,
        stances: { values: 'tolerance', economy: 'jobs', terror: 'smarter', iraq: 'wrongwar', health: 'hsas', taxes: 'permanent' },
        blurb: 'What-if: "The Body" shocked the country by winning Minnesota\'s governorship as a third-party candidate in 1998. He left office in January 2003 and for years talked about running for president as an independent, but never did. Here he does: fiscally conservative, socially liberal, and against both parties.',
        strengths: 'Strengths: famous, blunt, and he has beaten both parties before. Weaknesses: no money of his own to speak of, a thin organization, and a habit of saying things that blow up.',
        realNote: 'In real life he never ran for president.',
        ratings: { money: 35, charisma: 85, organization: 20, debate: 55 } },
    ],
    vpShortlist: [
      { id: 'ind-vet04', debate: 55, name: 'A retired Marine general (game)', home: 'VA', ideology: 10 },
      { id: 'ind-ceo04', debate: 50, name: 'A tech company founder (game)', home: 'CA', ideology: 0 },
      { id: 'ind-mayor04', debate: 55, name: 'A big-city mayor who left her party (game)', home: 'PA', ideology: -5 },
    ],
  },

  guide: {
    delegateRules: 'Democrats: delegates split by vote share, and you need at least 15% to win any. About 800 superdelegates declare after the last primaries. Republicans: President Bush ran unopposed.',
    lateEntrants: 'Wesley Clark entered on September 17, 2003, after a Draft Clark movement. He gets six weeks to build support before low polls can push him out.',
    matching: 'Matching money started January 1, 2004. Howard Dean, John Kerry and President Bush turned it down to spend without limits.',
    matchingHurts: 'Taking matching money means the spending limit applies.',
    spendingReal: 'about 37.3 million',
    debatesIntro: 'a game fall forum, the real New Hampshire debates in December and January, a California debate before Super Tuesday, the three Bush–Kerry debates in Coral Gables, St. Louis and Tempe, and the Cheney–Edwards debate in Cleveland.',
    eventsSpan: '2003–04',
    whoseEvents: 'Play as Dean and you face the Iowa scream; play as Kerry and you face "I voted for it before I voted against it" and the Swift Boat ads; play as Bush and you face Abu Ghraib and the National Guard memos.',
    historyExample: 'Dean led every national poll in December 2003 and finished third in Iowa.',
    realMoment: 'Some debates include a choice that really happened. Play Bush in Coral Gables and you may be offered his scowls.',
    realMomentHurts: 'History says watch your face when your opponent is talking.',
    historyRepeat: 'Dean, Edwards or Clark can beat Kerry, and Kerry can carry Ohio.',
    whoFirst: 'George W. Bush is the easiest start: no primary, the most money and a wartime incumbent. John Kerry has money and a war record but trails early. Howard Dean, John Edwards and Wesley Clark are real challenges. Jesse Ventura (Independent) is a what-if.',
  },

  pollClose: { GA: 19, IN: 19, KY: 19, SC: 19, VT: 19, VA: 19, FL: 19, OH: 19.5, WV: 19.5, NC: 19.5,
    AL: 20, CT: 20, DE: 20, DC: 20, IL: 20, ME: 20, MD: 20, MA: 20, MS: 20, MO: 20, NH: 20, NJ: 20, OK: 20, PA: 20, RI: 20, TN: 20, TX: 20,
    AR: 20.5, AZ: 21, CO: 21, KS: 21, LA: 21, MI: 21, MN: 21, NE: 21, NM: 21, NY: 21, ND: 21, SD: 21, WI: 21, WY: 21,
    IA: 22, MT: 22, NV: 22, UT: 22, CA: 23, ID: 23, OR: 23, WA: 23, HI: 23, AK: 25 },

  rules: {
    moneyScale: 1,
    primary: { matching: true, matchingRate: 0.5, matchingStart: '2004-01-01', spendingLimit: 37310 },
    general: { publicGrant: 74620, privateFundraising: false, carryOver: false },
    summary: [
      'New for 2004 (McCain-Feingold): individuals could give a candidate up to $2,000 per election, and parties could no longer raise unlimited "soft money."',
      'In the primaries, the government matched individual contributions up to $250 each, up to about $18.7 million per candidate.',
      'Candidates taking matching funds could spend about $37.3 million in the primaries. Bush, Kerry and Dean turned the money down and raised far more.',
      'Each major-party nominee received $74.62 million in public funds for the general election and could not raise private money for their campaign.',
      'Outside groups ("527s") such as Swift Boat Veterans for Truth and MoveOn spent heavily on ads (not modeled).',
    ],
  },

  // Democrats: Kerry's real finalists. Republicans: Bush kept Cheney.
  vpShortlist: {
    D: [
      { id: 'edwardsVp', debate: 60, name: 'John Edwards', home: 'NC', ideology: -25 },
      { id: 'gephardtVp', debate: 55, name: 'Dick Gephardt', home: 'MO', ideology: -30 },
      { id: 'vilsack', debate: 50, name: 'Tom Vilsack', home: 'IA', ideology: -15 },
    ],
    R: [
      { id: 'cheney04', debate: 65, name: 'Dick Cheney', home: 'WY', ideology: 60, keepWith: 'bush04' },
      { id: 'rGame04', debate: 55, name: 'Bill Frist (game)', home: 'TN', ideology: 45 },
    ],
  },

  states: [
    S('AL', 'Alabama', 9, -21, 'South'), S('AK', 'Alaska', 3, -27, 'West'), S('AZ', 'Arizona', 10, -12, 'West'),
    S('AR', 'Arkansas', 6, -6, 'South'), S('CA', 'California', 55, 8, 'West'), S('CO', 'Colorado', 9, -6, 'West'),
    S('CT', 'Connecticut', 7, 7, 'NE'), S('DE', 'Delaware', 3, 4, 'NE'), S('DC', 'District of Columbia', 3, 100, 'NE'),
    S('FL', 'Florida', 27, -1, 'South'), S('GA', 'Georgia', 15, -13, 'South'), S('HI', 'Hawaii', 4, 7, 'West'),
    S('ID', 'Idaho', 4, -40, 'West'), S('IL', 'Illinois', 21, 8, 'Midwest'), S('IN', 'Indiana', 11, -23, 'Midwest'),
    S('IA', 'Iowa', 7, -3, 'Midwest'), S('KS', 'Kansas', 6, -27, 'Midwest'), S('KY', 'Kentucky', 8, -16, 'South'),
    S('LA', 'Louisiana', 9, -10, 'South'), S('ME', 'Maine', 4, 5, 'NE'), S('MD', 'Maryland', 10, 9, 'NE'),
    S('MA', 'Massachusetts', 12, 15, 'NE'), S('MI', 'Michigan', 17, 2, 'Midwest'), S('MN', 'Minnesota', 10, 2, 'Midwest'),
    S('MS', 'Mississippi', 6, -16, 'South'), S('MO', 'Missouri', 11, -9, 'Midwest'), S('MT', 'Montana', 3, -22, 'West'),
    S('NE', 'Nebraska', 5, -35, 'Midwest'), S('NV', 'Nevada', 5, -4, 'West'), S('NH', 'New Hampshire', 4, -2, 'NE'),
    S('NJ', 'New Jersey', 15, 3, 'NE'), S('NM', 'New Mexico', 5, -3, 'West'), S('NY', 'New York', 31, 15, 'NE'),
    S('NC', 'North Carolina', 15, -8, 'South'), S('ND', 'North Dakota', 3, -29, 'Midwest'), S('OH', 'Ohio', 20, -4, 'Midwest'),
    S('OK', 'Oklahoma', 7, -27, 'South'), S('OR', 'Oregon', 7, 2, 'West'), S('PA', 'Pennsylvania', 21, -1, 'NE'),
    S('RI', 'Rhode Island', 4, 17, 'NE'), S('SC', 'South Carolina', 8, -13, 'South'), S('SD', 'South Dakota', 3, -23, 'Midwest'),
    S('TN', 'Tennessee', 11, -10, 'South'), S('TX', 'Texas', 34, -17, 'South'), S('UT', 'Utah', 5, -47, 'West'),
    S('VT', 'Vermont', 3, 17, 'NE'), S('VA', 'Virginia', 13, -4, 'South'), S('WA', 'Washington', 11, 6, 'West'),
    S('WV', 'West Virginia', 5, -9, 'South'), S('WI', 'Wisconsin', 10, -1, 'Midwest'), S('WY', 'Wyoming', 3, -41, 'West')
  ],

  calendar: [
    C('2004-01-19', 'IA', 'D', 45, 'caucus'), C('2004-01-27', 'NH', 'D', 22, 'primary'), C('2004-02-03', 'AZ', 'D', 55, 'primary'),
    C('2004-02-03', 'DE', 'D', 15, 'primary'), C('2004-02-03', 'MO', 'D', 74, 'primary'), C('2004-02-03', 'NM', 'D', 26, 'caucus'),
    C('2004-02-03', 'ND', 'D', 14, 'caucus'), C('2004-02-03', 'OK', 'D', 40, 'primary'), C('2004-02-03', 'SC', 'D', 45, 'primary'),
    C('2004-02-07', 'MI', 'D', 128, 'caucus'), C('2004-02-07', 'WA', 'D', 76, 'caucus'), C('2004-02-08', 'ME', 'D', 24, 'caucus'),
    C('2004-02-10', 'TN', 'D', 69, 'primary'), C('2004-02-10', 'VA', 'D', 82, 'primary'), C('2004-02-14', 'DC', 'D', 16, 'caucus'),
    C('2004-02-14', 'NV', 'D', 24, 'caucus'), C('2004-02-17', 'WI', 'D', 72, 'primary'), C('2004-02-24', 'HI', 'D', 20, 'caucus'),
    C('2004-02-24', 'ID', 'D', 18, 'caucus'), C('2004-02-24', 'UT', 'D', 23, 'primary'), C('2004-03-02', 'CA', 'D', 370, 'primary'),
    C('2004-03-02', 'CT', 'D', 49, 'primary'), C('2004-03-02', 'GA', 'D', 86, 'primary'), C('2004-03-02', 'MD', 'D', 69, 'primary'),
    C('2004-03-02', 'MA', 'D', 93, 'primary'), C('2004-03-02', 'MN', 'D', 72, 'caucus'), C('2004-03-02', 'NY', 'D', 236, 'primary'),
    C('2004-03-02', 'OH', 'D', 140, 'primary'), C('2004-03-02', 'RI', 'D', 21, 'primary'), C('2004-03-02', 'VT', 'D', 15, 'primary'),
    C('2004-03-09', 'FL', 'D', 177, 'primary'), C('2004-03-09', 'LA', 'D', 60, 'primary'), C('2004-03-09', 'MS', 'D', 33, 'primary'),
    C('2004-03-09', 'TX', 'D', 195, 'primary'), C('2004-03-13', 'KS', 'D', 33, 'caucus'), C('2004-03-16', 'IL', 'D', 156, 'primary'),
    C('2004-03-20', 'AK', 'D', 13, 'caucus'), C('2004-03-20', 'WY', 'D', 13, 'caucus'), C('2004-04-13', 'CO', 'D', 54, 'caucus'),
    C('2004-04-17', 'NC', 'D', 90, 'caucus'), C('2004-04-27', 'PA', 'D', 151, 'primary'), C('2004-05-04', 'IN', 'D', 67, 'primary'),
    C('2004-05-11', 'NE', 'D', 24, 'primary'), C('2004-05-11', 'WV', 'D', 28, 'primary'), C('2004-05-18', 'AR', 'D', 36, 'primary'),
    C('2004-05-18', 'KY', 'D', 49, 'primary'), C('2004-05-18', 'OR', 'D', 46, 'primary'), C('2004-06-01', 'AL', 'D', 54, 'primary'),
    C('2004-06-01', 'SD', 'D', 14, 'primary'), C('2004-06-06', 'PR', 'D', 51, 'caucus'), C('2004-06-08', 'MT', 'D', 15, 'primary'),
    C('2004-06-08', 'NJ', 'D', 107, 'primary'),
    C('2004-01-19', 'IA', 'R', 32, 'caucus'), C('2004-01-27', 'NH', 'R', 16, 'primary'), C('2004-02-03', 'AZ', 'R', 39, 'primary'),
    C('2004-02-03', 'DE', 'R', 11, 'primary'), C('2004-02-03', 'MO', 'R', 53, 'primary'), C('2004-02-03', 'NM', 'R', 19, 'caucus'),
    C('2004-02-03', 'ND', 'R', 10, 'caucus'), C('2004-02-03', 'OK', 'R', 29, 'primary'), C('2004-02-03', 'SC', 'R', 32, 'primary'),
    C('2004-02-07', 'MI', 'R', 92, 'caucus'), C('2004-02-07', 'WA', 'R', 54, 'caucus'), C('2004-02-08', 'ME', 'R', 17, 'caucus'),
    C('2004-02-10', 'TN', 'R', 49, 'primary'), C('2004-02-10', 'VA', 'R', 59, 'primary'), C('2004-02-14', 'DC', 'R', 11, 'caucus'),
    C('2004-02-14', 'NV', 'R', 17, 'caucus'), C('2004-02-17', 'WI', 'R', 52, 'primary'), C('2004-02-24', 'HI', 'R', 14, 'caucus'),
    C('2004-02-24', 'ID', 'R', 13, 'caucus'), C('2004-02-24', 'UT', 'R', 16, 'primary'), C('2004-03-02', 'CA', 'R', 262, 'primary'),
    C('2004-03-02', 'CT', 'R', 35, 'primary'), C('2004-03-02', 'GA', 'R', 62, 'primary'), C('2004-03-02', 'MD', 'R', 49, 'primary'),
    C('2004-03-02', 'MA', 'R', 67, 'primary'), C('2004-03-02', 'MN', 'R', 52, 'caucus'), C('2004-03-02', 'NY', 'R', 169, 'primary'),
    C('2004-03-02', 'OH', 'R', 100, 'primary'), C('2004-03-02', 'RI', 'R', 15, 'primary'), C('2004-03-02', 'VT', 'R', 11, 'primary'),
    C('2004-03-09', 'FL', 'R', 127, 'primary'), C('2004-03-09', 'LA', 'R', 43, 'primary'), C('2004-03-09', 'MS', 'R', 24, 'primary'),
    C('2004-03-09', 'TX', 'R', 140, 'primary'), C('2004-03-13', 'KS', 'R', 24, 'caucus'), C('2004-03-16', 'IL', 'R', 112, 'primary'),
    C('2004-03-20', 'AK', 'R', 9, 'caucus'), C('2004-03-20', 'WY', 'R', 9, 'caucus'), C('2004-04-13', 'CO', 'R', 39, 'caucus'),
    C('2004-04-17', 'NC', 'R', 64, 'caucus'), C('2004-04-27', 'PA', 'R', 108, 'primary'), C('2004-05-04', 'IN', 'R', 48, 'primary'),
    C('2004-05-11', 'NE', 'R', 17, 'primary'), C('2004-05-11', 'WV', 'R', 20, 'primary'), C('2004-05-18', 'AR', 'R', 26, 'primary'),
    C('2004-05-18', 'KY', 'R', 35, 'primary'), C('2004-05-18', 'OR', 'R', 33, 'primary'), C('2004-06-01', 'AL', 'R', 39, 'primary'),
    C('2004-06-01', 'SD', 'R', 10, 'primary'), C('2004-06-06', 'PR', 'R', 37, 'caucus'), C('2004-06-08', 'MT', 'R', 11, 'primary'),
    C('2004-06-08', 'NJ', 'R', 77, 'primary')
  ],

  debates: [
    { date: '2003-10-09', phase: 'primary', party: 'D', title: 'Fall forum (game)', topics: ['iraq', 'economy', 'health', 'taxes'] },
    { date: '2003-12-09', phase: 'primary', party: 'D', title: 'New Hampshire debate, Durham', topics: ['iraq', 'terror', 'economy', 'health'],
      note: 'Hours after Al Gore endorsed Howard Dean, the rest of the field turned on Dean.' },
    { date: '2004-01-22', phase: 'primary', party: 'D', title: 'New Hampshire debate, Goffstown', topics: ['iraq', 'economy', 'values', 'health'],
      note: 'Three days after Iowa, and a week before the New Hampshire primary.' },
    { date: '2004-02-26', phase: 'primary', party: 'D', title: 'California debate (game)', topics: ['economy', 'health', 'iraq', 'values'] },
    { date: '2004-09-30', phase: 'general', title: 'Bush–Kerry debate, Coral Gables', topics: ['iraq', 'terror', 'economy', 'values'],
      note: 'At the University of Miami, on foreign policy.',
      traps: [{ who: 'bush04', issue: 'iraq', label: 'Scowl and sigh while Kerry answers', points: -6,
        feedback: 'Network cutaways showed Bush grimacing and looking annoyed. Most viewers said Kerry won the debate. It really happened.' }] },
    { date: '2004-10-05', phase: 'vp', title: 'Cheney–Edwards debate, Cleveland', topics: ['iraq', 'economy', 'health'] },
    { date: '2004-10-08', phase: 'general', title: 'Town hall debate, St. Louis', topics: ['economy', 'health', 'iraq', 'values'],
      note: 'At Washington University in St. Louis.' },
    { date: '2004-10-13', phase: 'general', title: 'Bush–Kerry debate, Tempe', topics: ['economy', 'taxes', 'health', 'values'],
      note: 'At Arizona State University, on domestic policy.' },
  ],

  events: [
    { id: 'pickup-trucks', date: '2003-11-01', target: 'dean', title: 'Confederate flags',
      text: 'You want to win back white working-class Southern voters. An interviewer asks how.',
      choices: [
        { label: 'Say you want to be the candidate for "guys with Confederate flags in their pickup trucks"', effects: { momentum: -2 } },
        { label: 'Talk about health care and jobs in the South', effects: {} },
      ],
      real: [{ who: 'dean', choice: 0, text: 'Dean said it to the Des Moines Register in November 2003. Rivals pounced, and after days of criticism he apologized.' }] },
    { id: 'gore-dean', date: '2003-12-09', target: 'dean', title: 'Al Gore calls',
      text: 'Al Gore, who won the popular vote in 2000, wants to endorse you.',
      choices: [
        { label: 'Appear together in Harlem and Iowa', effects: { momentum: 3, org: 2 } },
        { label: 'Thank him and keep him at a distance', effects: { momentum: 1 } },
      ],
      real: [{ who: 'dean', choice: 0, text: 'Gore endorsed Dean on December 9, 2003, making him the clear front-runner. It did not stop his fall in Iowa.' }] },
    { id: 'saddam', date: '2003-12-14', target: 'both', title: 'Saddam captured',
      text: 'American troops pull Saddam Hussein out of a hole near Tikrit.',
      choices: [
        { label: 'Praise the troops and move on', effects: { momentum: 1 } },
        { label: 'Say his capture has not made America safer', effects: { momentum: -2 } },
      ],
      real: [{ who: 'dean', choice: 1, text: 'Dean said the capture "has not made America safer." Rivals and Republicans called it a gaffe.' },
        { who: 'bush04', choice: 0, text: 'Bush praised the troops and said "the former dictator of Iraq will face the justice he denied to millions."' },
        { who: 'kerry', choice: 0, text: 'Kerry praised the troops and used the moment to question Dean\'s readiness on national security.' }] },
    { id: 'kerry-mortgage', date: '2003-12-17', target: 'kerry', title: 'Bet the house',
      text: 'Dean has passed you in the polls and the money. You could lend your own campaign millions to stay alive in Iowa.',
      choices: [
        { label: 'Mortgage your Boston home and lend it to the campaign', effects: { money: 6400, org: 2 } },
        { label: 'Cut staff and live on what you raise', effects: { org: -3 } },
      ],
      real: [{ who: 'kerry', choice: 0, text: 'Kerry lent his campaign $6.4 million, partly by mortgaging his house, and poured it into Iowa.' }] },
    { id: 'dean-scream', date: '2004-01-19', target: 'dean', title: 'Caucus night',
      text: 'You finished third in Iowa. A ballroom of exhausted volunteers is waiting for you to speak.',
      choices: [
        { label: 'Fire them up: list the states you\'ll win and let out a yell', effects: { momentum: -4 } },
        { label: 'Thank Iowa and promise to fight on in New Hampshire', effects: { momentum: -1 } },
      ],
      real: [{ who: 'dean', choice: 0, text: 'Dean ended his speech with a yell that TV networks replayed hundreds of times. His campaign never recovered.' }] },
    { id: 'marriage-amendment', date: '2004-02-24', target: 'bush04', title: 'Same-sex marriage',
      text: 'San Francisco is issuing marriage licenses to same-sex couples, and Massachusetts courts have ruled for them. Your base wants action.',
      choices: [
        { label: 'Call for a constitutional amendment banning it', effects: { momentum: 1, org: 3 } },
        { label: 'Say it should be left to the states', effects: { org: -2 } },
      ],
      real: [{ who: 'bush04', choice: 0, text: 'Bush endorsed a constitutional amendment on February 24, 2004. Measures to ban same-sex marriage were on the ballot in 11 states that fall, including Ohio.' }] },
    { id: '87-billion', date: '2004-03-16', target: 'kerry', title: 'The $87 billion',
      text: 'Bush ads attack you for voting against $87 billion for the troops in Iraq. Supporters in West Virginia want an explanation.',
      choices: [
        { label: 'Say "I actually did vote for the $87 billion before I voted against it"', effects: { momentum: -2 } },
        { label: 'Explain that you voted for the version paid for by repealing tax cuts', effects: {} },
      ],
      real: [{ who: 'kerry', choice: 0, text: 'Kerry said it in Huntington, West Virginia, on March 16, 2004. The Bush campaign used the line all year to call him a flip-flopper.' }] },
    { id: 'abu-ghraib', date: '2004-04-28', target: 'bush04', title: 'Abu Ghraib',
      text: 'Photos show American soldiers abusing Iraqi prisoners at Abu Ghraib prison.',
      choices: [
        { label: 'Apologize on Arab television and keep your defense secretary', effects: { momentum: -2 } },
        { label: 'Accept Rumsfeld\'s resignation', effects: { momentum: -1, org: -2 } },
      ],
      real: [{ who: 'bush04', choice: 0, text: 'The photos aired on April 28, 2004. Bush said he was sorry, spoke to Arab networks, and kept Donald Rumsfeld.' }] },
    { id: 'ask-mccain', date: '2004-06-10', target: 'kerry', title: 'A unity ticket?',
      text: 'John McCain, a Republican and your friend, is popular with independents. You could ask him to be your running mate.',
      choices: [
        { label: 'Ask McCain', effects: { momentum: -1 } },
        { label: 'Stick to Democrats', effects: {} },
      ],
      real: [{ who: 'kerry', choice: 0, text: 'Kerry approached McCain about joining the ticket. McCain said no and campaigned for Bush. Kerry picked Edwards on July 6.' }] },
    { id: 'reporting', date: '2004-07-29', target: 'kerry', title: 'Reporting for duty',
      text: 'You accept the nomination tonight. Your advisers want to build the night around your service in Vietnam.',
      choices: [
        { label: 'Salute and say "I\'m John Kerry, and I\'m reporting for duty"', effects: { momentum: 2 } },
        { label: 'Focus the speech on jobs and health care', effects: { momentum: 1 } },
      ],
      real: [{ who: 'kerry', choice: 0, text: 'Kerry opened with a salute and the "reporting for duty" line. It made his war record the center of the campaign, and a target.' }] },
    { id: 'swift-boat', date: '2004-08-05', target: 'kerry', title: 'The Swift Boat ads',
      text: 'A group of Vietnam veterans runs ads saying you lied about your war record. The claims are disputed by your crewmates and Navy records.',
      choices: [
        { label: 'Hit back right away, with your crewmates', effects: { momentum: -1, money: -300 } },
        { label: 'Ignore them so you don\'t spread the story', effects: { momentum: -3 } },
      ],
      real: [{ who: 'kerry', choice: 1, text: 'Kerry mostly ignored the ads for about two weeks. By then the attacks had hurt him, and "swiftboating" became a word.' }] },
    { id: 'guard-memos', date: '2004-09-08', target: 'bush04', title: 'The National Guard memos',
      text: 'CBS News reports on memos saying you got special treatment in the Texas Air National Guard. Bloggers say the memos look typed on a modern computer.',
      choices: [
        { label: 'Let others question the documents and stay quiet', effects: { momentum: 1 } },
        { label: 'Address your Guard service yourself', effects: { momentum: -1 } },
      ],
      real: [{ who: 'bush04', choice: 0, text: 'The memos could not be verified. CBS apologized on September 20, and the story turned on the network instead of Bush.' }] },
    { id: 'windsurfing', date: '2004-09-22', target: 'bush04', title: 'Windsurfing',
      text: 'Your ad team has footage of Kerry windsurfing back and forth off Nantucket.',
      choices: [
        { label: 'Run it: "Whichever way the wind blows"', effects: { momentum: 1, nationalShift: 1 } },
        { label: 'Keep your ads on terrorism', effects: { momentum: 1 } },
      ],
      real: [{ who: 'bush04', choice: 0, text: 'The Bush campaign\'s windsurfing ad ran in September 2004, set to "The Blue Danube."' }] },
    { id: 'explosives', date: '2004-10-25', target: 'kerry', title: 'Missing explosives',
      text: 'The New York Times reports that 380 tons of explosives disappeared from an Iraqi site after the invasion.',
      choices: [
        { label: 'Hammer Bush over it every day', effects: { momentum: 1, nationalShift: 1 } },
        { label: 'Stay on jobs and health care', effects: {} },
      ],
      real: [{ who: 'kerry', choice: 0, text: 'Kerry made the missing explosives at al-Qaqaa a closing argument against Bush\'s handling of Iraq.' }] },
    { id: 'bin-laden', date: '2004-10-29', target: 'both', title: 'Osama bin Laden\'s tape',
      text: 'Four days before the election, Osama bin Laden releases a video addressed to Americans.',
      choices: [
        { label: 'Say Americans will not be intimidated', effects: { momentum: 1 } },
        { label: 'Blame the other side for letting him escape', effects: { momentum: -1 } },
      ],
      real: [{ who: 'bush04', choice: 0, text: 'Bush said Americans "will not be intimidated." Many analysts think the tape helped him.' },
        { who: 'kerry', choice: 0, text: 'Kerry said Americans were united against bin Laden.' }] },

    // Jesse Ventura what-if events (only when you run as him). These did not happen.
    { id: 'ventura-in', date: '2003-10-01', target: 'ventura04', title: 'In the race', game: true,
      text: 'Volunteers from your 1998 campaign want to start petition drives in all 50 states.',
      choices: [
        { label: 'Let them loose: "Retaliate in 2004"', effects: { org: 4, momentum: 1 } },
        { label: 'Hire professional petition firms', effects: { org: 6, money: -1500 } },
      ] },
    { id: 'ventura-debates', date: '2004-09-01', target: 'ventura04', title: 'Let me debate', game: true,
      text: 'The debate commission\'s rule says you need 15% in the polls to get on stage.',
      choices: [
        { label: 'Sue the commission and hold rallies outside', effects: { momentum: 1, money: -300 } },
        { label: 'Buy a half hour of TV instead', effects: { money: -1500, nationalShift: 1 } },
      ] },
  ],
};
