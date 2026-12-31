import { DEBATE_MOMENTUM, GENERAL_DEBATE_MAX, VP_DEBATE_MAX, PREP_WEIGHT } from '../engine/debates.js';
import { electoral } from '../engine/era.js';
import { INDIE, startShare } from '../engine/independent.js';
import { SURROGATE } from '../engine/surrogates.js';
import { ACHIEVEMENTS } from '../engine/achievements.js';
import { issueRanking } from '../engine/issues.js';
import { fmtDate } from './common.js';
import { GENERAL_AD, NATIONAL_TV, ATTACK, COST } from '../engine/actions.js';
import { DEBATE_ROUNDS } from '../engine/debatePlay.js';
import { SUPER_PULL } from '../engine/primaries.js';
const fmtDay = d => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' });
// How to Play guide and FAQ. Numbers here match the engine; update both together.
import { esc, soundButtons } from './common.js';
import { DIFFICULTY } from '../engine/difficulty.js';
import { VERSION, CHANGELOG } from '../version.js';
import { money } from '../engine/util.js';
import { LIMITS } from '../engine/limits.js';
import { getElection, YEARS } from '../data/index.js';

import { ROLE_DETAIL, ROLE_LABELS, HIRE_COST, WAGE, ENDORSE_BAGGAGE } from '../engine/staff.js';

const S = (id, title, intro, items = []) => ({ id, title, intro, items });
const I = (name, what, helps, hurts) => ({ name, what, helps, hurts });

