import { createImage } from '../utils/images.js';
import { floatingTexts, FloatingText } from './floatingText.js';
import gsap from 'gsap';

let spriteSlopper = new URL('../../img/slopper.png', import.meta.url);
let spriteIdle = new URL('../../img/idle-man.png', import.meta.url);
let slopperImage = createImage(spriteSlopper);
let idleImage = createImage(spriteIdle);
let spriteDesk = new URL('../../img/desk2.png', import.meta.url);
let deskImage = createImage(spriteDesk);

import { gravity, showSprites } from '../constants.js';

export class Slopper {
	constructor({ c, x, y, block, text, onSpawn }) {
		this.c = c;
		this.position = { x, y };
		this.velocity = { x: 0 };
		this.deskImage = deskImage;
		this.block = block;
		this.text = text;
		this.isSlopper = true;
		this.frames = 0;

		// start with idle
		this.activeImage = idleImage;
		this.totalFrames = (idleImage.width / slopperImage.width) * 5; // will be set per sprite
		this.frameWidth = idleImage.width; // will be set per sprite
		this.width = slopperImage.width / 5;
		this.height = slopperImage.height;

		this._runTimeline(onSpawn);
	}

	_setSprite(image, totalFrames) {
		this.activeImage = image;
		this.totalFrames = totalFrames;
		this.frameWidth = image.width / totalFrames;
		this.frames = 0;
	}

	_runTimeline(onSpawn) {
		const idleFrames = idleImage.width / (idleImage.width / 8);
		const slopperFrames = 5;

		const playIdle = () => {
			this._setSprite(idleImage, 8);
			return gsap.to(this, {
				frames: this.totalFrames - 1,
				duration: 0.8,
				ease: `steps(${this.totalFrames - 1})`,
				repeat: 4,
				onComplete: playSlopper
			});
		};

		const playSlopper = () => {
			this._setSprite(slopperImage, slopperFrames);
			gsap.to(this, {
				frames: this.totalFrames - 1,
				duration: 0.8,
				ease: `steps(${this.totalFrames - 1})`,
				repeat: 0,
				onComplete: () => {
					onSpawn();
					playIdle();
				}
			});
		};

		playIdle();
	}

	draw() {
		if (showSprites && this.deskImage) {
			this.c.drawImage(
				this.deskImage,
				this.position.x,
				this.position.y - this.deskImage.height,
				this.deskImage.width,
				this.deskImage.height
			);
		}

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
				this.activeImage,
				Math.floor(this.frames) * this.frameWidth,
				0,
				this.frameWidth,
				this.activeImage.height,
				this.position.x - 90,
				this.position.y - 290,
				this.width,
				this.height
			);
		}
	}

	update() {
		this.draw();
	}
}
