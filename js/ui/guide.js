// How to Play guide and FAQ. Numbers here match the engine; update both together.
import { esc } from './common.js';

const S = (title, intro, items = []) => ({ title, intro, items });
const I = (name, what, helps, hurts) => ({ name, what, helps, hurts });

export const GUIDE = [
  S('How a week works', 'Every turn is one week of the campaign. You get 3 actions a week, then tap End week.', [
    I('Planning', 'Tap round buttons or states to queue up to 3 actions. They show in the tray at the bottom. Tap a queued action to take it back.', 'You can change your mind freely until you end the week.', 'Unused actions are wasted.'),
    I('End week', 'Your actions happen, every rival takes theirs, the calendar moves 7 days, and anything dated that week happens: primaries, debates, events, conventions.', 'A "Week over" card shows how you and your rivals moved.', 'Some weeks stop for a decision (an event, a convention floor fight, a VP pick) before you can go on.'),
    I('Weekly costs', 'Every week your campaign pays for its organization and its senior staff.', '', 'Bigger organizations and more staff cost more each week, even if you do nothing.'),
  ]),
  S('Actions', 'What each button does.', [
    I('Raise money', 'Fundraise. About $60K plus 3× your fundraising skill, more with endorsements, a finance chair, or as a nominee.', 'Money pays for everything else. One fundraiser a week usually covers your weekly costs.', 'Uses an action you could spend campaigning.'),
    I('Hold a rally (tap a state)', '$15K. Raises your support in that one state. Charisma makes rallies stronger; a field organizer adds 25%.', 'The cheapest way to win a specific state.', 'You have to be there: a rally outside your current region costs an extra action to travel. Rally support fades about 15% a week.'),
    I('Run TV ads (tap a state)', '$150K. Raises your support in a state without traveling. An ad maker adds 30%.', 'Reach any state from anywhere, good for big or far-off states.', 'Expensive, and ads fade fast (about 30% a week).'),
    I('Debate prep', 'Free. Adds 15 prep points (max 45), used up at your next debate.', 'Prep plus debate skill decides who wins a debate.', 'Only worth it in the 1–2 weeks before a debate. Prep is spent at the debate whether you win or not.'),
    I('Field offices', '$120K. Raises your organization by 3.', 'Organization helps you in every state at once.', 'A bigger organization also raises your weekly costs.'),
    I('Hire staff', '$200K plus $15K a week. One person per job (see Staff).', 'Each role gives a lasting bonus.', 'Wages add up; you can only hire people no one else has.'),
    I('Endorsements', '$10K a try. Ask a real party figure for their backing (see Endorsements).', 'A win gives momentum and a lasting boost in their region.', 'It is a chance, not a promise. Asking someone already taken does nothing.'),
    I('Speeches & issues', 'Give a speech ($20K) or switch a position (see Issues).', 'Puts your strongest issue front and center.', 'A speech on an unpopular stance hurts you just as much.'),
    I('Drop out (Team tab)', 'Ends your campaign.', '', 'Game over for this run.'),
  ]),
  S('The map and travel', 'Tap any state to see your standing there and to rally or run ads.', [
    I('Primary map', 'States your party has voted in show the winner\'s color. States still to vote are tinted by who leads there, with delegates printed on them. Use the Democrats / Republicans buttons to see either race.', 'Shows where to fight next.', ''),
    I('General-election map', 'States are shaded blue or red by how safe they are: dark is safe, pale is close. The number is electoral votes.', 'Pale states are where your money and time count most.', ''),
    I('Travel', 'Your dot shows where you are. The country is split into Northeast, South, Midwest and West. Rallies in your current region cost 1 action; anywhere else costs 2 (one to fly there).', 'Planning a regional swing saves actions.', 'Zig-zagging across the country wastes your week.'),
    I('Small states', 'Vermont, New Hampshire, Massachusetts, Rhode Island, Connecticut, New Jersey, Delaware, Maryland and D.C. are the labels on the right edge of the map.', '', ''),
  ]),
  S('Polls, momentum and money', 'The numbers that decide votes.', [
    I('What makes you strong in a state', 'Charisma, organization, momentum, endorsements, your rallies and ads there, your home state (big bonus) and home region (small bonus), how close your views are to your party\'s voters there, and how your issue positions play in that region. Presidents running for re-election get a sizable edge in their own primary.', '', ''),
    I('Momentum', 'Winning contests builds it; losing drains it. Early wins (Iowa, New Hampshire) count double. It fades about 10% a week.', 'Momentum lifts you everywhere at once.', 'Flip-flops, gaffes and losses take it away.'),
    I('Money and debt', 'You can run up to $200K in debt.', 'Debt lets you push hard before a big state.', 'Below -$200K your campaign folds and the game ends.'),
  ]),
  S('Issues and speeches', 'Six real issues from 1976. Each position plays differently with your party\'s voters, with general-election voters, and by region.', [
    I('Your positions', 'Real candidates start with their real 1976 stands. Custom candidates start with the stand closest to their views.', 'A good fit lifts you in the regions that care about that issue.', 'A bad fit drags you down there.'),
    I('Give a speech', 'Doubles the effect of one position for 3 weeks.', 'Huge in a region where your position is popular.', 'Doubles the damage if your position is unpopular there.'),
    I('Switch a position', 'Free and silent before Iowa votes.', 'Fix a bad fit early.', 'After the first contest it costs 3 momentum and the press calls it a flip-flop.'),
    I('Pollster', 'Having a pollster on staff makes all your positions land 25% harder.', '', 'Also makes bad positions hurt 25% more.'),
  ]),
  S('Staff', 'Real 1976 operatives start on the campaigns they worked for. When a campaign folds, its people become free to hire. Some made-up hires (marked "game") are always available.', [
    I('Campaign manager', 'Organization +10 when hired.', 'Stronger everywhere.', 'Also raises weekly organization costs.'),
    I('Press secretary', 'Bad momentum fades faster.', 'Recover from losses and scandals sooner.', ''),
    I('Pollster', 'Issue positions land 25% harder.', 'Great with popular positions.', 'Bad positions hurt more too.'),
    I('Ad maker', 'TV ads 30% stronger.', '', ''),
    I('Field organizer', 'Rallies 25% stronger.', '', ''),
    I('Finance chair', 'Fundraising 25% better.', '', ''),
  ]),
  S('Endorsements', 'Real party figures. Each one shows who they really backed in 1976, but here anyone can win them.', [
    I('Your odds', 'Better with high charisma, momentum and polls, and with views close to theirs.', 'A win adds momentum equal to their weight and a lasting boost in their home region, in the primaries and (half as much) in November.', 'Rivals ask too. Once someone endorses, they are off the board.'),
  ]),
  S('Primaries and delegates', 'Every state votes on its real 1976 date. Win delegates; reach the number needed at the convention.', [
    I('How delegates are split', 'Most contests are proportional: anyone with 15% or more splits the delegates by vote share. The 1976 Republican primary in California was winner-take-all.', 'Second place still earns delegates.', 'Under 15% earns nothing.'),
    I('Dropouts', 'Rivals quit when they run out of money or fall too far behind. Their staff become free and their delegates wait for the convention.', 'A thinner field means more votes for you.', ''),
    I('Late entrants', 'Jerry Brown and Frank Church joined the real race in March 1976, and they enter on those dates here.', '', 'New rivals can split your vote late.'),
    I('Debates (primary)', 'Candidate forums (marked "game" because they are not specific historical debates).', 'Winning gives momentum.', 'Finishing last costs momentum.'),
  ]),
  S('Conventions', 'Democrats meet July 12, Republicans August 16.', [
    I('Clear winner', 'If someone has a majority of delegates, they are nominated on the first ballot.', '', 'If that is a rival with a big lead, your run ends.'),
    I('Floor fight', 'If nobody has a majority, or a rival\'s majority is razor-thin, you get 3 rounds before the roll call.', 'Your chance to steal a nomination you didn\'t win in the primaries.', 'The leading rival works the floor too.'),
    I('Court delegates ($300K)', 'Work one candidate\'s delegation.', 'Released delegates (from candidates who dropped out) are easy to win, especially if your views are close.', 'Delegates pledged to an active rival barely move.'),
    I('Offer the VP slot', 'One time only. If they accept, most of their delegates come with them and they become your running mate.', 'Can swing the whole convention.', 'They may say no, especially if they are ahead of you or far from your views.'),
    I('Rules fight', 'A gamble against the front-runner.', 'Win: you pull some of the leader\'s delegates.', 'Lose: some of yours defect to the leader.'),
    I('Later ballots', 'If no one wins the first roll call, the last-place candidate drops each ballot and their delegates go mostly to the candidate closest to their views.', '', ''),
    I('Running mate', 'Choose from your party\'s real 1976 shortlist.', 'Their home state shifts about 4 points your way, and they represent you in the VP debate.', 'A weak debater can lose the VP debate.'),
  ]),
  S('General election', 'Both nominees get an equal $3M of public money, like the real 1976 rules. Win 270 electoral votes.', [
    I('What moves a state', 'How the state usually votes, your home state (big) and region (small, bigger in the South), your running mate\'s home state, charisma, being more moderate than your opponent, momentum, your rallies and ads there (capped so you can\'t buy a state forever), issue positions, endorsement boosts, and national swings from debates and events.', '', ''),
    I('Debates', 'Three presidential debates and one VP debate on their real dates.', 'A clear win moves the whole country up to 2 points (VP debate up to 1).', 'So can a clear loss. Prep in the weeks before.'),
    I('Eugene McCarthy', 'Ran as an independent in 1976 and took about 1% nationally, more in his home state of Minnesota.', '', 'He mostly pulls votes from the Democrat, and more if the Democratic nominee is a centrist.'),
    I('Election night', 'States are called hour by hour as polls close (times approximate). States within 2 points stay "too close to call" until late.', '', 'A 269–269 tie goes to the House, where Democrats held the majority.'),
  ]),
  S('Events', 'Real things that happened in 1975–76 pop up on their real dates, and you choose how to respond.', [
    I('Choices', 'Each choice changes momentum, money, organization, or the national race.', 'A good answer can turn a bad story around.', 'Some answers trade a short-term hit for something later, or the other way around.'),
    I('What-if follow-ups', 'Some choices lead to later events marked "What-if, not history".', 'Rewards smart early calls.', 'Punishes some bad ones later.'),
    I('Whose events', 'Events only reach the people they were about. Play as Ford and you face the pardon question; play as Udall and you won\'t.', '', ''),
  ]),
];

