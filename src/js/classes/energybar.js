import gsap from 'gsap';

export class EnergyBar {
	constructor(player) {
		this.status = 70;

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

	add(amount = 10) {
		if (this.status === 100) return;
		console.log('energy full');
		this.status += amount;

		if (this.status === 100) {
			console.log('DONE');
		}

		this.set();
	}

	zap(amount = 5) {
		if (this.status === 0) return;

		console.log('amount', this.status);

		this.status -= amount;
		if (this.status === 0) {
			console.log('energy gone DEAD');
			this.player.die();
			return;
		}

		this.set();
	}
}
