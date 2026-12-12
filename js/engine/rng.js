// Seeded RNG (mulberry32). rng(seed) or rng(_, savedState) to resume.
export function rng(seed, resumeState) {
  let t = resumeState !== undefined ? resumeState >>> 0 : (seed >>> 0) ^ 0x9e3779b9;
  const next = () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let x = t;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  next.getState = () => t;
  return next;
}

// Roughly normal noise, mean 0, sd ~1.
export function gauss(rand) {
  return (rand() + rand() + rand() + rand() - 2) * 1.73;
}