// The guide for one election year; year-specific text comes from that year's data (e.guide).
export function guideFor(year = YEARS[0]) {
  const E = getElection(year);
  const G = E.guide;
  const OPTOUT = (E.candidates || []).filter(c => c.noGeneralGrant);
  const GRANT = Math.round((E.rules.general.publicGrant || 0) * E.rules.moneyScale);
  const LIMIT = Math.round((E.rules.primary.spendingLimit || 0) * E.rules.moneyScale);
  const MATCH = !!E.rules.primary.matching;
  const WIN = electoral(E.year).toWin;
  return [
  S('week', 'How a week works', 'Every turn is one week of the campaign. You get 3 actions a week, then tap End week.', [
    I('Planning', 'Tap round buttons or states to queue up to 3 actions. They show in the tray at the bottom. Tap a queued action to take it back.', 'You can change your mind freely until you end the week.', 'Unused actions are wasted.'),
    I('Plan my week', 'Optional. Your campaign manager fills only your empty slots and gives one reason for each pick, shown under the map. Anything you already queued stays. It never runs attack ads, switches a position, drops out or spends into debt, and it may leave a slot open. Nothing is planned unless you press it.', 'A quick start, and a way to learn what each button is for.', 'The picks are decent, not the best: planning carefully yourself should do better.'),
    I('End week', 'Your actions happen, every rival takes theirs, the calendar moves 7 days, and anything dated that week happens: primaries, debates, events, conventions.', 'A "Week over" card shows how you and your rivals moved.', 'Some weeks stop for a decision (an event, a convention floor fight, a VP pick) before you can go on.'),
    I('The ? buttons', 'Every screen and pop-up has a small ? next to its title. Tap it to jump straight to the part of this guide that explains it.', 'Help right where you need it, without losing your place.', ''),
    I('Weekly costs', 'Every week your campaign pays for its organization and its senior staff.', '', 'Bigger organizations and more staff cost more each week, even if you do nothing.'),
  ]),
  S('actions', 'Actions', 'What each button does.', [
    I('Surrogates (On the trail for you)', `Your running mate and your ${SURROGATE.endorsers} biggest endorsers campaign for you every week, for free, without using an action. A running mate adds about ${Math.round(SURROGATE.vp / 10 * 100)}% of a rally; an endorser adds ${SURROGATE.endorser} point per point of their weight (2 to 5). In their own home state they count ${SURROGATE.home}× as much. Leave them on Auto (the closest states in the fall, your next contest in the primaries) or tap one to send them somewhere. Running mates join once they're picked; endorsers once they back you. Your rivals' surrogates campaign too.`, 'Free support every week, and a running mate from a swing state can work it twice as hard.', 'Small next to your own rallies, and only as good as the endorsers you land.'),
    I('Raise money', 'Fundraise. About $60K plus 3× your fundraising skill, more with endorsements, a finance chair and federal matching money. ' + (GRANT ? 'Not allowed in the general election, where nominees live on public money.' : 'Allowed all year: there is no public money.'), 'Money pays for everything else. One fundraiser a week usually covers your weekly costs.', 'Uses an action you could spend campaigning.'),
    I('Hold a rally (tap a state)', '$15K. Raises your support in that one state. Charisma makes rallies stronger; a field organizer adds 25%.', 'The cheapest way to win a specific state.', 'You have to be there: a rally outside your current region costs an extra action to travel. Rally support fades about 15% a week.'),
    I('National TV address', `A prime-time speech on all three networks reaches the whole country at once. Costs $${NATIONAL_TV.primaryCost}K in the primaries ($${NATIONAL_TV.generalCost}K in the general) and 1 action. In the primaries it adds ${NATIONAL_TV.momentum} momentum, which lifts you in every state. In the general it moves you up to ${NATIONAL_TV.general} points nationwide per address (at most ${NATIONAL_TV.cap} points at once). An ad maker adds 30%.`, 'The one action that helps everywhere at once.', 'Expensive, and the effect fades about 30% a week, so it works best close to a big vote.'),
    I('Run TV ads (tap a state)', `$150K in the primaries. In the general, TV time is priced by market: $${GENERAL_AD.base}K plus $${GENERAL_AD.perElector}K per electoral vote (Ohio about $${GENERAL_AD.base + 25 * GENERAL_AD.perElector}K, California about $${GENERAL_AD.base + 45 * GENERAL_AD.perElector}K). Raises your support in a state without traveling. An ad maker adds 30%.`, 'Reach any state from anywhere, good for big or far-off states.', 'Expensive, and ads fade fast (about 30% a week).'),
    I('Run attack ads (tap a state)', `Same price as TV ads ($${COST.attackAds}K in the primaries, priced by state in the general) and 1 action. Instead of lifting you, they knock down a rival in that state: in the primaries, whoever polls best there besides you; in the general, the other nominee. Each attack takes about ${ATTACK.hit} points off that rival's strength there in the primaries (at most ${ATTACK.cap} at once) or moves the state up to ${ATTACK.generalCap} points your way in the general, fading about 30% a week. An ad maker adds 30%. The first attack in a while costs nothing extra. Each attack after that costs momentum: ${ATTACK.backlash} for every recent attack, so the third in one week costs about ${(ATTACK.backlash * 2).toFixed(1)}. That count fades about ${Math.round((1 - ATTACK.cool) * 100)}% a week. A press secretary softens the backlash. The state screen shows the cost before you choose.`, 'Cuts down the leader in a state you need, from anywhere.', 'Repeat attacks cost momentum, which hurts you everywhere. In a crowded primary, some of what the rival loses goes to the other candidates, not you. Rivals use them too.'),
    I('Debate prep', `Free. Adds 15 prep points (up to ${LIMITS.prep}), used up at your next debate.`, 'Prep plus debate skill decides who wins a debate.', 'Only worth it in the 1–2 weeks before a debate. Prep is spent at the debate whether you win or not.'),
    I('Field offices', '$120K. Opens local offices: your organization goes up by 3 (up to 100). Organization is your ground game. Every point adds a little to your support in every state at once, and your organization number is on the Team tab.', 'A slow, steady lift everywhere, and it never fades like rallies and ads do.', 'Each point of organization costs about $0.8K a week to run, so a big organization eats into your money every week.'),
    I('Hire staff', '$200K plus $15K a week. One person per job (see Staff).', 'Each role gives a lasting bonus.', 'Wages add up; you can only hire people no one else has.'),
    I('Endorsements', '$10K a try. Ask a real party figure for their backing (see Endorsements).', 'A win gives momentum and a lasting boost in their region.', 'It is a chance, not a promise. Asking someone already taken does nothing.'),
    I('Speeches & issues', 'Give a speech ($20K) or switch a position (see Issues).', 'Puts your strongest issue front and center.', 'A speech on an unpopular stance hurts you just as much.'),
    I('Drop out (Team tab)', 'Ends your campaign.', '', 'Game over for this run.'),
  ]),
  S('map', 'The map and travel', 'Tap any state to see your standing there and to rally or run ads.', [
    I('Primary map', 'States your party has voted in show the winner\'s color. States still to vote are tinted by who leads there, with delegates printed on them. Use the Democrats / Republicans buttons to see either race.', 'Shows where to fight next.', ''),
    I('General-election map', 'States are shaded blue or red by how safe they are: dark is safe, pale is close. The number is electoral votes.', 'Pale states are where your money and time count most.', ''),
    I('Travel', 'Your dot shows where you are. The country is split into Northeast, South, Midwest and West. Rallies in your current region cost 1 action; anywhere else costs 2 (one to fly there).', 'Planning a regional swing saves actions.', 'Zig-zagging across the country wastes your week.'),
    I('Small states', 'Vermont, New Hampshire, Massachusetts, Rhode Island, Connecticut, New Jersey, Delaware, Maryland and D.C. are the labels on the right edge of the map.', '', ''),
  ]),
  S('polls', 'Polls, momentum and money', 'The numbers that decide votes.', [
    I('What makes you strong in a state', 'Charisma, organization, momentum, endorsements, your rallies and ads there, attack ads run against you there, your home state (big bonus) and home region (small bonus), how close your views are to your party\'s voters there, and how your issue positions play in that region. Presidents running for re-election get a sizable edge in their own primary.', '', ''),
    I('Your campaign panel', `The Team tab shows every number as "X of Y" with a bar: delegates out of those needed, actions left out of ${3}, organization out of ${LIMITS.org}, momentum from -${LIMITS.momentum} to +${LIMITS.momentum}, debate prep out of ${LIMITS.prep}, staff jobs out of 6, endorsements out of everyone available, and your skills out of ${LIMITS.rating}.`, 'See at a glance what is strong and what needs work.', ''),
    I('Momentum', `Winning contests builds it; losing drains it. Early wins (Iowa, New Hampshire) count double. It fades about 10% a week and always stays between -${LIMITS.momentum} and +${LIMITS.momentum}.`, 'Momentum lifts you everywhere at once.', 'Flip-flops, gaffes and losses take it away.'),
    I('Money and debt', 'In the primaries you can keep spending after your money runs out: on Normal down to -$200K (-$400K on Easy, -$100K on Hard). In the general election there is no debt: the public grant is all you get. The bar above the End week button shows roughly where you will be after this week, counting your plans, fundraising and weekly costs.', 'Debt lets you push hard before a big state and pay it back later.', 'Weekly costs keep coming even in debt. End a week past the limit and you are in a money crisis: your senior staff quit, you lose 5 momentum and 10 organization, and you have 3 weeks to get back above the limit or your campaign folds. The game warns you before you end a week that would do this.'),
  ]),
  S('issues', 'Issues and speeches', `${['No','One','Two','Three','Four','Five','Six','Seven','Eight'][E.issues.length]} real issues from ${E.year}. Each position plays differently with your party\'s voters, with general-election voters, and by region.`, [
    I('What each region cares about', `The Issues tab ranks the issues for the Northeast, South, Midwest and West, and tapping a state shows its region's top three. How much an issue matters nationally comes from a poll of the time (${E.issueSource || 'polls of the time'}): ${issueRanking(E.year, null).map(r => r.issue.name).join(', ')}, in that order. How regions differ from each other is a game estimate.`, 'Put your speeches on the issues a region cares about most.', 'An unpopular stand on a top issue hurts most where that issue ranks high.'),
    I('Your positions', `Real candidates start with their real ${E.year} stands. Custom candidates start with the stand closest to their views.`, 'A good fit lifts you in the regions that care about that issue.', 'A bad fit drags you down there.'),
    I('Give a speech', 'Doubles the effect of one position for 3 weeks, in every state at once: with your party\'s voters in the primaries and with all voters in November.', 'Huge in a region where your position is popular.', 'Doubles the damage if your position is unpopular there.'),
    I('Switch a position', 'Free and silent before Iowa votes.', 'Fix a bad fit early.', 'After the first contest it costs 3 momentum and the press calls it a flip-flop.'),
    I('Pollster', 'Having a pollster on staff makes all your positions land 25% harder.', '', 'Also makes bad positions hurt 25% more.'),
  ]),
  S('staff', 'Staff', `Real ${E.year} operatives start on the campaigns they worked for. When a campaign folds, its people become free to hire. Some made-up hires (marked "game") are always available. Each hire costs $${HIRE_COST}K up front plus $${WAGE}K a week, uses 1 action, and starts work when you end the week. One person per job. Every staffer has a skill of 1 to 5 stars (game estimates; the real ${E.year} operatives rate highest). Effects below are for a 3-star hire and scale with stars, so a 5-star pollster is two-thirds stronger than a 3-star one. You can replace someone with a better person in the same job; the Team tab lists better people whenever they are free, for example after a rival campaign folds and its staff come loose.`,
    Object.entries(ROLE_DETAIL).map(([role, d]) => I(ROLE_LABELS[role], d.what, d.helps, d.hurts))),
  S('endorsements', 'Endorsements', `Real party figures. Each one shows who they really backed in ${E.year}, but here anyone can win them.`, [
    I('Your odds', 'Better with high charisma, momentum and polls, and with views close to theirs. The list shows your odds for each person this week.', 'A win adds momentum equal to their weight and a lasting boost in their home region, in the primaries and (half as much) in November. Each name in the list shows exactly what they add.', 'Rivals ask too. Once someone endorses, they are off the board.'),
    I('Endorsers who hurt', `Backers far from the political center (more extreme than about halfway to either edge) cost you with swing voters everywhere in November: up to ${ENDORSE_BAGGAGE} points per point of their weight for the most extreme. The list marks these with "Hurts".`, 'They still help in the primaries and in their home region.', 'Pile up enough of them and November gets harder nationwide.'),
    I('When candidates drop out', 'Anyone who had endorsed them is free again and can be asked. The dropped-out candidate can be asked for an endorsement too: they are listed first, with their delegate count.', 'A former rival\'s endorsement brings half of their delegates to you right away.', 'Your rivals will be asking them too.'),
  ]),
  S('primaries', 'Primaries and delegates', `Every state votes on its real ${E.year} date. Win delegates; reach the number needed at the convention.`, [
    I('How delegates are split', `Each contest uses its real ${E.year} rule; tap a state to see it. ${G.delegateRules}`, 'Winner-take-all and loophole states reward finishing first; proportional states reward finishing a solid second.', 'Under 15% in a Democratic proportional contest earns nothing. States not confirmed to use a special rule use their party\'s default.'),
    I('Dropouts', 'Rivals quit when they run out of money or fall too far behind. Their staff and endorsers become free, they can be asked for an endorsement, and their delegates wait for the convention.', 'A thinner field means more votes for you, and a chance at their delegates.', ''),
    ...(E.superdelegates?.D ? [I('Superdelegates', `New in ${E.year}: ${E.superdelegates.D.count} Democratic party leaders and elected officials go to the convention unpledged. They declare together the day after the last primaries (${fmtDay(E.superdelegates.D.date)}) and lean hard toward whoever leads in delegates: with 1,600 delegates to a rival's 1,200, you would get about ${Math.round(100 * 1600 ** SUPER_PULL / (1600 ** SUPER_PULL + 1200 ** SUPER_PULL))}% of them.`, 'Leading in pledged delegates on primary day is worth hundreds more.', 'A challenger who trails by a little can fall far behind once they declare.')] : []),
    ...(G.lateEntrants ? [I('Late entrants', G.lateEntrants, '', 'New rivals can split your vote late.')] : []),
  ]),
  S('conventions', 'Conventions', 'Democrats meet July 12, Republicans August 16.', [
    I('Clear winner', 'If someone has a majority of delegates, they are nominated on the first ballot.', '', 'If that is a rival with a big lead, your run ends.'),
    I('Uncommitted delegates', 'Delegates elected uncommitted wait at the convention. If nobody has a majority, they choose the candidate closest to their views, and in a floor fight you can court them like released delegates.', 'A big uncommitted bloc can be won over.', 'Your rival will be courting them too.'),
    I('Floor fight', 'If nobody has a majority, or a rival\'s majority is razor-thin, you get 3 rounds before the roll call.', 'Your chance to steal a nomination you didn\'t win in the primaries.', 'The leading rival works the floor too.'),
    I('Court delegates ($300K)', 'Work one candidate\'s delegation.', 'Released delegates (from candidates who dropped out) are easy to win, especially if your views are close.', 'Delegates pledged to an active rival barely move.'),
    I('Offer the VP slot', 'One time only. If they accept, most of their delegates come with them and they become your running mate.', 'Can swing the whole convention.', 'They may say no, especially if they are ahead of you or far from your views.'),
    I('Rules fight', 'A gamble against the front-runner.', 'Win: you pull some of the leader\'s delegates.', 'Lose: some of yours defect to the leader.'),
    I('Later ballots', 'If no one wins the first roll call, the last-place candidate drops each ballot and their delegates go mostly to the candidate closest to their views.', '', ''),
    I('Waiting on the other convention', 'Democrats meet a month before Republicans. If you win your nomination first, the game switches to general-election mode right away: the map shows the November race against the other party\'s current delegate leader, your "likely opponent", and everything you do counts for November. The other race is shown under the Week ribbon until they pick.', 'A head start on the general election.', 'Your likely opponent can still lose their nomination, and the map will change when they do.'),
    I('Running mate', `Choose from your party's real ${E.year} shortlist.`, 'Their home state shifts about 4 points your way, and they represent you in the VP debate.', 'A weak debater can lose the VP debate.'),
  ]),
  S('general', 'General election', `${!GRANT ? 'There is no public money: both nominees keep raising private money all fall, with no spending limit.' : OPTOUT.length ? `A nominee who takes the public grant (${money(GRANT)} in game money) gets nothing else: no private fundraising and no spending past the grant. ${OPTOUT.map(c => c.name).join(' and ')} can turn it down instead and keep raising money.` : `Both nominees get the same public grant (${money(GRANT)} in game money) and nothing else: no private fundraising, no carrying over primary money, and no spending past the grant.`} Win ${WIN} electoral votes.`, [
    I('Your score', 'When the votes are counted, you get a score: your electoral votes against what your side really won that year (independents really won none). Your best for each candidate and difficulty is saved on this device and shown on the start screen under Your records.', 'A reason to replay a year: beat history, then beat your best.', ''),
    I('Achievements', `${ACHIEVEMENTS.length} goals across all your campaigns, from ${ACHIEVEMENTS.slice(0, 3).map(a => `${a.name} (${a.desc.replace(/\.$/, '').toLowerCase()})`).join(', ')} to ${ACHIEVEMENTS[ACHIEVEMENTS.length - 2].name} (${ACHIEVEMENTS[ACHIEVEMENTS.length - 2].desc.replace(/\.$/, '').toLowerCase()}). Unlocked ones show at the end of a game and on the start screen. Saved on this device.`, 'Something to chase after you have won a year.', ''),
    I('History odds', 'The start screen shows how often the real winner\'s party wins, and how often both real nominees get nominated, when the computer plays every candidate (100 games per year). It shows how close a year really was in the game, not your own chances.', 'Tells you which years are toss-ups and which are long shots.', ''),
    I('What moves a state', 'How the state usually votes, your home state (big) and region (small, bigger in the South), your running mate\'s home state, charisma, being more moderate than your opponent, momentum, your rallies and ads there (capped so you can\'t buy a state forever), attack ads from either side, issue positions, endorsement boosts, and national swings from debates and events.', '', ''),
    ...(E.handoff ? [I(E.handoff.title || 'Stepping aside', E.handoff.guide, E.handoff.guideHelps || '', E.handoff.guideHurts || '')] : []),
    ...(E.thirdParty || []).map(t => I(t.name, t.guide || t.real, '', t.guideHurts || '')),
    I('Election night', 'States are called hour by hour as polls close (times approximate). States within 2 points stay "too close to call" until late.', '', `A ${electoral(E.year).half}–${electoral(E.year).half} tie goes to the House, where ${E.houseControl === 'D' ? 'Democrats' : 'Republicans'} held the majority.`),
  ]),
  S('debates', 'Debates', `Debates happen on their dates: ${G.debatesIntro} When you are on stage, the week pauses and you choose how to handle it.`, [
    I('Simulate it', 'The debate plays out on its own, decided by debate skill, prep and luck.', 'Quick.', 'You have no control over how it goes.'),
    I('Play the debate', `${['Zero','One','Two','Three','Four','Five','Six'][DEBATE_ROUNDS]} questions on real ${E.year} issues, each a back-and-forth. You answer, a rival on stage fires back, and you choose how to respond. On every other question the rival answers first and may attack your position, so you can answer the attack head-on. In a crowded primary forum you spar with the top three rivals in turn. The audience meter shows how you are doing against them.`, 'Smart answers and comebacks can beat a better debater.', 'Bad answers or a flat comeback can lose a debate you should have won.'),
    I('Your comeback', 'After your rival fires back: Hit back hard (strong if their shot landed, can look angry), Stay calm and presidential (safe, better in the general), Laugh it off (a gamble that can erase the attack), or Let it go (no risk, but they get the last word).', 'A good comeback can win an exchange you were losing.', 'The risky ones can backfire.'),
    I('How the winner is decided', `Your score is your debate skill, your prep (each point of prep is worth ${PREP_WEIGHT}) and how your answers and comebacks went. The rivals you sparred with are scored the same way on their side of the exchanges; everyone else on stage on skill, prep and luck. The exchanges and rivals\' lines are game inventions, not real quotes.`, '', ''),
    I('Your team\'s advice', 'On every question one answer is marked "Your team says: go with this." Before the debate you see how good your team\'s read is: Strong, Hit or miss, or Shaky. It depends on your debate prep plus a pollster, press secretary and campaign manager on staff.', 'Well prepped with a strong team, the advice is almost always the best answer.', 'Unprepared with no team, the advice usually points to a bad answer. Don\'t trust it blindly.'),
    I('Defend your position', 'Stand by your stance on the issue asked about.', 'Strong when the audience likes your position: your party\'s voters in a primary, everyone in the general. Even stronger if you have given a speech on it recently or have a pollster.', 'Weak, even harmful, when your position is unpopular.'),
    I('Go after your opponent', 'Attack the leading rival on stage over their position.', 'Strong when their position is unpopular. Charisma helps.', 'If you both hold the same position, it turns into a personal attack and is worth less.'),
    I('Pivot to your core message', 'Dodge and stay on message.', 'Safe and steady; better with high debate skill.', 'Never a big moment.'),
    I('Memorable one-liner', 'Swing for the fences.', 'If it lands (more likely with high charisma), it is the best answer in the game.', 'If it flops, it is one of the worst.'),
    ...(G.realMoment ? [I('Real moments', G.realMoment, '', G.realMomentHurts || '')] : []),
    I('What a win is worth', `Primary debates: the winner gains ${DEBATE_MOMENTUM.first} momentum, the runner-up ${DEBATE_MOMENTUM.second} (with 3 or more on stage) and last place ${DEBATE_MOMENTUM.last}. General debates: the winner gains up to ${GENERAL_DEBATE_MAX} points nationwide. The VP debate is always simulated and is worth up to ${VP_DEBATE_MAX} points. After every debate you see the finishing order and each campaign\'s change in momentum and polls; debates you are not in show up on the Week over card.`, '', 'Prep is used up at every debate, win or lose. Prep in the 1–2 weeks before.'),
  ]),
  S('finance', `Money rules (the real ${E.year} law)`, `Every election follows the campaign-finance rules that were really in force. Game money matches real ${E.year} dollars.`, [
    ...(E.rules?.summary || []).map(t => I('The real rule', t, '', '')),
    ...(!MATCH ? [I('No public money', `There was no federal matching money, public grant or spending limit in ${E.year}. You raise every dollar yourself, all year.`, 'No cap on what you spend.', 'Every dollar has to be raised.')] : []),
    ...(!MATCH ? [] : [I('Federal matching money (primaries)', `${G.matching} Every fundraiser in the primaries is boosted ${Math.round((E.rules.primary.matchingRate) * 100)}% by federal matching money once it starts.`, 'Fundraising goes much further once matching starts.', G.matchingHurts || '')]),
    ...(!LIMIT ? [] : [I('Primary spending limit', `You can spend at most ${money(LIMIT)} (the real ${G.spendingReal}) before your convention, counting weekly costs. You get a warning at 80%. The Team tab shows how much of it you have used.`, 'Keeps rich rivals from simply outspending you.', 'Once you hit it, you can only do free things (raise money, debate prep, switch positions) until the convention.')]),
    ...(!GRANT ? [] : [I('General-election money', `When the general election starts, your money is replaced by the public grant of ${money(GRANT)}. You cannot fundraise, and you cannot go into debt.`, 'Both nominees start equal.', 'Spend it wisely: when it is gone, only free actions are left.')]),
    ...(OPTOUT.length ? [I('Turning down the grant', `${G.grantOptOut || `${OPTOUT.map(c => c.name).join(' and ')} turned down the public grant in real life.`} A nominee who turns it down keeps their primary money and can fundraise all fall with no spending cap.`, 'If you can raise money fast, you can outspend a rival who took the grant several times over.', 'You get no grant: every dollar has to be raised, and you have to take time from campaigning to raise it.')] : []),
  ]),
  S('independent', 'Running as an independent', `Pick Independent on the start screen to run outside both parties as ${(E.independent?.candidates || []).map(c => /\(ran in \d{4}\)/.test(c.title) ? `${c.name}, a ${c.title.replace(/ \(ran in \d{4}\)/, '')} who really ran that year` : c.title.includes('(What-if)') ? `${c.name}, a real ${c.title.replace(' (What-if)', '')} who never actually ran (a what-if)` : `${c.name}, a ${c.title.replace(' (game character)', '').toLowerCase()} invented for the game`).join(' or ') || 'a candidate of your own'}, or as yourself. You skip the primaries and campaign for November all year while the parties pick their nominees.`, [
    I('Three-way races', 'Every state is a three-way race against the Democrat and the Republican (each party\'s likely nominee until their convention). Whoever gets the most votes in a state takes all its electoral votes, even with well under half.', 'A strong independent can carry states with about a third of the vote.', `Win ${WIN} or you lose: if no one reaches ${WIN}, the House picks, and the party that controls the House picks its own nominee.`),
    I('Your support', `A celebrity starts with real support everywhere (${(E.independent?.candidates || []).map(c => `${c.name} about ${Math.round(startShare(c))}%`).join(', ') || 'a celebrity about 20%'}; ${INDIE.baseShare}% for an unknown), before your difficulty's lean. It grows with momentum (+${INDIE.momentum} per point), your home state (+${INDIE.homeBonus}) and region (+${INDIE.regionBonus}), popular positions, rallies and ads (up to +${INDIE.fieldCap} in one state) and national TV addresses (up to +${INDIE.nationalCap} everywhere). Every rally also adds momentum: crowds make news.`, 'Rallies and TV ads work all year, not just in the fall.', 'It fades without work, like everyone\'s.'),
    I('How to win', `You need ${WIN} on your own, so pick about a dozen states where you are closest (the map shows them) and work them all year. Rally every week: rallies are cheap and build momentum that lifts you everywhere. Petition onto the big states' ballots early. In the fall, add TV ads in your closest states and national addresses, and prep for every debate.`, 'Momentum is your engine: a week without rallies lets it slip.', 'Spreading yourself across every state wins none of them.'),
    I('Ballot access', `You start on no ballots. Your organization gets you on more each week (smallest states first), and a petition drive ($${INDIE.petitionBase}K plus $${INDIE.petitionPerElector}K per electoral vote, 1 action) puts you on one state's ballot right away. After the deadline (${fmtDate(E.independent?.ballotDeadline || E.electionDay)}) you only get write-in votes (about ${INDIE.writeIn}%) where you are missing. The deadline is a game rule; real deadlines varied by state.`, 'Field offices pay off twice: more ballots and more support.', 'Miss a big state and you cannot win it.'),
    I('Money', `No federal matching money, no public grant and no spending limit. Your fans give online, so each fundraiser brings in ${Math.round((INDIE.fanRaise - 1) * 100)}% more than a party candidate\'s. Raise money all year, and go into debt down to your difficulty\'s limit.`, 'No cap on what you spend.', 'Every dollar has to be raised.'),
    I('Debates', `You get into the fall debates if you poll at least ${INDIE.debateGate}% nationally on debate day. A win adds ${INDIE.debateWin} points of support nationwide; a loss costs ${Math.abs(INDIE.debateLoss)}.`, 'Debates are your biggest chance to break through.', 'Fall below the line and you watch from home.'),
    I('Running mate', `About ${INDIE.vpDaysAfter} days after the second party convention, you pick a running mate. They add support in their home state.`, '', ''),
  ]),
  S('difficulty', 'Difficulty', 'Pick Easy, Normal or Hard on the start screen. History and the calendar never change; only how hard your campaign has it.', Object.values(DIFFICULTY).map(d => I(d.label,
    `${d.blurb} You start with ${Math.round(d.startMoney * 100)}% of normal money, raise ${Math.round(d.raise * 100)}% as much per fundraiser, and can go ${money(-d.debtLimit)} into debt. Rival rallies and ads are ${Math.round(d.aiPower * 100)}% as strong in the primaries and ${Math.round(d.aiGeneralPower * 100)}% as strong in the general.${d.generalEdge ? ` In November, voters lean ${Math.abs(d.generalEdge)} points ${d.generalEdge > 0 ? 'toward' : 'away from'} you.` : ''} As an independent, you get ${d.indieEdge} points of extra support everywhere.`,
    d.primaryEdge > 0 ? 'Voters lean your way a little in every state.' : d.primaryEdge < 0 ? '' : 'Nothing is tilted either way.',
    d.primaryEdge < 0 ? 'Voters lean a little against you in every state.' : ''))),
  S('events', 'Events', `Real things that happened in ${G.eventsSpan} pop up on their real dates, and you choose how to respond.`, [
    I('Choices', 'Each choice changes momentum, money, organization, or the national race.', 'A good answer can turn a bad story around.', 'Some answers trade a short-term hit for something later, or the other way around.'),
    I('Making a choice', 'Each choice lists what it helps and what it hurts: momentum, your party\'s national polls, money and organization. Choices that can trigger a later what-if event say so.', 'You know the trade before you pick.', 'The best choice for momentum is not always the best for the fall.'),
    I('What really happened', 'Real events show what the real candidates did. If you are playing that candidate, their real choice is marked "What they really did". Playing as yourself or someone else, you see what each real person did.', 'You can follow history or change it.', `History's choice was not always the smart one: ${G.historyExample}`),
    I('History before or after', 'On the start screen, or at the bottom of any event, pick whether you see what really happened before you choose or after. "After" hides it until you decide, then shows whether you matched the real candidate. The setting stays for future games.', 'After: a real test of your judgment. Before: easier to learn the history.', 'Before can tempt you to copy history; after means deciding blind.'),
    I('What-if follow-ups', 'Some choices lead to later events marked "What-if, not history".', 'Rewards smart early calls.', 'Punishes some bad ones later.'),
    I('Whose events', `Events only reach the people they were about. ${G.whoseEvents}`, '', ''),
  ]),
];
}

