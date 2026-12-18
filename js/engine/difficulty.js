// Difficulty levels. Only the player's side and the rivals' strength change; history stays the same.
export const DIFFICULTY = {
  easy: { label: 'Easy', blurb: 'More money, voters give you the benefit of the doubt, rivals campaign less effectively.',
    startMoney: 1.5, raise: 1.25, aiPower: 0.8, aiGeneralPower: 0.9, debtLimit: -400, primaryEdge: 4, generalEdge: 1.5, indieEdge: 7 },
  normal: { label: 'Normal', blurb: 'A real fight. The real race was close, and a good campaign wins narrowly.',
    startMoney: 1, raise: 1, aiPower: 1, aiGeneralPower: 1.25, debtLimit: -200, primaryEdge: 0, generalEdge: -1.5, indieEdge: 4 },
  hard: { label: 'Hard', blurb: 'Tight money, skeptical voters, and sharper rivals.',
    startMoney: 0.8, raise: 0.9, aiPower: 1.15, aiGeneralPower: 1.45, debtLimit: -100, primaryEdge: -3, generalEdge: -3, indieEdge: 2 },
};

export const diff = state => DIFFICULTY[state?.difficulty] || DIFFICULTY.normal;
