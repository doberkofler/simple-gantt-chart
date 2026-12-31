const objectToString = (value: unknown): string => Object.prototype.toString.call(value);

/**
 * Is the given value a plain "object" (not null or a function)
 *
 * @param value - The value to be checked
 * @returns returns true if the value matches the type
 */
export const isObject = (value: unknown): boolean => {
	const type = typeof value;
	return value !== null && (type === 'object' || type === 'function');
};

/**
 * Is the given value a function
 *
 * @param value - The value to be checked
 * @returns returns true if the value matches the type
 */
export const isFunction = (value: unknown): value is (...args: never[]) => unknown => typeof value === 'function';

/**
 * Is the given value a number
 *
 * @param value - The value to be checked
 * @returns returns true if the value matches the type
 */
export const isNumber = (value: unknown): value is number => typeof value === 'number' && !Number.isNaN(value) && Number.isFinite(value);

/**
 * Is the given value an integer
 *
 * @param value - The value to be checked
 * @returns returns true if the value matches the type
 */
export const isInteger = (value: unknown): value is number => isNumber(value) && Number.isInteger(value);

/**
 * Is the given value a boolean
 *
 * @param value - The value to be checked
 * @returns returns true if the value matches the type
 */
export const isBoolean = (value: unknown): value is boolean => value === true || value === false || objectToString(value) === '[object Boolean]';

/**
 * Is the given value a Date
 *
 * @param value - The value to be checked
 * @returns returns true if the value matches the type
 */
export const isDate = (value: unknown): value is Date => objectToString(value) === '[object Date]';
