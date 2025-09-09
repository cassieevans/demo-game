function randomIntFromRange(min, max) {
	return Math.floor(Math.random() * (max - min + 1) + min);
}

function randomColor(colors) {
	return colors[Math.floor(Math.random() * colors.length)];
}

function distance(x1, y1, x2, y2) {
	const xDist = x2 - x1;
	const yDist = y2 - y1;

	return Math.sqrt(Math.pow(xDist, 2) + Math.pow(yDist, 2));
}

export function isOnTopOfPlatform({ object, platform }) {
	return (
		object.position.y + object.height <= platform.position.y &&
		object.position.y + object.height + object.velocity.y >=
			platform.position.y &&
		object.position.x + object.width >= platform.position.x &&
		object.position.x <= platform.position.x + platform.width
	);
}

export function collisionTop({ object1, object2 }) {
	return (
		object1.position.y + object1.height <= object2.position.y &&
		object1.position.y + object1.height + object1.velocity.y >=
			object2.position.y &&
		object1.position.x + object1.width >= object2.position.x &&
		object1.position.x <= object2.position.x + object2.width
	);
}

export function collisionSide({ object1, object2, threshold = 0 }) {
	const xOverlap =
		Math.min(
			object1.position.x + object1.width,
			object2.position.x + object2.width
		) - Math.max(object1.position.x, object2.position.x);

	const yOverlap =
		Math.min(
			object1.position.y + object1.height,
			object2.position.y + object2.height
		) - Math.max(object1.position.y, object2.position.y);

	const horizontallyOverlapping = xOverlap > threshold;
	const verticallyOverlapping = yOverlap > threshold;

	return horizontallyOverlapping && verticallyOverlapping;
}

export function isOnTopOfPlatformCircle({ object, platform }) {
	return (
		object.position.y + object.radius <= platform.position.y &&
		object.position.y + object.radius + object.velocity.y >=
			platform.position.y &&
		object.position.x + object.radius >= platform.position.x &&
		object.position.x <= platform.position.x + platform.width
	);
}

export function hitBottomOfPlatform({ object, platform }) {
	return (
		object.position.y <= platform.position.y + platform.height &&
		object.position.y - object.velocity.y >=
			platform.position.y + platform.height &&
		object.position.x + object.width >= platform.position.x &&
		object.position.x <= platform.position.x + platform.width
	);
}

export function hitSideOfPlatform({ object, platform }) {
	return (
		object.position.x +
			object.width +
			object.velocity.x -
			platform.velocity.x >=
			platform.position.x &&
		object.position.x + object.velocity.x <=
			platform.position.x + platform.width &&
		object.position.y <= platform.position.y + platform.height &&
		object.position.y + object.height >= platform.position.y
	);
}

// two rectangles collide
export function objectsTouch({ object1, object2 }) {
	return (
		object1.position.x + object1.width >= object2.position.x &&
		object1.position.x <= object2.position.x + object2.width &&
		object1.position.y + object1.height >= object2.position.y &&
		object1.position.y <= object2.position.y + object2.height
	);
}

export function collisionLeftOrRight({ object1, object2 }) {
	const o1 = object1;
	const o2 = object2;

	// AABB collision check
	const isColliding =
		o1.position.x < o2.position.x + o2.width &&
		o1.position.x + o1.width > o2.position.x &&
		o1.position.y < o2.position.y + o2.height &&
		o1.position.y + o1.height > o2.position.y;

	if (!isColliding) return null;

	// Check horizontal overlap only
	const fromLeft = Math.abs(o1.position.x + o1.width - o2.position.x);
	const fromRight = Math.abs(o2.position.x + o2.width - o1.position.x);

	if (fromLeft < fromRight) {
		return 'left';
	} else {
		return 'right';
	}
}
