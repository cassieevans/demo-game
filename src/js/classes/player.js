let spriteRunLeft = new URL('../../img/run-left.png', import.meta.url);
let spriteRunRight = new URL('../../img/run-right.png', import.meta.url);
let spriteIdleLeft = new URL('../../img/idle-left.png', import.meta.url);
let spriteIdleRight = new URL('../../img/idle-right.png', import.meta.url);

let spriteJumpRight = new URL('../../img/jump-right.png', import.meta.url);
let spriteJumpLeft = new URL('../../img/jump-left.png', import.meta.url);
let spriteShootRight = new URL('../../img/shoot-right.png', import.meta.url);
let spriteShootLeft = new URL('../../img/shoot-left.png', import.meta.url);
let spriteLandRight = new URL('../../img/land-right.png', import.meta.url);
let spriteLandLeft = new URL('../../img/land-left.png', import.meta.url);

let spritePunch = new URL('../../img/punch.png', import.meta.url);
let spriteDrinkCoffee = new URL('../../img/coffee-right.png', import.meta.url);

let spriteDamage = new URL('../../img/damage.png', import.meta.url);
let spriteDeath = new URL('../../img/die.png', import.meta.url);

import { createImage } from '../utils/images.js';
import { floatingTexts, FloatingText } from '../classes/floatingText.js';

import gsap from 'gsap';

import { showSprites, gravity, mute, showPlayer } from '../constants.js';
import { keys, coffee, game, lose } from '../canvas.js';

import { audio } from '../audio.js';

export class Player {
	constructor({ c, canvas, y }) {
		this.c = c;
		this.canvas = canvas;
		this.speed = 20;

		this.shooting = false;

		this.isLeft = false;

		this.jumpCount = 0;
		this.maxJumps = 2;

		this.position = {
			x: 100,
			y
		};
		this.velocity = {
			x: 0,
			y: 0
		};

		this.image = createImage(spriteIdleRight);

		this.width = 75;
		this.height = 200;

		this.frames = 0;
		this.sprites = {
			idle: {
				right: createImage(spriteIdleRight),
				left: createImage(spriteIdleLeft)
			},
			run: {
				right: createImage(spriteRunRight),
				left: createImage(spriteRunLeft)
			},
			shoot: {
				right: createImage(spriteShootRight),
				left: createImage(spriteShootLeft)
			},
			jump: {
				right: createImage(spriteJumpRight),
				left: createImage(spriteJumpLeft)
			},
			land: {
				right: createImage(spriteLandRight),
				left: createImage(spriteLandLeft)
			},
			punch: createImage(spritePunch),
			damage: createImage(spriteDamage),
			death: createImage(spriteDeath),
			drink: createImage(spriteDrinkCoffee)
		};

		this.powerUps = {
			slopGun: true
		};

		this.currentSprite = this.sprites.idle.right;
		this.currentFrames = 6;

		this.currentCropWidth = 384;
		this.canTriggerDeskAction = true;

		this.opacity = 1;
		this.trellosCompleted = 0;

		this.anim;

		this.color = '#d2d6d8';

		this.state = 'idle';
		this.idle();
	}

