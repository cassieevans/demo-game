// SparkleEmitter.js
import gsap from 'gsap';

class Sparkle {
	constructor({ offsetX, offsetY, color }) {
		this.offsetX = offsetX;
		this.offsetY = offsetY;
		this.size = gsap.utils.random([5, 10, 15]);
		this.opacity = 1;
		this.y = gsap.utils.random([0, -50, -80]);
		this.x = 0;
		this.done = false;

		this.color = gsap.utils.random(['#fff', color]);

		this.anim = gsap.timeline({
			onComplete: () => {
				this.done = true;
			}
		});

		this.anim
			.to(this, {
				y: 'random(-200, -100)',
				x: 'random(-100, 100)',
				duration: 1,
				ease: 'power1.out'
			})
			.to(
				this,
				{
					opacity: 0,
					duration: 0.4
				},
				'0.5'
			);
	}

	draw(c, baseX, baseY) {
		c.save();
		c.globalAlpha = this.opacity;
		c.fillStyle = this.color;

		// Draw square sparkle at the relative offset from base position
		c.fillRect(
			baseX + this.offsetX + this.x,
			baseY + this.offsetY + this.y,
			this.size,
			this.size
		);

		c.restore();
	}
}

export class SparkleEmitter {
	constructor({ c, targetObject, color, frequency = 150 }) {
		this.c = c;
		this.targetObject = targetObject; // object with `.position.x/y`
		this.frequency = frequency;

		this.sparkles = [];
		this.emitting = false;
		this.color = color;

		this._loop = this._loop.bind(this);
	}

	start() {
		if (this.emitting) return;
		this.emitting = true;
		this._loop();
	}

	stop() {
		this.emitting = false;
	}

	_loop() {
		if (!this.emitting) return;

		const sparkle = new Sparkle({
			offsetX: (Math.random() - 0.5) * 20,
			offsetY: (Math.random() - 0.5) * 20,
			color: this.color
		});
		this.sparkles.push(sparkle);

		setTimeout(this._loop, this.frequency + Math.random() * 50);
	}

	update() {
		this.sparkles = this.sparkles.filter((s) => !s.done);
	}

	draw() {
		const { x, y } = this.targetObject.position;

		for (const s of this.sparkles) {
			s.draw(
				this.c,
				x + this.targetObject.width / 2,
				y + this.targetObject.height / 2
			);
		}
	}
}
