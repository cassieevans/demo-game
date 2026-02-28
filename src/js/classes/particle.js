import { gravity } from '../constants.js';

export class Particle {
	constructor({
		c,
		position,
		velocity,
		radius,
		color = '#C65DF4',
		fireball = true
	}) {
		this.c = c;
		this.position = { x: position.x, y: position.y };
		this.velocity = { x: velocity.x, y: velocity.y };
		this.radius = radius;
		this.color = color;
		this.fireball = fireball;
	}

	draw() {
		this.c.save();
		this.c.beginPath();
		this.c.arc(
			this.position.x,
			this.position.y,
			this.radius,
			0,
			Math.PI * 2,
			false
		);
		this.c.fillStyle = this.color;
		this.c.fill();
		this.c.closePath();
		this.c.restore();
	}

	update() {
		this.draw();
		this.position.x += this.velocity.x;
		this.position.y += this.velocity.y;
	}
}