export function faqFor(year = YEARS[0]) {
  const E = getElection(year);
  const G = E.guide;
  return [
  ['Do I have to play every debate?', 'No. Each time you are in a debate you can play it yourself or simulate it. Playing well beats simulating; playing badly is worse.'],
  ['How do I know which debate answer is right?', 'Look at your team\'s read before the debate starts. If it is Strong, follow the marked answer. If it is Shaky, think for yourself: defend positions that are popular with this audience, and attack positions that are not.'],
  ['Is everything in the game real?', `The candidates, dates, primary calendar, delegate counts, electoral votes, staff, endorsers and most events are real ${E.year} history. Candidate ratings, state leanings, issue effects and some debates and follow-up events are game inventions; they are marked "game" or "What-if" where they appear.`],
  ['Will history repeat itself?', `No. Rivals play to win, not to replay ${E.year}. ${G.historyRepeat}`],
  ['Who should I play first?', G.whoFirst],
  ['Why did I lose a state I was winning?', 'Polls are not votes. Every contest and every state on election night has some luck in it, and rivals may have rallied or run ads there that same week.'],
  ['Why did my momentum drop?', 'Momentum fades about 10% every week on its own, and drops with losses, flip-flops and some event choices. A press secretary helps it recover.'],
  ['My actions disappeared or cost more than I expected.', 'A rally outside your current region uses 2 actions because you have to travel. If a week runs out of actions, the last ones are dropped.'],
  ['I ran out of money. What now?', 'You can keep spending into debt: down to -$200K on Normal. Watch the "After this week" line above End week. If you go past the limit you get a 3-week money crisis to recover; Raise money is free, so fundraise every action until you are back. If your campaign does fold, the end screen lets you go back one week and try again. Spend a week or two fundraising. Field offices and staff raise your weekly costs, so cut back if money is tight.'],
  ['What happens to the race after I drop out?', 'The game plays it out without you, so the end screen shows who won each nomination and the presidency.'],
  ['Can I play as myself?', 'Yes. Pick "Create your own" on the start screen: choose a name, home state, where you stand, and spread 240 skill points.'],
  ['Does the game save?', 'Yes, automatically after every week, in your phone\'s browser. Open it again and tap "Continue saved campaign." Clearing Safari\'s website data erases the save.'],
  ['How do I put it on my home screen?', 'In Safari, tap Share, then Add to Home Screen.'],
  ['How do I know I have the newest version?', `The version number is at the bottom of the start screen and on the Team tab. Tap "Check for updates" on the start screen; if a newer version is out, tap "Update now" and the game reloads with the new version. This guide is for version ${VERSION}.`],
  ['How do I turn the music or sounds off?', 'During a campaign, tap the music note or the speaker at the top of the screen, next to the ? button; a line through one means it is off. There are also Music and Sound effects buttons on the start screen, the Team tab, election night, the results screen, this guide and the bottom of every pop-up. The game remembers your choice. If you hear nothing on an iPhone, check that the silent switch on the side is off and the volume is up. Sound starts after your first tap. The victory music is "America the Beautiful"; the rest was written for the game.'],
  ['Does it work without WiFi?', 'Yes, after you have opened it once while online. The game saves a copy of itself on your phone, so it opens and plays in airplane mode. Only "Check for updates" needs a connection, and the fonts fall back to your phone\'s own.'],
  ['Which years can I play?', `${YEARS.join(', ')}. The elections from 1900 to 1952 are being added one at a time.`],
];
}

