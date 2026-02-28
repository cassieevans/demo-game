import { gsap } from 'gsap';

export let floatingTexts = [];

export class FloatingText {
	constructor({ c, x, y, text, color }) {
		if (
			text === '-1 psychic damage' &&
			floatingTexts.filter((t) => t.text === '-1 psychic damage').length >= 2
		) {
			return;
		}
		this.c = c;
		this.x = x;
		this.y = y + 100;
		this.text = text;
		this.color = color;
		this.opacity = 1;

		this.originalY = y;

		this.timeline = gsap.timeline({
			onComplete: () => {
				// Remove from global floatingTexts array
				floatingTexts = floatingTexts.filter((t) => t !== this);
			}
		});

		this.timeline
			.to(this, {
				y: '-=400',
				duration: 2.5,
				ease: 'power1.out'
			})
			.to(
				this,
				{
					opacity: 0,
					duration: 0.5,
					ease: 'rough'
				},
				'-=1'
			);
	}

	draw() {
		if (!this.c) return;
		this.c.save();
		this.c.globalAlpha = this.opacity;
		this.c.font = '40px PixelFlicker';
		this.c.fillStyle = this.color;
		this.c.fillText(this.text, this.x, this.y);
		this.c.restore();
	}
}
