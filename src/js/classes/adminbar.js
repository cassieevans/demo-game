import gsap from 'gsap';

export class AdminBar {
	constructor() {
		this.DOM = {};
		this.DOM.tasks = document.querySelectorAll('.admin-tasks img');

		this.status = this.DOM.tasks.length;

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
		this.set(0.01);
	}

	set(duration = 0.3) {
		gsap.to(this.progress, {
			progress: this.status / this.DOM.tasks.length,
			duration: duration,
			ease: 'none'
		});
	}

	update(amount) {
		if (this.status === 0 || this.status > this.DOM.tasks.length) return;

		let newStatus = (this.status += amount);
		this.status = newStatus;

		this.set();
	}
}
