/**
 * Ensures a boolean invariant holds at runtime; throws a descriptive error if violated.
 */
export function assertCondition(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(`Invariant failed: ${message}`);
  }
}

/**
 * Validates that a string value is non-empty after trimming.
 */
export function assertNonEmptyString(value: string, fieldName: string): string {
  assertCondition(typeof value === 'string', `${fieldName} must be a string`);
  const trimmed = value.trim();
  assertCondition(trimmed.length > 0, `${fieldName} must not be empty`);
  return trimmed;
}
