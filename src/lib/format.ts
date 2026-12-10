// Small text helpers shared by components and their scripts.

// 7 → "07": the two-digit numbers of the game HUD (worlds, levels, save points…)
export const pad2 = (n: number) => String(n).padStart(2, '0');
