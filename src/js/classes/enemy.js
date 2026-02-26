import { createImage } from '../utils/images.js';
import { gravity, showSprites, enemy } from '../constants.js';

const spriteChat = new URL('../../img/chat.png', import.meta.url);
const spriteDatePicker = new URL('../../img/datepicker.png', import.meta.url);
const spriteBug = new URL('../../img/bug.png', import.meta.url);

export class Enemy {
	constructor({ c, canvas }) {
		this.c = c;
		this.canvas = canvas;

		this.width = 80;
		this.height = 80;

		this.position = {
			x: Math.random() * (canvas.width - this.width),
			y: -this.height // start just above the screen
		};

		this.velocity = {
			x: 0, // no horizontal movement
			y: 0 // start falling with gravity
		};

		if (enemy === 'chat') {
			this.image = createImage(spriteChat);
		}
		if (enemy === 'date') {
			this.image = createImage(spriteDatePicker);
		}
		if (enemy === 'safari') {
			this.image = createImage(spriteBug);
		}
	}

	draw() {
		this.c.save();

		this.c.translate(
			this.position.x + this.width / 2,
			this.position.y + this.height / 2
		);

		if (!showSprites) {
			this.c.fillStyle = 'yellow';
			this.c.fillRect(
				-this.width / 2,
				-this.height / 2,
				this.width,
				this.height
			);
		} else {
			this.c.drawImage(
				this.image,
				-this.width / 2,
				-this.height / 2,
				this.width,
				this.height
			);
		}

		this.c.restore();
	}

	update() {
		this.draw();

		this.position.y += this.velocity.y;

		// Apply gravity if not at bottom
		if (this.position.y + this.height < this.canvas.height + 100) {
			this.velocity.y += 0.05;
		} else {
			this.velocity.y = 0; // Stop falling at bottom
		}
	}
}
