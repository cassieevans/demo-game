import { createImage } from '../utils/images.js';
import { gravity, showSprites, enemy } from '../constants.js';

const tech1 = new URL('../../img/techdebt1.png', import.meta.url);
const tech2 = new URL('../../img/techdebt2.png', import.meta.url);
const tech3 = new URL('../../img/techdebt3.png', import.meta.url);
const tech4 = new URL('../../img/techdebt4.png', import.meta.url);
const tech5 = new URL('../../img/techdebt5.png', import.meta.url);
const spriteDatePicker = new URL('../../img/datepicker.png', import.meta.url);
const spriteBug = new URL('../../img/react.png', import.meta.url);

const aiSprites = [tech1, tech2, tech3, tech4, tech5];

export class Enemy {
	constructor({ c, canvas }) {
		this.c = c;
		this.canvas = canvas;
		this.width = 80;
		this.height = 80;
		this.position = {
			x: Math.random() * (canvas.width - this.width),
			y: -this.height
		};
		this.velocity = {
			x: 0,
			y: 0
		};

		if (enemy === 'ai') {
			const randomIndex = Math.floor(Math.random() * aiSprites.length);
			this.image = createImage(aiSprites[randomIndex]);
			this.damageText = '-1 technical debt';
		}
		if (enemy === 'date') {
			this.image = createImage(spriteDatePicker);
			this.damageText = '-1 timezone damage';
		}
		if (enemy === 'react') {
			this.image = createImage(spriteBug);
			this.damageText = '-1 for overengineering';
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
		if (this.position.y + this.height < this.canvas.height + 100) {
			this.velocity.y += 0.05;
		} else {
			this.velocity.y = 0;
		}
	}
}
