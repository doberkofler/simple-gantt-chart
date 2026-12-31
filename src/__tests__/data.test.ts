import {describe, expect, it} from 'vitest';
import {addDays} from 'date-fns';
import {Config} from '../config.js';
import {setData} from '../data.js';
import {type taskType} from '../index.js';

describe('data', () => {
	it('setData should convert the project to the Config object', () => {
		expect.hasAssertions();

		const emptyConfig = new Config();
		setData([], emptyConfig);
		expect(emptyConfig.tasks).toStrictEqual([]);
		expect(emptyConfig.links).toStrictEqual([]);

		const singleTask: taskType = {
			id: 1,
			text: '2',
			startDate: new Date(),
			days: 3,
			dependencies: [1],
		};
		const singleConfig = new Config();
		setData([singleTask], singleConfig);
		expect(singleConfig.tasks).toStrictEqual([
			{
				id: singleTask.id,
				text: singleTask.text,
				startDate: singleTask.startDate,
				endDate: addDays(singleTask.startDate, singleTask.days),
				days: singleTask.days,
			},
		]);
		expect(singleConfig.links).toStrictEqual([{source: 1, target: 1}]);
		expect(singleConfig.scaleStart).toStrictEqual(singleTask.startDate);
		expect(singleConfig.scaleEnd).toStrictEqual(addDays(singleTask.startDate, singleTask.days));

		const firstTask: taskType = {
			id: 1,
			text: 'a',
			startDate: new Date(2020, 0, 1), // 1-JAN-2020
			days: 9,
			dependencies: [],
		};
		const secondTask: taskType = {
			id: 2,
			text: 'b',
			startDate: new Date(2020, 0, 15), // 15-JAN-2020
			days: 5,
			dependencies: [1],
		};
		const pairConfig = new Config();
		setData([firstTask, secondTask], pairConfig);
		expect(pairConfig.tasks).toStrictEqual([
			{
				id: firstTask.id,
				text: firstTask.text,
				startDate: firstTask.startDate,
				endDate: addDays(firstTask.startDate, firstTask.days),
				days: firstTask.days,
			},
			{
				id: secondTask.id,
				text: secondTask.text,
				startDate: secondTask.startDate,
				endDate: addDays(secondTask.startDate, secondTask.days),
				days: secondTask.days,
			},
		]);
		expect(pairConfig.links).toStrictEqual([{source: 1, target: 2}]);
		expect(pairConfig.scaleStart).toStrictEqual(firstTask.startDate);
		expect(pairConfig.scaleEnd).toStrictEqual(addDays(secondTask.startDate, secondTask.days));
	});

	it('setData should throw an exception', () => {
		expect.hasAssertions();

		const tests = [
			{tasks: '', error: 'The method "setData" expects the first parameter to be an array of tasks'},
			{tasks: [''], error: 'The method "setData" expects the first parameter to be an array of tasks'},
			{tasks: [{}], error: 'The property "id" must be a positive integer'},
			{tasks: [{id: '1'}], error: 'The property "id" must be a positive integer'},
			{tasks: [{id: 1.1}], error: 'The property "id" must be a positive integer'},
			{tasks: [{id: 0}], error: 'The property "id" must be a positive integer'},
			{tasks: [{id: 1}], error: 'The property "text" in task "1" must be a string'},
			{tasks: [{id: 1, text: 'task'}], error: 'The property "startDate" in task "1" must be a Date'},
			{tasks: [{id: 1, text: 'task', startDate: new Date()}], error: 'The property "days" must be a positive integer'},
			{tasks: [{id: 1, text: 'task', startDate: new Date(), days: '0'}], error: 'The property "days" must be a positive integer'},
			{tasks: [{id: 1, text: 'task', startDate: new Date(), days: 1.5}], error: 'The property "days" must be a positive integer'},
			{
				tasks: [
					{id: 1, text: 'task', startDate: new Date(), days: 1},
					{id: 1, text: 'task', startDate: new Date(), days: 1},
				],
				error: 'The task id "1" is used more then once',
			},
			{
				tasks: [{id: 1, text: 'task', startDate: new Date(), days: 1, dependencies: [1, 1]}],
				error: 'The dependencies in the task with id "1" contain duplicates',
			},
			{tasks: [{id: 1, text: 'task', startDate: new Date(), days: 1, dependencies: [2]}], error: 'The task with id "1" has an invalid dependency "2"'},
		];

		for (const test of tests) {
			const config = new Config();
			expect(() => {
				setData(test.tasks as unknown as taskType[], config);
			}).toThrow(test.error);
		}
	});
});