export const GUIDE = guideFor(1976); // the reference year the guide tests check
export const FAQ = faqFor();

export const GUIDE_IDS = GUIDE.map(s => s.id);

export function guideScreen(hasGame, focus = null, year = YEARS[0], sound) {
  const open = GUIDE_IDS.includes(focus) ? focus : GUIDE_IDS[0];
  const sections = guideFor(year).map(s => `<details class="card guide" id="g-${s.id}" ${s.id === open ? 'open' : ''}>
    <summary><h2>${esc(s.title)}</h2></summary>
    <p>${esc(s.intro)}</p>
    ${s.items.map(it => `<div class="gitem"><h3>${esc(it.name)}</h3><p>${esc(it.what)}</p>
      ${it.helps ? `<p class="helps"><b>Helps:</b> ${esc(it.helps)}</p>` : ''}
      ${it.hurts ? `<p class="hurts"><b>Hurts:</b> ${esc(it.hurts)}</p>` : ''}</div>`).join('')}
  </details>`).join('');
  const faq = faqFor(year).map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  return `<div class="bunting"></div>
  <header class="title"><h1 style="font-size:2.6rem">How to play</h1>
    <p>${focus ? 'Here is how that part works. Tap any other section to open it.' : 'Tap a section to open it.'}</p>
    <button data-act="guide-close">${hasGame ? 'Back to the campaign' : 'Back'}</button></header>
  <div class="sound-row">${soundButtons(sound)}</div>
  ${sections}
  <section class="card"><h2>FAQ</h2>${faq}</section>
  <section class="card" id="g-whatsnew"><h2>What's new</h2>${CHANGELOG.map(c => `<div class="gitem"><h3>Version ${esc(c.version)}</h3><p>${esc(c.notes)}</p></div>`).join('')}</section>
  <div class="pad" style="height:70px"></div>
  <button class="primary guide-float" data-act="guide-close">${hasGame ? 'Back to the campaign' : 'Back'}</button>`;
}
