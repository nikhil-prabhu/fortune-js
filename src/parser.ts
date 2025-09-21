/**
 * Parser for fortune files.
 */
export function parseFortunes(content: string): string[] {
  return content
    .split('%')
    .map(fortune => fortune.trim())
    .filter(fortune => fortune.length > 0);
}
