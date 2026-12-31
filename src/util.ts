/**
 * Does the array contain duplicate values.
 *
 * @param array - The values to check.
 * @returns true when a value occurs more than once.
 */
export const hasDuplicates = (array: (string | number)[]): boolean => new Set(array).size !== array.length;
