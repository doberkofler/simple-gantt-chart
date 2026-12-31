import {describe, expect, it} from 'vitest';
import {createElement, getClientRect, getElementByClassName} from '../dom/dom.js';

describe('getElementByClassName', () => {
	it('should find an element by class name', () => {
		expect.hasAssertions();

		document.body.innerHTML = '<div class="big">text</div>';
		expect(getElementByClassName('big').innerHTML).toBe('text');

		expect(() => getElementByClassName('small')).toThrow('The selector "small" returns 0 instead of 1 element');
	});
});

describe('getClientRect', () => {
	it('should return the client rectangle', () => {
		expect.hasAssertions();

		document.body.innerHTML = '<div class="big"><br><br><br></div>';

		const element = getElementByClassName('big') as HTMLElement;

		expect(getClientRect(element)).toStrictEqual({
			y: 0,
			x: 0,
			width: 0,
			height: 0,
			right: 0,
			bottom: 0,
		});
	});
});

describe('createElement', () => {
	it('should create an element in the DOM', () => {
		expect.hasAssertions();

		createElement(document.body, 'div');

		createElement(document.body, 'div', {classes: 'big', styles: {color: 'red'}, content: 'text', attributes: {id: '1'}});
		expect(document.querySelector('[id="1"]')).not.toBeNull();

		createElement(document.body, 'div', {classes: ['big', 'small'], styles: {color: 'red'}, content: 'text', attributes: {id: '2'}});
		expect(document.querySelector('[id="2"]')).not.toBeNull();

		expect(() => createElement(document.body, 'div', {classes: 'big', styles: {}, content: 'text', attributes: {class: 'big'}})).toThrow(
			'The parameter "attributes" cannot contain a "class" or "style" attribute',
		);
		expect(() => createElement(document.body, 'div', {classes: 'big', styles: {}, content: 'text', attributes: {style: 'big'}})).toThrow(
			'The parameter "attributes" cannot contain a "class" or "style" attribute',
		);
	});
});
