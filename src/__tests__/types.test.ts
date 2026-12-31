import {describe, expect, it} from 'vitest';
import {isBoolean, isDate, isFunction, isInteger, isNumber, isObject} from '../types.js';

type guardResultType = {
	isObject: boolean;
	isFunction: boolean;
	isNumber: boolean;
	isInteger: boolean;
	isBoolean: boolean;
	isDate: boolean;
};

type guardCaseType = {
	value: unknown;
	expected: guardResultType;
};

const noopFunction = (): undefined => undefined;
const arrowFunction = (): undefined => undefined;
const asyncFunction = async (): Promise<undefined> => {
	await Promise.resolve();
	return undefined;
};

const nothing = {
	isObject: false,
	isFunction: false,
	isNumber: false,
	isInteger: false,
	isBoolean: false,
	isDate: false,
};

const emptyStringCase: guardCaseType = {value: '', expected: nothing};
const stringCase: guardCaseType = {value: '4', expected: nothing};
const integerCase: guardCaseType = {value: 4, expected: {...nothing, isNumber: true, isInteger: true}};
const floatCase: guardCaseType = {value: 4.4, expected: {...nothing, isNumber: true}};
const nanCase: guardCaseType = {value: Number.NaN, expected: nothing};
const infinityCase: guardCaseType = {value: Number.POSITIVE_INFINITY, expected: nothing};
const negativeInfinityCase: guardCaseType = {value: Number.NEGATIVE_INFINITY, expected: nothing};
const trueCase: guardCaseType = {value: true, expected: {...nothing, isBoolean: true}};
const falseCase: guardCaseType = {value: false, expected: {...nothing, isBoolean: true}};
const boxedTrueCase: guardCaseType = {value: Boolean(1), expected: {...nothing, isBoolean: true}};
const boxedFalseCase: guardCaseType = {value: Boolean(0), expected: {...nothing, isBoolean: true}};
const objectCase: guardCaseType = {value: {}, expected: {...nothing, isObject: true}};
const arrayCase: guardCaseType = {value: [], expected: {...nothing, isObject: true}};
const functionCase: guardCaseType = {value: noopFunction, expected: {...nothing, isObject: true, isFunction: true}};
const arrowCase: guardCaseType = {value: arrowFunction, expected: {...nothing, isObject: true, isFunction: true}};
const asyncCase: guardCaseType = {value: asyncFunction, expected: {...nothing, isObject: true, isFunction: true}};
const dateCase: guardCaseType = {value: new Date(), expected: {...nothing, isObject: true, isDate: true}};
const undefinedCase: guardCaseType = {value: undefined, expected: nothing};
const nullCase: guardCaseType = {value: null, expected: nothing};

const cases: guardCaseType[] = [
	emptyStringCase,
	stringCase,
	integerCase,
	floatCase,
	nanCase,
	infinityCase,
	negativeInfinityCase,
	trueCase,
	falseCase,
	boxedTrueCase,
	boxedFalseCase,
	objectCase,
	arrayCase,
	functionCase,
	arrowCase,
	asyncCase,
	dateCase,
	undefinedCase,
	nullCase,
];

const expectedResults = (property: keyof guardResultType): boolean[] => cases.map((testCase) => testCase.expected[property]);

describe('types', () => {
	it('isObject', () => {
		expect.hasAssertions();
		expect(cases.map((testCase) => isObject(testCase.value))).toStrictEqual(expectedResults('isObject'));
	});

	it('isFunction', () => {
		expect.hasAssertions();
		expect(cases.map((testCase) => isFunction(testCase.value))).toStrictEqual(expectedResults('isFunction'));
	});

	it('isNumber', () => {
		expect.hasAssertions();
		expect(cases.map((testCase) => isNumber(testCase.value))).toStrictEqual(expectedResults('isNumber'));
	});

	it('isInteger', () => {
		expect.hasAssertions();
		expect(cases.map((testCase) => isInteger(testCase.value))).toStrictEqual(expectedResults('isInteger'));
	});

	it('isBoolean', () => {
		expect.hasAssertions();
		expect(cases.map((testCase) => isBoolean(testCase.value))).toStrictEqual(expectedResults('isBoolean'));
	});

	it('isDate', () => {
		expect.hasAssertions();
		expect(cases.map((testCase) => isDate(testCase.value))).toStrictEqual(expectedResults('isDate'));
	});
});
