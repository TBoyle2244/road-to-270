// Difficulty levels. Only the player's side and the rivals' strength change; history stays the same.
export const DIFFICULTY = {
  easy: { label: 'Easy', blurb: 'More money, voters give you the benefit of the doubt, rivals campaign less effectively.',
    startMoney: 1.5, raise: 1.25, aiPower: 0.8, debtLimit: -400, primaryEdge: 4, generalEdge: 1.5 },
  normal: { label: 'Normal', blurb: 'A fair fight, close to how 1976 really played out.',
    startMoney: 1, raise: 1, aiPower: 1, debtLimit: -200, primaryEdge: 0, generalEdge: 0 },
  hard: { label: 'Hard', blurb: 'Tight money, skeptical voters, and sharper rivals.',
    startMoney: 0.8, raise: 0.9, aiPower: 1.15, debtLimit: -100, primaryEdge: -3, generalEdge: -1 },
};

export const diff = state => DIFFICULTY[state?.difficulty] || DIFFICULTY.normal;
