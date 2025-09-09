// intro.js
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';

import { init, initEvents } from './canvas.js';
import { showSprites, intro } from './constants.js';

gsap.registerPlugin(TextPlugin);

function createGrid() {
	const size = 150;

	const svg = document.getElementById('grid');

	const width = window.innerWidth;
	const height = window.innerHeight;

	svg.setAttribute('width', size);
	svg.setAttribute('height', size);

	svg.innerHTML = '';

	const cols = Math.ceil(width / size);
	const rows = Math.ceil(height / size);

	for (let y = 0; y < rows; y++) {
		for (let x = 0; x < cols; x++) {
			const rect = document.createElementNS(
				'http://www.w3.org/2000/svg',
				'rect'
			);
			rect.setAttribute('x', x * size);
			rect.setAttribute('y', y * size);
			rect.setAttribute('width', size);
			rect.setAttribute('height', size);
			rect.setAttribute(
				'fill',
				gsap.utils.random(['#518E8F', '#7f86a1', '#8AA1A5'])
			);
			rect.setAttribute('opacity', 0);
			rect.classList.add('pixel');

			svg.appendChild(rect);
		}
	}
}

export function playIntro() {
	const newText =
		'Welcome Back to the office. You have a lot of work to catch up on... The trello tickets have got OUT OF CONTROL';

	let typing = gsap.to('#text', {
		text: newText,
		ease: 'none',
		duration: 8
	});

	let cursorBlink = gsap.to('#cursor', {
		keyframes: {
			opacity: [1, 0, 1]
		},
		duration: 0.4,
		repeat: -1,
		repeatDelay: 0.4,
		ease: 'none'
	});

	let button = document.querySelector('.button');
	button.addEventListener('click', (e) => {
		typing.kill();
		gsap.to('.button', { autoAlpha: 0, scale: 0, ease: 'back.in' });

		gsap.set('#text', {
			text: 'Type to reply...',
			ease: 'none',
			duration: 10
		});
	});

	let time = 0;

	document.addEventListener('keyup', typeNonsense);

	function typeNonsense(e) {
		if (e.key === 'Escape') {
			transition.timeScale(100).play();
			document.removeEventListener('keyup', typeNonsense);
		}
		time++;
		typeJargon.seek(time / 10);
		if (time >= 100) {
			transition.play();
			document.removeEventListener('keyup', typeNonsense);
		}
	}

	let jargon =
		'synergestic actionables, onboard an albatross, parking lot for now - hammer it out all hands on deck. Touch base off-line and circle back.';

	let typeJargon = gsap
		.timeline({
			paused: true,
			onComplete: () => {}
		})
		.to('#text', {
			text: '',
			ease: 'none',
			duration: 0.1
		})
		.to('#text', {
			text: jargon,
			ease: 'none',
			duration: 10
		});

	let transition = gsap.timeline({
		paused: true
	});

	transition
		.to('.pixel', {
			opacity: 1,
			duration: 0.5,
			ease: 'expo.out',
			stagger: {
				from: 'random',
				amount: 0.5
			},
			onComplete: () => {
				console.log('onComplete');
				if (showSprites) {
					console.log('showsprites');
					gsap.to('.stats .bar', {
						opacity: 1,
						delay: 1,
						stagger: 0.1,
						x: 10
					});
				}
				gsap.to('.canvas', { opacity: 1 });

				gsap.set('.intro', {
					autoAlpha: 0
				});

				gsap.delayedCall(1, () => {
					init();
					initEvents();
				});
			}
		})
		.to('.pixel', {
			opacity: 0,
			duration: 0.5,
			ease: 'expo.out',
			stagger: {
				from: 'random',
				amount: 0.5
			}
		});
}

if (intro) {
	gsap.set('.intro', { autoAlpha: 1 });
	createGrid();
	playIntro();
} else {
	if (showSprites) {
		gsap.set('.canvas, .stats', { autoAlpha: 1 });
	} else {
		gsap.set('.canvas', { autoAlpha: 1 });
	}

	gsap.set('.intro', { autoAlpha: 0 });
	init();
	initEvents();
}
