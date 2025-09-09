import { createImage } from '../utils/images.js';

let desk = new URL('../../img/desk.png', import.meta.url);
let deskImage = createImage(desk);

import gsap from 'gsap';
import { showSprites } from '../constants.js';

export class Desk {
	constructor({ c, x, y, block }) {
		this.c = c;

		this.position = {
			x,
			y
		};

		this.velocity = {
			x: 0
		};

		this.scale = 1.3;
		this.offset = 20;

		this.image = deskImage;
		this.width = deskImage.width / this.scale;
		this.height = deskImage.height / this.scale - this.offset;

		this.position.y = y - this.height + this.offset;

		this.block = block;

		this.isDesk = true;
	}

	draw() {
		const offset = 60;

		if (!showSprites) {
			this.c.fillStyle = 'yellow';
			this.c.fillRect(
				this.position.x,
				this.position.y,
				this.width,
				this.height
			);
		} else {
			this.c.drawImage(
				this.image,
				0,
				0,
				this.image.width,
				this.image.height,
				this.position.x,
				this.position.y - this.offset * 2,
				this.width,
				this.height + this.offset
			);
		}
	}

	update() {
		this.draw();
	}
}
