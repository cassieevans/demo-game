import { audio } from '../audio.js';

import { createImage } from '../utils/images.js';
let spriteElevator = new URL('../../img/elevator.png', import.meta.url);
let elevatorImage = createImage(spriteElevator);

import { gsap } from 'gsap';

import { showSprites, mute } from '../constants.js';

export class Elevator {
	constructor({ c, x, y, block, text, player }) {
		this.c = c;

		this.position = {
			x,
			y
		};

		this.velocity = {
			x: 0
		};

		this.image = elevatorImage;

		this.totalFrames = 5;
		this.currentFrame = 4;

		this.frameWidth = this.image.width / this.totalFrames;

		this.width = this.frameWidth;
		this.height = this.image.height;

		this.position.y = y - this.height;

		this.block = block;
		this.open();
	}

	draw() {
		if (showSprites) {
			this.c.drawImage(
				this.image,
				this.currentFrame * this.frameWidth,
				0,
				this.frameWidth,
				this.image.height,
				this.position.x,
				this.position.y,
				this.width,
				this.height
			);
		}
	}

	update() {
		this.draw();
	}

	open() {
		this.anim = gsap.to(this, {
			currentFrame: 0,
			duration: 0.8,
			ease: 'steps(4)',
			delay: 1,
			onStart: () => {
				if (mute) return;
				audio.start.play();
			}
		});
	}
}
