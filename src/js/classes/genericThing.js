import { showSprites } from '../constants.js';

export class GenericThing {
	constructor({ c, x, y, image }) {
		this.position = {
			x,
			y
		};

		this.velocity = {
			x: 0
		};

		this.image = image;
		this.width = image.width;
		this.height = image.height;
		this.c = c;
	}

	draw() {
		if (showSprites) {
			this.c.drawImage(this.image, this.position.x, this.position.y);
		}
	}

	update() {
		this.draw();
		this.position.x += this.velocity.x;
	}
}