	draw() {
		this.height = this.image.height / 2;

		const drawWidth = this.width * 4;
		const drawOffsetX = (drawWidth - this.width) / 2;

		const drawY = this.position.y - this.image.height + this.height * 1.5;

		if (!showPlayer) {
			this.c.fillStyle = this.color;
			this.c.fillRect(
				this.position.x,
				this.position.y,
				this.width,
				this.height
			);
		} else {
			// bounding box
			// this.c.fillStyle = this.color;
			// this.c.fillRect(
			// 	this.position.x,
			// 	this.position.y,
			// 	this.width,
			// 	this.height
			// );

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
	}

	update() {
		this.draw();
		this.position.x += this.velocity.x;
		this.position.y += this.velocity.y;

		if (this.position.y + this.height + this.velocity.y <= this.canvas.height)
			this.velocity.y += gravity;
	}

	setState(
		newState,
		direction = null,
		{ override = false, text = '+1 psychic Damage' } = {}
	) {
		// Update direction
		const directionChanged = direction !== this.direction;
		this.direction = direction;

		// Don't re-enter the same state + direction
		if (this.state !== 'damage') {
			if (this.state === newState && !directionChanged) return;
			if (this.state === newState) return;
		}

		// Allow idle to always override - but some states are solid blocks
		if (!override) {
			const blockingStates = ['damage', 'death'];
			if (
				blockingStates.includes(this.state) &&
				!blockingStates.includes(newState)
			) {
				return;
			}
		}

		this.state = newState;

		this.anim?.kill();

		switch (newState) {
			case 'idle':
				this.idle();
				break;

			case 'run':
				this.run(direction);
				break;

			case 'jump':
				this.jump(direction);
				break;

			case 'land':
				this.land();
				break;

			case 'damage':
				this.damage(text);
				break;

			case 'drink':
				this.drink();
				break;

			case 'death':
				this.die();
				break;

			case 'punch':
				this.punch();
				break;

			case 'shoot':
				this.shoot(direction);
				break;

			default:
				console.warn(`Unknown state: ${newState}`);
		}
	}

	run(direction) {
		this.currentSprite =
			direction === 'left' ? this.sprites.run.left : this.sprites.run.right;

		this.frames = 0;

		// this.anim = gsap.to(this, {
		// 	frames: 7,
		// 	duration: 0.5,
		// 	ease: 'steps(7)',
		// 	repeat: -1
		// });
	}

	idle() {
		// show spritesheet
		this.jumpCount = 0;
		this.frames = 0;

		this.currentSprite = this.isLeft
			? this.sprites.idle.left
			: this.sprites.idle.right;

		// this.anim = gsap.to(this, {
		// 	frames: 5,
		// 	duration: 10,
		// 	ease: 'none', // steps(5)
		// 	repeat: -1,
		// 	yoyo: true
		// });
	}

	land() {
		this.jumpCount = 0;

		this.currentSprite = this.sprites.land.right;

		this.anim = gsap.timeline().fromTo(
			this,
			{
				frames: 0
			},
			{
				frames: 3,
				duration: 0.15,
				ease: 'steps(3)',
				onComplete: () => {
					// Check if keys are still held
					if (keys.left.pressed) {
						this.setState('run', 'left');
					} else if (keys.right.pressed) {
						this.setState('run', 'right');
					} else {
						this.setState('idle');
					}
				}
			}
		);
	}

	damage(text) {
		this.frames = 0;
		this.currentSprite = this.sprites.damage;

		this.anim = gsap.timeline().to(this, {
			frames: 1,
			duration: 0.1,
			ease: 'steps(1)',
			repeat: 6,
			yoyo: true,
			onComplete: () => {
				this.setState('idle', null, { override: true });
			},
			onStart: () => {
				if (mute) return;
				audio.damage.play();
			}
		});

		if (showPlayer) {
			floatingTexts.push(
				new FloatingText({
					c: this.c,
					x: this.position.x,
					y: this.position.y,
					text: text,
					color: '#e03838'
				})
			);
		}
	}

	drink() {
		this.frames = 0;
		this.currentSprite = this.sprites.drink;

		this.anim = gsap.to(this, {
			frames: 6,
			duration: 1,
			ease: 'steps(6)',
			repeat: 1,
			yoyo: true,
			onComplete: () => {
				this.setState('idle', null, { override: true });
			},
			onStart: () => {
				if (mute) return;
				audio.drink.play();
			}
		});
	}

	die() {
		this.currentSprite = this.sprites.death;
		this.frames = 0;

		this.anim = gsap.timeline().to(this, {
			frames: 5,
			delay: 0.2,
			duration: 0.4,
			ease: 'steps(5)',
			onStart: () => {
				if (mute) return;
				audio.die.play();
			}
		});
	}

	jump(direction) {
		this.currentSprite =
			direction === 'left' ? this.sprites.jump.left : this.sprites.jump.right;
		this.frames = 0;

		this.anim = gsap.to(this, {
			frames: 1,
			duration: 0.1,
			ease: 'steps(1)'
		});
	}

	punch() {
		this.currentSprite = this.sprites.punch;

		this.frames = 0;

		this.anim = gsap.to(this, {
			frames: 4,
			duration: 0.5,
			repeat: 3,
			yoyo: true,
			ease: 'steps(4)',
			onComplete: () => lose()
		});
	}

	shoot(direction) {
		if (direction === 'left') {
			this.currentSprite = this.sprites.shoot.left;
			this.frames = 5;
		} else {
			this.currentSprite = this.sprites.shoot.right;
			this.frames = 0;
		}

		this.anim = gsap.to(this, {
			frames: direction === 'left' ? 0 : 5,
			duration: 1,
			ease: 'steps(5 )',
			onComplete: () => {
				this.setState('idle', null, { override: true });
			}
		});
	}
}
