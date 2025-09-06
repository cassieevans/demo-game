import { createImage } from '../utils/images.js';

let spritePrinter = new URL('../../img/printer.png', import.meta.url);
let spritePaper = new URL('../../img/paper.png', import.meta.url);

let printerImage = createImage(spritePrinter);
let paperImage = createImage(spritePaper);

import gsap from 'gsap';
import { Physics2DPlugin } from 'gsap/Physics2DPlugin';
gsap.registerPlugin(Physics2DPlugin);

import { showSprites } from '../constants.js';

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

		if (!showSprites) {
			this.c.fillStyle = 'yellow';
			this.c.fillRect(
				-this.width / 2,
				-this.height / 2,
				this.width * this.scale,
				this.height * this.scale
			);
		} else {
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
		console.log('print');

		for (let i = 0; i < numberOfPapers; i++) {
			const paper = new Paper({
				c: this.c,
				x: this.position.x + 150,
				y: this.position.y + 50,
				image: paperImage,
				width: 90,
				height: 90,
				scale: gsap.utils.random(0.2, 0.5)
			});

			this.papers.push(paper);

			gsap.to(paper, {
				rotation: 'random(1, 2)',
				physics2D: {
					velocity: 'random(500, 900)',
					angle: 'random(-30,-80)',
					gravity: 'random(1600, 2000)'
				},
				scale: 1,
				duration: 1.4,
				delay: 'random(0, 0.1)',
				ease: 'power2.out',
				onComplete: () => {
					this.papers = this.papers.filter((p) => p !== paper);
				}
			});
		}
	}
}
