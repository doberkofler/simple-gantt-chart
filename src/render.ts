import scrollbarSize from 'scrollbar-size';
import {classNames} from './classNames.js';
import {Timeline} from './components/Timeline.js';
import {TimelineScrollbar} from './components/TimelineScrollbar.js';
import {Tree} from './components/Tree.js';
import {type Config} from './config.js';
import {createElement, getClientRect} from './dom/dom.js';
import {getContainer} from './dom/tags.js';

/**
 * Render the basic layout of the gantt chart.
 *
 * @param container - The container element.
 * @param config - The chart configuration.
 */
export const render = (container: HTMLElement, config: Readonly<Config>): void => {
	const scrollBarWidth = scrollbarSize();
	const rect = getClientRect(container);
	const containerHeight = rect.height;
	const containerWidth = rect.width;
	const headerHeight = config.lineHeight;
	const bodyHeight = containerHeight - config.lineHeight - scrollBarWidth;
	const treeWidth = Math.round((rect.width * config.treeWidthPercentage) / 100);
	const timelineWidth = rect.width - treeWidth - scrollBarWidth;

	const tree = new Tree(config, treeWidth);
	const treeHeader = tree.getHeader();
	const treeTable = tree.getTable();

	const timeline = new Timeline(config, timelineWidth);
	const timelineHeader = timeline.getHeader();
	const timelineTable = timeline.getTable();

	const timelineHeaderScrollbarGap = getContainer(classNames.timelineHeaderGapView, {
		'box-sizing': 'border-box',
		height: `${headerHeight}px`,
		width: `${scrollBarWidth}px`,
	});

	const rootHeader = getContainer(
		classNames.rootHeaderView,
		{
			'box-sizing': 'border-box',
			display: 'flex',
			'flex-direction': 'row',
			height: `${headerHeight}px`,
			width: `${containerWidth}px`,
		},
		treeHeader + timelineHeader + timelineHeaderScrollbarGap,
	);

	const rootTable = getContainer(
		classNames.rootBodyView,
		{
			position: 'relative',
			'box-sizing': 'border-box',
			display: 'flex',
			'flex-direction': 'row',
			height: `${bodyHeight}px`,
			width: `${containerWidth}px`,
			'overflow-y': 'scroll',
			'overflow-x': 'hidden',
		},
		treeTable + timelineTable,
	);

	const timelineScrollbar = new TimelineScrollbar(config, {
		scrollbarHeight: scrollBarWidth,
		treeContainerWidth: treeWidth,
		timelineContainerWidth: timelineWidth,
		timelineWidth: timeline.getTimelineWidth(),
	});
	const rootScrollbar = getContainer(
		classNames.rootScrollbarView,
		{
			'box-sizing': 'border-box',
			display: 'flex',
			'flex-direction': 'row',
			height: `${scrollBarWidth}px`,
			width: `${containerWidth}px`,
		},
		timelineScrollbar.getMarkup(),
	);

	createElement(container, 'div', {
		classes: classNames.rootContainerView,
		styles: {
			height: `${containerHeight}px`,
			width: `${containerWidth}px`,
			'box-sizing': 'border-box',
			margin: 0,
			padding: 0,
			overflow: 'hidden',
		},
		content: rootHeader + rootTable + rootScrollbar,
		attributes: {id: config.id},
	});

	timelineScrollbar.attach();
	timeline.attach();
};
