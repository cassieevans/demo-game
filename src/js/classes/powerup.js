import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { CustomWiggle } from 'gsap/CustomWiggle';
gsap.registerPlugin(CustomEase, CustomWiggle);

import { showSprites } from '../constants.js';
import { floatingTexts, FloatingText } from '../classes/floatingText.js';
import { SparkleEmitter } from '../classes/sparkleEmitter.js';

import { createImage } from '../utils/images.js';

let smashing = new URL('../../img/smashing.png', import.meta.url);
let chatGPT = new URL('../../img/chat.png', import.meta.url);

import { power, mute } from '../constants.js';
import { audio } from '../audio.js';

export class PowerUp {
	constructor({ c, canvas, position, type, energy, admin, player }) {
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

		if (power === 'ticket') {
			this.image = createImage(smashing);
		}
		if (power === 'chatGPT') {
			this.image = createImage(chatGPT);
		}

		this.animate();

		// this.sparkleEmitter = new SparkleEmitter({
		// 	c: this.c,
		// 	targetObject: this,
		// 	color: power === 'ticket' ? '#d62828ff' : '#17ae72ff'
		// });
		// this.sparkleEmitter.start();
	}

	draw() {
		this.c.save();
		this.c.translate(
			this.position.x + this.width / 2,
			this.position.y + this.height / 2
		);
		this.c.rotate(this.rotation);

		if (showSprites) {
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
		// this.sparkleEmitter.update();
		// this.sparkleEmitter.draw();
		this.draw();
	}

	collect() {
		if (this.isCollecting) return;
		this.isCollecting = true;

		// this.sparkleEmitter.stop();

		// gsap.to(this, {
		// 	scale: 0,
		// 	rotation: 600,
		// 	ease: 'back.in',
		// 	duration: 1,
		// 	onComplete: () => {
		// 		this.admin.update(-2); // remove two admin tasks
		// 		this.energy.update(100); //fill up energy
		// 	},
		// 	overwrite: true
		// });

		// floatingTexts.push(
		// 	new FloatingText({
		// 		c: this.c,
		// 		x: this.position.x,
		// 		y: this.position.y + 200,
		// 		text: '+1 powerup collected',
		// 		color: 'teal' // teal, red
		// 	})
		// );

		if (!mute) {
			audio.powerUp.play();
		}
	}

	animate() {
		// CustomWiggle.create('myWiggle', { wiggles: 12, type: 'easeInOut' });
		// gsap.to(this, {
		// 	rotation: 0.2,
		// 	scale: 0.9,
		// 	yoyo: true,
		// 	ease: 'myWiggle',
		// 	duration: 2,
		// 	repeat: -1,
		// 	repeatDelay: 2
		// });
	}
}
