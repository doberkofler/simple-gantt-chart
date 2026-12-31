import {HtmlAttributes, type attributesType} from './HtmlAttributes.js';
import {HtmlStyle, type stylesType} from './HtmlStyle.js';

const getAttributes = (attributes?: HtmlAttributes | attributesType): string => {
	if (attributes instanceof HtmlAttributes) {
		return attributes.toString();
	} else if (typeof attributes === 'object') {
		const htmlAttributes = new HtmlAttributes(attributes);
		return htmlAttributes.toString();
	}
	return '';
};

/**
 * Create the markup for a tag.
 *
 * @param tag - The tag.
 * @param attributes - The optional attributes.
 * @returns the html markup.
 * @example const html = getOpenTag('p', {id: 'id'});
 */
export const getOpenTag = (tag: string, attributes?: HtmlAttributes | attributesType): string => {
	const attr = getAttributes(attributes);

	return `<${tag}${attr.length > 0 ? ` ${attr}` : ''}>`;
};

/**
 * Create the markup to open a div container.
 *
 * @param classes - The string in the class attribute.
 * @param styles - The styles in the style attribute.
 * @param attributes - The optional attributes.
 * @returns the html markup.
 * @example const html = getContainerOpen('cell', {width: 0}, {id: 'id'});
 */
export const getContainerOpen = (classes: string | string[], styles: HtmlStyle | stylesType = {}, attributes: HtmlAttributes | attributesType = {}): string => {
	const htmlAttributes = new HtmlAttributes(attributes);
	const htmlStyle = new HtmlStyle(styles).toString();

	if (htmlAttributes.hasAttribute('class') || htmlAttributes.hasAttribute('style')) {
		throw new Error('The parameter "attributes" cannot contain a "class" or "style" attribute');
	}

	if (typeof classes === 'string') {
		htmlAttributes.setAttribute('class', classes);
	} else if (classes.length > 0) {
		htmlAttributes.setAttribute('class', classes.join(' '));
	}

	if (htmlStyle.length > 0) {
		htmlAttributes.setAttribute('style', htmlStyle);
	}

	return getOpenTag('div', htmlAttributes);
};

/**
 * Create the markup for a div container.
 *
 * @param classes - The string in the class attribute.
 * @param styles - The styles in the style attribute.
 * @param content - The content of the div.
 * @param attributes - The optional attributes.
 * @returns the html markup.
 * @example const html = getContainer('cell', {width: 0}, 'hello world', {id: 'id'});
 */
export const getContainer = (
	classes: string | string[],
	styles: HtmlStyle | stylesType = {},
	content = '',
	attributes: HtmlAttributes | attributesType = {},
): string => `${getContainerOpen(classes, styles, attributes) + content}</div>`;
