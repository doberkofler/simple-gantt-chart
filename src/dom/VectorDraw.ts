export type pointType = {
	x: number;
	y: number;
};

export type directionType = 'left' | 'right' | 'up' | 'down';

export type vectorType = {
	x: number;
	y: number;
	direction: directionType;
	size: number;
};

export const Direction = {
	left: 'left',
	right: 'right',
	up: 'up',
	down: 'down',
} as const satisfies Record<string, directionType>;

const getDirection = (from: pointType, to: pointType): directionType => {
	if (to.x < from.x) {
		return Direction.left;
	} else if (to.x > from.x) {
		return Direction.right;
	} else if (to.y > from.y) {
		return Direction.down;
	}
	return Direction.up;
};

export class VectorDraw {
	#lastPosition: pointType;
	readonly #vectors: vectorType[];

	public constructor(point: pointType) {
		this.#lastPosition = {...point};
		this.#vectors = [];
	}

	public getVectors(): vectorType[] {
		return this.#vectors;
	}

	public getLastPosition(): pointType {
		return this.#lastPosition;
	}

	public addVector(direction: directionType, size: number): void {
		let {x, y} = this.#lastPosition;

		switch (direction) {
			case Direction.left: {
				x -= size;
				break;
			}

			case Direction.right: {
				x += size;
				break;
			}

			case Direction.up: {
				y -= size;
				break;
			}

			case Direction.down: {
				y += size;
				break;
			}

			default: {
				throw new TypeError(`Invalid direction "${String(direction)}"`);
			}
		}

		this.addLineToPoint({x, y});
	}

	public addLineToPoint(point: pointType): void {
		const from = this.#lastPosition;
		const to = {...point};
		const direction = getDirection(from, to);

		this.#vectors.push({
			x: from.x,
			y: from.y,
			direction,
			size: Math.abs(direction === Direction.left || direction === Direction.right ? from.x - to.x : from.y - to.y),
		});

		this.#lastPosition = to;
	}
}
