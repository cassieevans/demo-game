import { createImage, createImageAsync } from '../utils/images.js';

let spriteWalkRight = new URL('../../img/walk-right.png', import.meta.url);
let spriteWalkLeft = new URL('../../img/walk-left.png', import.meta.url);

let spriteTalkRight = new URL('../../img/talk-right.png', import.meta.url);
let spriteTalkLeft = new URL('../../img/talk-left.png', import.meta.url);

import { gravity, showSprites, mute } from '../constants.js';
import { audio } from '../audio.js';

import gsap from 'gsap';

export class Coworker {
	constructor({
		c,
		canvas,
		position,
		velocity,
		distance = {
			limit: 700,
			traveled: 0
		},
		energy,
		admin
	}) {
		this.c = c;
		this.canvas = canvas;
		this.position = {
			x: position.x,
			y: position.y
		};

		this.velocity = {
			x: velocity.x,
			y: velocity.y
		};

		this.image = createImage(spriteWalkRight);

		this.rotation = 0;

		this.width = 80;
		this.height = 80;

		this.energy = energy;
		this.admin = admin;

		this.frames = 0;
		this.sprites = {
			walk: {
				right: createImage(spriteWalkRight),
				left: createImage(spriteWalkLeft)
			},
			talk: {
				right: createImage(spriteTalkRight),
				left: createImage(spriteTalkLeft)
			}
		};
		this.state = 'walk';
		this.canChat = true;

		this.distance = distance;
		this.direction = 'right';
		this.currentSprite = this.sprites.walk.right;

		this.currentFrames = 7;
		this.currentCropWidth = 384;

		this.walk();
		this.firstSpeaker;

		this.clips = [
			audio.speaker1,
			audio.speaker2,
			audio.speaker3,
			audio.speaker4,
			audio.speaker5,
			audio.speaker6,
			audio.speaker7,
			audio.speaker8,
			audio.speaker9,
			audio.speaker10
		];
	}

	draw() {
		this.height = this.image.height / 2;

		const drawWidth = this.width * 4;
		const drawOffsetX = (drawWidth - this.width) / 2;

		const drawY = this.position.y - this.image.height + this.height * 1.5;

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
				this.currentSprite,
				this.currentCropWidth * this.frames,
				0,
				this.currentCropWidth,
				this.image.height,
				this.position.x - drawOffsetX,
				drawY,
				drawWidth,
				this.image.height
			);
		}

		this.c.restore();
	}

	update() {
		this.draw();
		if (this.isCompleted) return;
		if (this.state == 'walk') {
			this.position.x += this.velocity.x;
			this.distance.traveled += Math.abs(this.velocity.x);

			if (this.distance.traveled > this.distance.limit) {
				this.distance.traveled = 0;
				this.velocity.x = -this.velocity.x;

				const newDirection = this.velocity.x > 0 ? 'right' : 'left';
				this.setState('walk', newDirection);
			}
		}
		this.position.y += this.velocity.y;

		if (this.position.y + this.height + this.velocity.y <= this.canvas.height) {
			this.velocity.y += gravity;
		}
	}
	setState(newState, newDirection) {
		if (this.state === newState && newDirection === this.direction) return;

		if (newDirection) {
			this.direction = newDirection;
		}
		this.state = newState;
		this.anim?.kill();

		switch (newState) {
			case 'talk':
				this.talk();
				break;

			case 'walk':
				this.walk();
				break;

			default:
				console.warn(`Unknown state: ${newState}`);
		}
	}

	walk() {
		this.currentSprite =
			this.direction === 'left'
				? this.sprites.walk.left
				: this.sprites.walk.right;

		this.frames = 0;

		this.anim = gsap.to(this, {
			frames: 7,
			duration: 1,
			ease: 'steps(7)',
			repeat: -1
		});
	}

	talk() {
		this.canChat = false;

		this.currentSprite =
			this.talkDirection === 'left'
				? this.sprites.talk.left
				: this.sprites.talk.right;

		this.frames = 0;

		this.anim = gsap.to(this, {
			frames: 5,
			duration: 0.8,
			ease: 'steps(5)',
			repeat: 2,
			onComplete: () => {
				this.setState('walk', this.direction);
				gsap.delayedCall(1.2, () => (this.canChat = true));

				this.energy.update(-20);
				this.admin.update(-3);
			},
			onStart: () => {
				if (mute) return;

				console.log('play audio');

				if (this.firstSpeaker) {
					this.firstSpeaker = false;
					this.clips[0].play();
				} else {
					let speaker = gsap.utils.random(this.clips);
					speaker.play();
				}
			}
		});
	}
}
