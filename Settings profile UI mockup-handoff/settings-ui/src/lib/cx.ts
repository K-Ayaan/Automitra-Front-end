/** Joins truthy class names. Keeps CSS-module composition readable at call sites. */
export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}
