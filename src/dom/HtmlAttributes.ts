export type attributesType = Record<string, string | number>;

const appendValue = (oldValue: string, value: string): string => {
	let newValue = oldValue;

	if (value.length > 0) {
		newValue += (newValue.length > 0 ? ' ' : '') + value;
	}

	return newValue;
};

/**
 * Abstraction of the HTML attributes in a tag
 */
export class HtmlAttributes {
	readonly #attributes: Record<string, string>;

	/**
	 * Constructor.
	 *
	 * @param attributes - An object where each property represents an attribute.
	 * @example const attributes = new HtmlAttributes({id: 4711, class: 'myClass'});
	 */
	public constructor(attributes: HtmlAttributes | attributesType = {}) {
		if (attributes instanceof HtmlAttributes) {
			this.#attributes = {...attributes.#attributes};
		} else {
			this.#attributes = {};
			for (const [attribute, value] of Object.entries(attributes)) {
				const name = attribute.toLowerCase();

				if (typeof value !== 'string' && typeof value !== 'number') {
					throw new TypeError(`Invalid type of value in attribute "${attribute}"`);
				}
				if (Object.hasOwn(this.#attributes, name)) {
					throw new TypeError(`Duplicate attribute "${attribute}"`);
				}

				this.#attributes[name] = value.toString();
			}
		}
	}

	/**
	 * Get attribute.
	 *
	 * @param name - The attribute name.
	 * @returns the attribute value or null if not found.
	 */
	public getAttribute(name: string): string | null {
		return this.#attributes[name.toLowerCase()] ?? null;
	}

	/**
	 * Set attribute.
	 *
	 * @param name - The attribute name.
	 * @param value - The attribute value.
	 */
	public setAttribute(name: string, value: string | number): void {
		this.#attributes[name.toLowerCase()] = value.toString();
	}

	/**
	 * Is the given attribute in the current list of attributes.
	 *
	 * @param name - The attribute name.
	 * @returns true if attribute is found or else false.
	 */
	public hasAttribute(name: string): boolean {
		return this.getAttribute(name) !== null;
	}

	/**
	 * Add a new value to the attribute if not yet there.
	 *
	 * @param name - The attribute name.
	 * @param value - The attribute value.
	 */
	public pushValue(name: string, value: string | number): void {
		const valueAsString = value.toString();
		if (valueAsString.length === 0 || this.hasValue(name, valueAsString)) {
			return;
		}

		const attribute = this.getAttribute(name);
		this.setAttribute(name, appendValue(attribute ?? '', valueAsString));
	}

	/**
	 * Does the attribute contain the given value.
	 *
	 * @param name - The attribute name.
	 * @param value - The value to search for.
	 * @returns true if the value is found or else false.
	 */
	public hasValue(name: string, value: string | number): boolean {
		const oldValue = this.getAttribute(name);
		if (oldValue === null || oldValue.length === 0) {
			return false;
		}

		return oldValue.split(' ').includes(value.toString());
	}

	/**
	 * Convert the attributes to a string that can be used in markup.
	 *
	 * @returns a string representation of all attributes.
	 */
	public toString(): string {
		const attributes: string[] = [];
		for (const [key, value] of Object.entries(this.#attributes)) {
			attributes.push(`${key}="${value}"`);
		}

		return attributes.join(' ');
	}

	/**
	 * Apply the attributes to an existing DOM Element.
	 *
	 * @param element - The DOM element.
	 */
	public applyAttributes(element: HTMLElement): void {
		for (const [key, value] of Object.entries(this.#attributes)) {
			element.setAttribute(key, value);
		}
	}
}
