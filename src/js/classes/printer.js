import { createImage } from '../utils/images.js';

let spritePrinter = new URL('../../img/printer.png', import.meta.url);
let spritePaper = new URL('../../img/paper.png', import.meta.url);

let printerImage = createImage(spritePrinter);
let paperImage = createImage(spritePaper);

import gsap from 'gsap';
import { Physics2DPlugin } from 'gsap/Physics2DPlugin';
gsap.registerPlugin(Physics2DPlugin);

import { showSprites, mute } from '../constants.js';
import { audio } from '../audio.js';

class Paper {
	constructor({ c, x, y, width, height, scale }) {
		this.c = c;
		this.x = x;
		this.y = y;
		this.image = paperImage;
		this.width = width;
		this.height = height;
		this.rotation = 0; // in radians
		this.scale = scale;
	}

	draw() {
		this.c.save();

		// Translate to center of paper
		this.c.translate(this.x + this.width / 2, this.y + this.height / 2);

		// Rotate around center
		this.c.rotate(this.rotation);

		if (showSprites) {
			this.c.drawImage(
				this.image,
				-this.width / 2,
				-this.height / 2,
				this.width * this.scale,
				this.height * this.scale
			);
		}

		this.c.restore();
	}
}

export class Printer {
	constructor({ c, x, y, block }) {
		this.c = c;

		this.position = {
			x,
			y
		};

		this.velocity = {
			x: 0
		};

		this.image = printerImage;
		this.width = 120;
		this.height = 120 - 20;

		this.position.y = y - this.height;

		this.block = block;

		this.isPrinter = true;

		this.papers = [];
	}

	draw() {
		const overlapTop = 20;
		const overlapRight = 30;

		if (showSprites) {
			this.c.drawImage(
				this.image,
				0,
				0, // sourceX, sourceY
				this.image.width, // source width
				this.image.height, // source height
				this.position.x, // destination X (same as hitbox)
				this.position.y - overlapTop, // destination Y (move up)
				this.width + overlapRight, // destination width (wider)
				this.height + overlapTop // destination height (taller on top only)
			);
		}

		// Draw all paper pieces every frame
		this.papers.forEach((paper) => {
			paper.draw();
		});
	}

	update() {
		this.draw();
	}

	print(paperImage) {
		const numberOfPapers = 8;

		for (let i = 0; i < numberOfPapers; i++) {
			// const paper = new Paper({
			// 	c: this.c,
			// 	x: this.position.x + 150,
			// 	y: this.position.y,
			// 	image: paperImage,
			// 	width: 90,
			// 	height: 90,
			// 	scale: gsap.utils.random(0.5, 0.8)
			// });
			// this.papers.push(paper);
			// gsap.to(paper, {
			// 	physics2D: {
			// 		velocity: 'random(400, 700)',
			// 		angle: 'random(-10, -80)', // steeper upward angle
			// 		gravity: 800 // lower gravity = longer hang time
			// 	},
			// 	duration: 10,
			// 	scale: 1,
			// 	onComplete: () => {
			// 		this.papers = this.papers.filter((p) => p !== paper);
			// 	},
			// 	onStart: () => {
			// 		if (mute) return;
			// 		audio.print.play();
			// 	}
			// });
		}
	}
}
