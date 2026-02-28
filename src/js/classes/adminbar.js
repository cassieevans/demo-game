import gsap from 'gsap';
const adminCount = 4;

export class AdminBar {
	constructor() {
		this.status = adminCount;
		this.DOM = {};
		this.DOM.container = document.querySelector('.admin-tasks');

		const baseImg = this.DOM.container.querySelector('img');
		this.baseImg = baseImg.cloneNode(true);

		this.DOM.container.innerHTML = '';
		for (let i = 0; i < adminCount; i++) {
			const clone = this.baseImg.cloneNode(true);
			this.DOM.container.appendChild(clone);
		}
		this.DOM.tasks = gsap.utils.toArray('.admin-tasks img');
	}

	update(amount) {
		const times = Math.abs(amount);
		for (let i = 0; i < times; i++) {
			if (amount > 0) {
				this.add();
			} else {
				this.complete();
			}
		}
	}

	add() {
		const clone = this.baseImg.cloneNode(true);
		this.DOM.container.appendChild(clone);
		this.DOM.tasks = gsap.utils.toArray('.admin-tasks img');
		this.status += 1;
		gsap.fromTo(
			clone,
			{ scale: 0, rotation: -360, opacity: 0 },
			{ scale: 1, rotation: 0, opacity: 1 }
		);
	}

	complete() {
		if (this.status <= 0) return;
		const index = this.status - 1;
		this.status -= 1;
		gsap.to(this.DOM.tasks[index], {
			rotation: 'random([-360, 360])',
			scale: 0,
			opacity: 0,
			duration: 0.8,
			delay: 1.2,
			ease: 'back.in',
			onComplete: () => {
				this.DOM.tasks[index].remove();
			}
		});
	}
}
