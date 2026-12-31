import {HtmlAttributes, type attributesType} from './HtmlAttributes.js';
import {HtmlStyle, type stylesType} from './HtmlStyle.js';

export type completeRectType = {
	y: number;
	x: number;
	width: number;
	height: number;
	right: number;
	bottom: number;
};

export type createElementOptions = {
	classes?: string | string[];
	styles?: HtmlStyle | stylesType;
	content?: string;
	attributes?: HtmlAttributes | attributesType;
};

/**
 * Find exactly one element by class name.
 *
 * @param className - The class name to find.
 * @returns the matching element.
 */
export const getElementByClassName = (className: string): Element => {
	const elements = document.querySelectorAll(`.${className}`);
	const [element] = elements;
	if (elements.length !== 1 || element === undefined) {
		throw new Error(`The selector "${className}" returns ${elements.length} instead of 1 element`);
	}

	return element;
};

/**
 * Read the client rectangle of an element in document coordinates.
 *
 * @param element - The element to measure.
 * @returns the element rectangle.
 */
export const getClientRect = (element: HTMLElement): completeRectType => {
	const box = element.getBoundingClientRect();
	const scrollTop = window.scrollY;
	const scrollLeft = window.scrollX;

	return {
		y: Math.round(box.top + scrollTop),
		x: Math.round(box.left + scrollLeft),
		width: Math.round(element.offsetWidth),
		height: Math.round(element.offsetHeight),
		right: Math.round(document.body.offsetWidth - box.right),
		bottom: Math.round(document.body.offsetHeight - box.bottom),
	};
};

/**
 * Create a new DOM element container.
 *
 * @param container - The parent node.
 * @param tag - The tag name.
 * @param options - The optional element classes, styles, content and attributes.
 * @returns the created html element.
 * @example const element = createElement(document, 'div', {classes: 'cell', styles: {width: 0}, content: 'hello world', attributes: {id: 'id'}});
 */
export const createElement = (container: ParentNode, tag: string, options: createElementOptions = {}): HTMLElement => {
	const {classes = [], styles = {}, content = '', attributes = {}} = options;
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

	// create the tag
	const element = document.createElement(tag);
	htmlAttributes.applyAttributes(element);

	if (content.length > 0) {
		element.innerHTML = content;
	}

	container.append(element);
	return element;
};
