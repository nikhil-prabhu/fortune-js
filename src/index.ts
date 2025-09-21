import { parseFortunes } from './parser';
import { defaultFortunes } from './data/fortunes';

/**
 * Get a random fortune
 */
export function fortune(): string {
  const fortunes = parseFortunes(defaultFortunes);
  const randomIndex = Math.floor(Math.random() * fortunes.length);

  return fortunes[randomIndex];
}

export default { fortune };
