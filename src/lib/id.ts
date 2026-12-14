/**
 * Génère un id numérique unique, sans collision avec `existing`.
 * Combine timestamp ms × 1000 + random [0..999] : reste < Number.MAX_SAFE_INTEGER
 * jusqu'en ~2255. Retry si collision (probabilité < 0.1 % par ms).
 */
export function generateId(existing?: Set<number>): number {
  let id: number;
  let attempts = 0;
  do {
    id = Date.now() * 1000 + Math.floor(Math.random() * 1000);
    attempts++;
  } while (existing?.has(id) && attempts < 10);
  if (existing?.has(id)) {
    // Fallback rarissime : aléatoire sur une plage étendue
    id = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
  }
  return id;
}
