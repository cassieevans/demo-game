import { createImage } from '../utils/images.js';
import { floatingTexts, FloatingText } from './floatingText.js';
import gsap from 'gsap';
let spriteWater = new URL('../../img/water.png', import.meta.url);
let waterImage = createImage(spriteWater);
import { showSprites } from '../constants.js';

export class WaterCooler {
	constructor({ c, x, y, block }) {
		this.c = c;
		this.position = { x, y };
		this.velocity = { x: 0 };
		this.image = waterImage;
		this.totalFrames = 6;
		this.currentFrame = 0;
		this.frameWidth = this.image.width / this.totalFrames;
		this.width = this.frameWidth;
		this.height = this.image.height;
		this.position.y = y - this.height;
		this.block = block;
		this.isWaterCooler = true;
		this.rotation = 0;
	}

	draw() {
		this.c.save();
		this.c.translate(
			this.position.x + this.width / 2,
			this.position.y + this.height
		);
		this.c.rotate(this.rotation);

		if (!showSprites) {
			this.c.fillStyle = 'blue';
			this.c.fillRect(-this.width / 2, -this.height, this.width, this.height);
		} else {
			this.c.drawImage(
				this.image,
				this.currentFrame * this.frameWidth,
				0,
				this.frameWidth,
				this.image.height,
				-this.width / 2,
				-this.height,
				this.width,
				this.height
			);
		}

		this.c.restore();
	}

	advance() {
		if (this.currentFrame < this.totalFrames - 1) {
			this.currentFrame++;
			gsap.fromTo(
				this,
				{ rotation: -0.1 },
				{
					rotation: 0.1,
					duration: 0.1,
					yoyo: true,
					repeat: 7,
					ease: 'power1.inOut',
					onComplete: () => {
						this.rotation = 0;
					}
				}
			);
		}
	}

	get isEmpty() {
		return this.currentFrame >= this.totalFrames - 1;
	}

	drink(player, energy) {
		if (energy.status >= 100) return;
		energy.update(10);

		console.log(this.currentFrame, this.totalFrames);

		if (this.currentFrame >= this.totalFrames - 1) {
			floatingTexts.push(
				new FloatingText({
					c: this.c,
					x: this.position.x,
					y: 200,
					text: 'no more water...',
					color: '#892323ff'
				})
			);
		} else {
			floatingTexts.push(
				new FloatingText({
					c: this.c,
					x: this.position.x,
					y: 500,
					text: 'refreshing! 💧',
					color: '#2b7392ff'
				})
			);

			this.advance();
		}
	}

	update() {
		this.draw();
	}
}
