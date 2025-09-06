import gsap from 'gsap';
import { createImage, createImageAsync } from '../utils/images.js';

let spriteEnemy = new URL('../../img/chat.png', import.meta.url);
let image = createImage(spriteEnemy);

import { gravity, showSprites } from '../constants.js';

export class PowerUp {
	constructor({ c, canvas, position, energy, admin, player }) {
		this.c = c;
		this.canvas = canvas;
		this.position = {
			x: position.x,
			y: position.y
		};

		this.rotation = 0;

		this.width = 80;
		this.height = 80;

		this.energy = energy;
		this.admin = admin;
		this.player = player;
		this.isCollecting = false;
		this.scale = 1;

		this.image = image;
		this.animate();
	}

	draw() {
		this.c.save();
		// Translate to the center of the image
		this.c.translate(
			this.position.x + this.width / 2,
			this.position.y + this.height / 2
		);
		// Apply rotation
		this.c.rotate(this.rotation);
		// Draw image centered on (0,0)

		if (!showSprites) {
			this.c.fillStyle = 'red';
			this.c.fillRect(
				(-this.width * this.scale) / 2,
				(-this.height * this.scale) / 2,
				this.width * this.scale,
				this.height * this.scale
			);
		} else {
			this.c.drawImage(
				this.image,
				(-this.width * this.scale) / 2,
				(-this.height * this.scale) / 2,
				this.width * this.scale,
				this.height * this.scale
			);
		}

		this.c.restore();
	}

	update() {
		this.draw();
	}

	collect() {
		if (this.isCollecting) return;
		this.isCollecting = true;

		this.admin.status = 100;
		this.admin.set();

		gsap.to(this, {
			scale: 0,
			rotation: 600
		});
	}

	animate() {
		gsap.to(this, {
			rotation: 2 * Math.PI,
			ease: 'none',
			duration: 3,
			repeat: -1
		});
	}
}
