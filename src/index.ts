import { parseFortunes } from "./parser";
import { defaultFortunes } from "./data/fortunes";

export interface FortuneOptions {
  short?: boolean; // <= 160 chars (like `fortune -s`)
  long?: boolean; // > 160 chars (like `fortune -l`)
}

// Cache parsed fortunes to avoid re-parsing on every call
let cachedFortunes: string[] | null = null;

function getCachedFortunes(): string[] {
  if (!cachedFortunes) {
    cachedFortunes = parseFortunes(defaultFortunes);
  }
  return cachedFortunes;
}

/**
 * Get a random fortune
 */
export function fortune(options: FortuneOptions = {}): string {
  // Validate options
  if (options.short && options.long) {
    throw new Error("Cannot specify both short and long options");
  }

  const { short = false, long = false } = options;
  let availableFortunes = getCachedFortunes();

  // Filter fortunes based on length requirements
  if (short) {
    availableFortunes = availableFortunes.filter((f) => f.length <= 160);
  } else if (long) {
    availableFortunes = availableFortunes.filter((f) => f.length > 160);
  }

  // Handle empty results
  if (availableFortunes.length === 0) {
    const criteria = short
      ? "short (≤160 chars)"
      : long
        ? "long (>160 chars)"
        : "any";
    throw new Error(`No fortunes found matching criteria: ${criteria}`);
  }

  // Get random fortune
  const randomIndex = Math.floor(Math.random() * availableFortunes.length);
  return availableFortunes[randomIndex];
}

/**
 * Clear the fortune cache (useful for testing or if fortune data changes)
 */
export function clearCache(): void {
  cachedFortunes = null;
}

/**
 * Get statistics about available fortunes
 */
export function getStats(): { total: number; short: number; long: number } {
  const fortunes = getCachedFortunes();
  const shortFortunes = fortunes.filter((f) => f.length <= 160);
  const longFortunes = fortunes.filter((f) => f.length > 160);

  return {
    total: fortunes.length,
    short: shortFortunes.length,
    long: longFortunes.length,
  };
}

export default { fortune, clearCache, getStats };
