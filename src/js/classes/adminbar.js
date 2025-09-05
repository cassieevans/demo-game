import gsap from 'gsap';

export class AdminBar {
	constructor() {
		this.status = 50;

		this.DOM = {};
		this.DOM.tasks = document.querySelectorAll('.admin-tasks img');

		this.set();
		this.progress = gsap.fromTo(
			this.DOM.tasks,
			{
				opacity: 0,
				rotation: -360,
				scale: 0
			},
			{
				opacity: 1,
				rotation: 0,
				scale: 1,
				stagger: 0.5,
				paused: true,
				ease: 'none'
			}
		);

		console.log('AdminBar initialized', this);
		this.set();
	}

	set() {
		gsap.to(this.progress, {
			progress: this.status / 100
		});
	}

	complete() {
		console.log(this.status);
		if (this.status === 0) return;
		this.status -= 10;

		if (this.status === 0) {
			console.log('DONE');
		}

		this.set();
	}

	create() {
		this.status = 100;
		this.set();
	}
}
