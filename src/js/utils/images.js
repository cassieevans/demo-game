export function createImage(src) {
	const image = new Image();
	image.src = src;
	return image;
}

export function createImageAsync(src) {
	return new Promise((resolve) => {
		const image = new Image();
		image.src = src;
		image.onload = () => resolve(image);
	});
}
