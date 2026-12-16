/** Pauza înaintea încercării cu numărul `n` (de la 1): 1 s, 2 s, 4 s … cel mult 60 s. */
export const backoffMs = (n: number) => Math.min(60_000, 1000 * 2 ** Math.max(0, n - 1));
