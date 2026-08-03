export type ClassValue = string | false | null | undefined;

/** Joins truthy class names — the whole of `clsx` that this app actually needs. */
export function cx(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ');
}
