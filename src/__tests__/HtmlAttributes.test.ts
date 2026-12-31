import {describe, expect, it} from 'vitest';
import {HtmlAttributes, type attributesType} from '../dom/HtmlAttributes.js';

describe('the class HtmlAttributes', () => {
	it('should have a default constructor', () => {
		expect.hasAssertions();

		const htmlAttributes = new HtmlAttributes();
		expect(htmlAttributes.hasAttribute('class')).toBe(false);
		expect(htmlAttributes.getAttribute('class')).toBeNull();
		expect(htmlAttributes.toString()).toBe('');
	});

	it('should have a custom constructor', () => {
		expect.hasAssertions();

		const htmlAttributes = new HtmlAttributes({class: 'big'});
		expect(htmlAttributes.hasAttribute('class')).toBe(true);
		expect(htmlAttributes.getAttribute('class')).toBe('big');
		expect(htmlAttributes.toString()).toBe('class="big"');

		expect(() => new HtmlAttributes({class: true} as unknown as attributesType)).toThrow('Invalid type of value in attribute "class"');
		expect(() => new HtmlAttributes({class: 'big', Class: 'big'})).toThrow('Duplicate attribute "Class"');
	});

	it('should have a copy constructor', () => {
		expect.hasAssertions();

		const htmlAttributes = new HtmlAttributes(new HtmlAttributes({class: 'big'}));
		expect(htmlAttributes.hasAttribute('class')).toBe(true);
		expect(htmlAttributes.getAttribute('class')).toBe('big');
		expect(htmlAttributes.toString()).toBe('class="big"');
	});

	it('should have have a method setComponent', () => {
		expect.hasAssertions();

		const htmlAttributes = new HtmlAttributes({class: 'big'});
		expect(htmlAttributes.hasAttribute('class')).toBe(true);
		expect(htmlAttributes.getAttribute('class')).toBe('big');
		expect(htmlAttributes.toString()).toBe('class="big"');

		htmlAttributes.setAttribute('class', 'small');
		expect(htmlAttributes.hasAttribute('class')).toBe(true);
		expect(htmlAttributes.getAttribute('class')).toBe('small');
		expect(htmlAttributes.toString()).toBe('class="small"');

		htmlAttributes.setAttribute('id', 1);
		expect(htmlAttributes.hasAttribute('class')).toBe(true);
		expect(htmlAttributes.getAttribute('class')).toBe('small');
		expect(htmlAttributes.hasAttribute('id')).toBe(true);
		expect(htmlAttributes.getAttribute('id')).toBe('1');
		expect(htmlAttributes.toString()).toBe('class="small" id="1"');
	});

	it('should have have a pushValue method', () => {
		expect.hasAssertions();

		const htmlAttributes = new HtmlAttributes({class: 'big'});
		htmlAttributes.pushValue('class', 'small');
		htmlAttributes.pushValue('class', 'small');
		expect(htmlAttributes.hasValue('id', '1')).toBe(false);
		expect(htmlAttributes.hasValue('class', 'medium')).toBe(false);
		expect(htmlAttributes.hasValue('class', 'big')).toBe(true);
		expect(htmlAttributes.hasValue('class', 'small')).toBe(true);
		expect(htmlAttributes.toString()).toBe('class="big small"');
	});
});