export const FAQ = [
  ['Is everything in the game real?', 'The candidates, dates, primary calendar, delegate counts, electoral votes, staff, endorsers and most events are real 1976 history. Candidate ratings, state leanings, issue effects and some debates and follow-up events are game inventions; they are marked "game" or "What-if" where they appear.'],
  ['Will history repeat itself?', 'No. Rivals play to win, not to replay 1976. Reagan can beat Ford, Udall can win the Democratic nomination, and states can flip.'],
  ['Who should I play first?', 'Jimmy Carter is a good start: strong organization and a Southern base. Ford has the presidency on his side. Reagan has charisma and the conservative wing. Long shots like Fred Harris or a custom candidate are a real challenge.'],
  ['Why did I lose a state I was winning?', 'Polls are not votes. Every contest and every state on election night has some luck in it, and rivals may have rallied or run ads there that same week.'],
  ['Why did my momentum drop?', 'Momentum fades about 10% every week on its own, and drops with losses, flip-flops and some event choices. A press secretary helps it recover.'],
  ['My actions disappeared or cost more than I expected.', 'A rally outside your current region uses 2 actions because you have to travel. If a week runs out of actions, the last ones are dropped.'],
  ['I ran out of money. What now?', 'You can go $200K into debt. Spend a week or two fundraising. Field offices and staff raise your weekly costs, so cut back if money is tight.'],
  ['Can I play as myself?', 'Yes. Pick "Create your own" on the start screen: choose a name, home state, where you stand, and spread 240 skill points.'],
  ['Does the game save?', 'Yes, automatically after every week, in your phone\'s browser. Open it again and tap "Continue saved campaign." Clearing Safari\'s website data erases the save.'],
  ['How do I put it on my home screen?', 'In Safari, tap Share, then Add to Home Screen.'],
  ['Which years can I play?', '1976 for now. Other years from 1972 to 2024 are planned.'],
];

export function guideScreen(hasGame) {
  const sections = GUIDE.map((s, i) => `<details class="card guide" ${i === 0 ? 'open' : ''}>
    <summary><h2>${esc(s.title)}</h2></summary>
    <p>${esc(s.intro)}</p>
    ${s.items.map(it => `<div class="gitem"><h3>${esc(it.name)}</h3><p>${esc(it.what)}</p>
      ${it.helps ? `<p class="helps"><b>Helps:</b> ${esc(it.helps)}</p>` : ''}
      ${it.hurts ? `<p class="hurts"><b>Hurts:</b> ${esc(it.hurts)}</p>` : ''}</div>`).join('')}
  </details>`).join('');
  const faq = FAQ.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
  return `<div class="bunting"></div>
  <header class="title"><h1 style="font-size:2.6rem">How to play</h1>
    <p>Tap a section to open it.</p>
    <button data-act="guide-close">${hasGame ? 'Back to the campaign' : 'Back'}</button></header>
  ${sections}
  <section class="card"><h2>FAQ</h2>${faq}</section>
  <div class="pad"><button class="primary" style="width:100%" data-act="guide-close">${hasGame ? 'Back to the campaign' : 'Back'}</button></div>`;
}
