import {classNames} from '../classNames.js';
import {type Config} from '../config.js';
import {getContainer} from '../dom/tags.js';

export type scrollbarSizesType = {
	scrollbarHeight: number;
	treeContainerWidth: number;
	timelineContainerWidth: number;
	timelineWidth: number;
};

const getScrollLeft = (event: Event): number | null => {
	if (event.target instanceof Element) {
		return event.target.scrollLeft;
	}
	return null;
};

export class TimelineScrollbar {
	readonly #config: Config;
	readonly #sizes: scrollbarSizesType;

	public constructor(config: Config, sizes: scrollbarSizesType) {
		this.#config = config;
		this.#sizes = sizes;
	}

	public getMarkup(): string {
		const {scrollbarHeight, treeContainerWidth, timelineContainerWidth, timelineWidth} = this.#sizes;
		const treeScrollbar = getContainer(classNames.treeScrollbarView, {
			'box-sizing': 'border-box',
			height: `${scrollbarHeight}px`,
			width: `${treeContainerWidth}px`,
		});

		const timelineScrollbarContent = getContainer('', {
			'box-sizing': 'border-box',
			height: `${scrollbarHeight}px`,
			width: `${timelineWidth}px`,
		});

		const timelineScrollbar = getContainer(
			classNames.timelineScrollbarView,
			{
				'box-sizing': 'border-box',
				height: `${scrollbarHeight}px`,
				width: `${timelineContainerWidth}px`,
				'overflow-y': 'hidden',
				'overflow-x': 'scroll',
			},
			timelineScrollbarContent,
		);

		const timelineScrollbarGap = getContainer(classNames.timelineScrollbarGapView, {
			'box-sizing': 'border-box',
			display: 'flex',
			'flex-direction': 'row',
			height: `${scrollbarHeight}px`,
			width: `${scrollbarHeight}px`,
		});

		return treeScrollbar + timelineScrollbar + timelineScrollbarGap;
	}

	/**
	 * Attach the event handler for the horizontal scrollbar.
	 */
	public attach(): void {
		const scrollbarElement = this.#config.getElementByClassName(classNames.timelineScrollbarView);
		const timelineHeader = this.#config.getElementByClassName(classNames.timelineHeaderView);
		const timelineTable = this.#config.getElementByClassName(classNames.timelineTableView);

		let lastKnownScrollPosition = 0;
		let ticking = false;

		scrollbarElement.addEventListener('scroll', (event) => {
			const scrollLeft = getScrollLeft(event);
			if (scrollLeft !== null) {
				lastKnownScrollPosition = scrollLeft;
				if (!ticking) {
					globalThis.requestAnimationFrame(() => {
						timelineHeader.scrollLeft = lastKnownScrollPosition;
						timelineTable.scrollLeft = lastKnownScrollPosition;
						ticking = false;
					});
					ticking = true;
				}
			}
		});
	}
}
