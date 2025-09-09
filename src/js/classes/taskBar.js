import gsap from 'gsap';
import { trelloCount } from '../constants.js';

export class TaskBar {
	constructor() {
		this.status = trelloCount;
		this.DOM = {};
		this.DOM.container = document.querySelector('.trello-tasks');

		const baseImg = this.DOM.container.querySelector('img');
		this.DOM.container.innerHTML = '';

		for (let i = 0; i < trelloCount + 1; i++) {
			const clone = baseImg.cloneNode(true); // true means deep clone
			this.DOM.container.appendChild(clone);
		}

		this.DOM.tasks = gsap.utils.toArray('.trello-tasks img');
	}

	complete() {
		this.status -= 1;
		gsap.to(this.DOM.tasks[this.status + 1], {
			rotation: -360,
			scale: 0
		});
	}
}
