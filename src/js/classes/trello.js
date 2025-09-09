import { createImage, createImageAsync } from '../utils/images.js';

let spriteTrello = new URL('../../img/trello.png', import.meta.url);

import { gravity, showSprites, mute } from '../constants.js';
import { trellos } from '../canvas.js';

import { audio } from '../audio.js';

import gsap from 'gsap';
import { Physics2DPlugin } from 'gsap/Physics2DPlugin';
gsap.registerPlugin(Physics2DPlugin);

export class Trello {
	constructor({
		c,
		canvas,
		position,
		velocity,
		distance = {
			limit: 50,
			traveled: 0
		},
		energy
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

		this.rotation = 0;

		this.width = 80;
		this.height = 80;

		this.image = createImage(spriteTrello);
		this.frames = 0;

		this.distance = distance;

		this.inflictingDamage = false;
		this.isCompleted = false;
	}

	draw() {
		this.c.save();

		let drawX = this.position.x;
		let drawY = this.position.y;

		// Translate to the center of the image
		this.c.translate(drawX + this.width / 2, drawY + this.height / 2);

		// Apply rotation
		this.c.rotate(this.rotation);

		if (!showSprites) {
			this.c.fillStyle = '#c95656';
			this.c.fillRect(
				-this.width / 2,
				-this.height / 2,
				this.width,
				this.height
			);
		} else {
			// Draw image centered on (0,0)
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
		if (this.isCompleted) return;
		this.position.x += this.velocity.x;
		this.position.y += this.velocity.y;

		if (this.position.y + this.height + this.velocity.y <= this.canvas.height)
			this.velocity.y += gravity;

		// walk the trello back and forth
		this.distance.traveled += Math.abs(this.velocity.x);

		if (this.distance.traveled > this.distance.limit) {
			this.distance.traveled = 0;
			this.velocity.x = -this.velocity.x;
		}
	}

	die() {
		if (this.isCompleted) return;
		this.isCompleted = true;

		let tl = gsap.timeline({
			onStart: () => {
				if (mute) return;
				audio.squash.play();
			}
		});

		tl.to(this.position, {
			physics2D: {
				velocity: 'random(500, 900)',
				angle: 'random(-30,-80)',
				gravity: 'random(1600, 2000)'
			},
			duration: 1.4,
			delay: 'random(0, 0.1)',
			ease: 'power2.out'
		}).to(this, {
			rotation: 2 * Math.PI,
			duration: 1.4,
			delay: 'random(0, 0.1)',
			ease: 'power2.out'
		});
	}
}
