import gsap from 'gsap';
import { game, lose } from '../canvas.js';
import { energy } from '../constants.js';

export class EnergyBar {
	constructor(player) {
		this.status = energy;

		this.DOM = {};
		this.DOM.bar = document.querySelector('.energy-progress');
		this.DOM.color = document.querySelector('.energy-color');

		this.color;

		this.player = player;

		this.set();
	}

	set() {
		gsap.to(this.DOM.bar, {
			scaleX: this.status / 100,
			duration: 2
		});

		if (this.status < 50) {
			this.color = '#e03838'; // red
			this.player.speed = 2;
		} else if (this.status > 80) {
			this.color = '#1ad866';
			this.player.speed = 15;
		} else {
			this.color = '#d8d81a';
			this.player.speed = 10;
		}
		gsap.set(this.DOM.color, {
			fill: this.color
		});
	}

	update(amount) {
		if (this.status === 0 || this.status > 100) return;

		const clamp = gsap.utils.clamp(0, 100);
		let newStatus = clamp((this.status += amount));
		this.status = newStatus;

		this.set();

		if (this.status <= 0) {
			game.disableUserInput = true;
			this.player.setState('death', null, { override: true });
			gsap.delayedCall(2, () => lose());
			return;
		}
	}
}
