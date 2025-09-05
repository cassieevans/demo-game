import { audio } from '../audio.js';

import { createImage } from '../utils/images.js';
let spriteElevator = new URL('../../img/elevator.png', import.meta.url);
let elevatorImage = createImage(spriteElevator);

import { gsap } from 'gsap';

import { showSprites } from '../constants.js';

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
		this.currentFrame = 5;

		this.frameWidth = this.image.width / this.totalFrames;

		this.width = this.frameWidth;
		this.height = this.image.height;

		this.position.y = y - this.height;

		this.block = block;
		this.open();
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
				this.currentFrame * this.frameWidth, // Source X (which frame to draw)
				0, // Source Y (top of sprite sheet)
				this.frameWidth, // Source width (one frame)
				this.image.height, // Source height (entire height)
				this.position.x, // Destination X
				this.position.y, // Destination Y
				this.width, // Destination width (scaled if needed)
				this.height // Destination height
			);
		}
	}

	update() {
		this.draw();
	}

	open() {
		this.frames = 0;

		this.anim = gsap.to(this, {
			currentFrame: 0,
			duration: 0.8,
			ease: 'steps(5)',
			onComplete: () => audio.start.play()
		});
	}
}
