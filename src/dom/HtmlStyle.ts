export type stylesType = Record<string, string | number>;

/**
 * Abstraction of a CSS style
 */
export class HtmlStyle {
	readonly #styles: stylesType;

	/**
	 * Constructor.
	 *
	 * @param styles - An object where each property represents a style component.
	 * @example const style = new HtmlStyle({color: 'black', 'background-color': 'white'});
	 */
	public constructor(styles: HtmlStyle | stylesType = {}) {
		if (styles instanceof HtmlStyle) {
			this.#styles = {...styles.#styles};
		} else {
			this.#styles = {};
			for (const [style, value] of Object.entries(styles)) {
				const name = style.toLowerCase();
				if (Object.hasOwn(this.#styles, name)) {
					throw new TypeError(`Duplicate style "${name}"`);
				}
				this.#styles[name] = value;
			}
		}
	}

	/**
	 * Merge additional style components by eventually overwriting the existing ones.
	 *
	 * @param styles - An object where each property represents a style component.
	 * @example style.merge({color: 'black', 'background-color': 'white'});
	 */
	public merge(styles: stylesType): void {
		for (const [style, value] of Object.entries(styles)) {
			this.#styles[style.toLowerCase()] = value;
		}
	}

	/**
	 * Get style component.
	 *
	 * @param name - The component name.
	 * @returns the component value or null if not found.
	 */
	public getComponent(name: string): string | number | null {
		return this.#styles[name.toLowerCase()] ?? null;
	}

	/**
	 * Set style component.
	 *
	 * @param name - The component name.
	 * @param value - The component value.
	 */
	public setComponent(name: string, value: string | number): void {
		this.#styles[name.toLowerCase()] = value;
	}

	/**
	 * Is the given style component in the current list of components.
	 *
	 * @param name - The component name.
	 * @returns true if component is found or else false.
	 */
	public hasComponent(name: string): boolean {
		return this.getComponent(name) !== null;
	}

	/**
	 * Convert the style components to a style attribute.
	 *
	 * @returns a string representation of the style.
	 */
	public toString(): string {
		const styles: string[] = [];
		for (const [key, value] of Object.entries(this.#styles)) {
			styles.push(`${key}:${value};`);
		}

		return styles.join('');
	}
}
