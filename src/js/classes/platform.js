import { showSprites } from '../constants.js';

export class Platform {
	constructor({ c, x, y, image, block, text }) {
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
		this.block = block;
		this.text = text;
		this.c = c;
	}

	draw() {
		if (!showSprites) {
			this.c.fillStyle = '#2f354b';
			this.c.fillRect(
				this.position.x,
				this.position.y,
				this.width,
				this.height
			);
		} else {
			this.c.drawImage(this.image, this.position.x, this.position.y);
		}

		if (this.text) {
			this.c.font = '20px Arial';
			this.c.fillText(this.text, this.position.x, this.position.y);
		}
	}

	update() {
		this.draw();
		this.position.x += this.velocity.x;
	}
}
