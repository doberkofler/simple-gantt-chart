import {describe, expect, it} from 'vitest';
import {TimelineScrollbar} from '../components/TimelineScrollbar.js';
import {Config} from '../config.js';

describe('the class TimelineScrollbar', () => {
	it('should generate the markup of the timeline scrollbar', () => {
		expect.hasAssertions();

		const config = new Config();
		const scrollbar = new TimelineScrollbar(config, {
			scrollbarHeight: 10,
			treeContainerWidth: 100,
			timelineContainerWidth: 200,
			timelineWidth: 300,
		});

		expect(scrollbar.getMarkup()).toMatch(/^<div class="gc_tree_scrollbar_cell".*<\/div>$/u);
	});
});
