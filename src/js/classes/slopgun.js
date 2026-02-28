import { createImage } from '../utils/images.js';
import { CustomWiggle } from 'gsap/CustomWiggle';
let spriteSlopGun = new URL('../../img/slopGun.png', import.meta.url);
import gsap from 'gsap';
import { showSprites } from '../constants.js';
import { floatingTexts, FloatingText } from './floatingText.js';

gsap.registerPlugin(CustomWiggle);

export class SlopGun {
	constructor({ c, x, y }) {
		this.c = c;
		this.position = { x, y };
		this.velocity = { x: 0 };
		this.image = createImage(spriteSlopGun);
		this.width = 120;
		this.height = 60;
		this.position.y = y - this.height;
		this.isSlopGun = true;
		this.collected = false;

		// wiggle
		this.rotation = 0;
		CustomWiggle.create('gunWiggle', { wiggles: 6, type: 'uniform' });
		gsap.to(this, {
			rotation: 0.15,
			ease: 'gunWiggle',
			duration: 1.5,
			repeat: -1,
			repeatDelay: 2,
			transformOrigin: 'center bottom'
		});
	}

	draw() {
		if (this.collected) return;
		this.c.save();
		this.c.translate(
			this.position.x + this.width / 2,
			this.position.y + this.height / 2
		);
		this.c.rotate(this.rotation);
		if (showSprites) {
			this.c.drawImage(
				this.image,
				-this.width / 2,
				-this.height / 2,
				this.width,
				this.height
			);
		} else {
			this.c.fillStyle = '#C65DF4';
			this.c.fillRect(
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
	}

	collect(player) {
		if (this.collected) return;
		this.collected = true;

		player.powerUps.slopGun = true;

		floatingTexts.push(
			new FloatingText({
				c: this.c,
				x: this.position.x,
				y: 400,
				text: '+1 Pump Action Slopgun. 🔫',
				color: '#8c2173ff'
			})
		);
		0;
		gsap.to(this, {
			rotation: Math.PI * 2,
			duration: 0.4,
			ease: 'power2.out'
		});
	}
}
