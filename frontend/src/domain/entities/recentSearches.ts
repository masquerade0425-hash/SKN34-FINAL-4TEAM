/** Recent search terms in most-recent-first order, including values restored from browser storage. */
export function normalizeRecentSearches(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  const terms = value.flatMap((term: unknown) => typeof term === 'string' && term.trim() ? [term.trim()] : [])
  return [...new Set(terms)].slice(0, 5)
}
