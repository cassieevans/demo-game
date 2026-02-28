import { createImage } from '../utils/images.js';
import { floatingTexts, FloatingText } from './floatingText.js';

let spriteCoffee = new URL('../../img/coffee.png', import.meta.url);
let coffeeImage = createImage(spriteCoffee);

import { gravity, showSprites } from '../constants.js';

export class Coffee {
	constructor({ c, x, y, block, text }) {
		this.c = c;

		this.position = {
			x,
			y
		};

		this.velocity = {
			x: 0
		};

		this.cropTop = 110;
		this.image = coffeeImage;

		this.totalFrames = 2;
		this.currentFrame = 1;

		this.frameWidth = this.image.width / this.totalFrames;

		this.width = this.frameWidth / 1.3;
		this.height = this.image.height / 1.2 - this.cropTop;
		this.block = block;
		this.text = text;

		this.position.y = y - this.height;

		this.isCoffee = true;
	}

	draw() {
		if (!showSprites) {
			this.c.fillStyle = 'red';
			this.c.fillRect(
				this.position.x,
				this.position.y,
				this.width,
				this.height
			);
		} else {
			this.c.drawImage(
				this.image,
				this.currentFrame * this.frameWidth,
				0, // sourceX, sourceY
				this.frameWidth, // source width
				this.image.height, // source height
				this.position.x, // destination X (same as hitbox)
				this.position.y - this.cropTop, // destination Y (move up)
				this.width, // destination width (wider)
				this.height + this.cropTop // destination height (taller on top only)
			);
		}
	}

	toggleFrame() {
		this.currentFrame = this.currentFrame === 0 ? 1 : 0;
	}

	update() {
		this.draw();
	}

	drink() {
		floatingTexts.push(
			new FloatingText({
				c: this.c,
				x: this.position.x,
				y: 400,
				text: 'mmm coffee',
				color: '#3f2f2cff'
			})
		);
	}
}
