import { gsap } from 'gsap';

import { Player } from './classes/player.js';
import { Coworker } from './classes/coworker.js';
import { Printer } from './classes/printer.js';
import { Platform } from './classes/platform.js';
import { Desk } from './classes/desk.js';
import { Coffee } from './classes/coffee.js';
import { Trello } from './classes/trello.js';
import { Enemy } from './classes/enemy.js';
import { AdminBar } from './classes/adminbar.js';
import { TaskBar } from './classes/taskbar.js';
import { EnergyBar } from './classes/energybar.js';
import { Elevator } from './classes/elevator.js';
import { PowerUp } from './classes/powerup.js';
import { GenericThing } from './classes/genericThing.js';
import { FloatingText, floatingTexts } from './classes/floatingText.js';
import { Particle } from './classes/particle.js';
import { SlopGun } from './classes/slopgun.js';
import { Slopper } from './classes/slopper.js';
import { WaterCooler } from './classes/watercooler.js';

import { createImage, createImageAsync } from './utils/images.js';

import {
	isOnTopOfPlatform,
	collisionTop,
	collisionSide,
	collisionLeftOrRight,
	hitBottomOfPlatform,
	hitSideOfPlatform,
	objectsTouch
} from './utils/collisions.js';

let background = new URL('../img/background.png', import.meta.url);
let floorPlatform = new URL('../img/floor.png', import.meta.url);
let cubicleOne = new URL('../img/cubicle-pc-off.png', import.meta.url);
let cubicleTwo = new URL('../img/cubicle-pc-on.png', import.meta.url);

import { audio } from './audio.js';
import {
	gravity,
	floor,
	showSprites,
	scrollMax,
	taskCount,
	enemyFrequency,
	power,
	enemy,
	showStats,
	invincible
} from './constants.js';

const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let player;
let coworker;
let printer;
let desk;
let coffee;
let slopGun;
let slopper;
let waterCooler;
let elevator;
let platforms = [];
let genericThings = [];
let trellos = [];
let enemies = [];
let powerUps = [];
let particles = [];

let admin;
let tasks;
let energy;

let lastKey;
let keys;

let scrollOffset;
let game;

function lose() {
	init();
}

async function init() {
	player = new Player({
		c,
		canvas,
		y: canvas.height - floor - 400
	});

	keys = {
		right: {
			pressed: false
		},
		left: {
			pressed: false
		},
		up: {
			pressed: false
		},
		down: {
			pressed: false
		}
	};

	scrollOffset = 0;

	game = {
		disableUserInput: false
	};

	admin = new AdminBar();
	tasks = new TaskBar();
	energy = new EnergyBar(player);

	platforms = [];
	trellos = [];
	enemies = [];
	powerUps = [];
	genericThings = [];
	particles = [];
	printer = null;
	slopper = null;
	desk = null;
	coffee = null;
	elevator = null;
	slopGun = null;

	let floorPlatformImage = await createImageAsync(floorPlatform);
	let cubicleOneImage = await createImageAsync(cubicleOne);
	let cubicleTwoImage = await createImageAsync(cubicleTwo);

	for (let i = 0; i < taskCount; i++) {
		trellos.push(
			new Trello({
				c,
				canvas,
				position: {
					x: gsap.utils.random(900, 3000),
					y: 100
				},
				velocity: {
					x: gsap.utils.random([-0.5, 0.5]),
					y: 0
				},
				distance: {
					limit: 500,
					traveled: 0
				}
			})
		);
	}

	// printer = new Printer({
	// 	c,
	// 	x: 2000,
	// 	y: canvas.height - floor,
	// 	block: false,
	// 	text: 'printer'
	// });

	// energy boosts
	// coffee = new Coffee({
	// 	c,
	// 	x: 3200,
	// 	y: canvas.height - floor,
	// 	block: false
	// });
	// waterCooler = new WaterCooler({
	// 	c,
	// 	x: 930,
	// 	y: canvas.height - floor,
	// 	block: false
	// });

	// POWERUPS;
	if (power === 'ticket') {
		powerUps = [
			new PowerUp({
				c,
				canvas,
				position: {
					x: 3600,
					y: canvas.height - 700
				},
				energy,
				admin,
				player
			})
		];
	}

	if (power == 'coworker') {
		coworker = new Coworker({
			c,
			canvas,
			position: {
				x: 3900,
				y: canvas.height - floor - 200
			},
			velocity: {
				x: 1,
				y: 0
			},
			energy,
			admin
		});
	}

	if (power == 'ai') {
		slopGun = new SlopGun({
			c,
			x: 400,
			y: canvas.height - floor
		});
	}

	desk = new Desk({
		c,
		x: 6000,
		y: canvas.height - floor,
		block: false,
		text: 'desk'
	});

	elevator = new Elevator({
		c,
		x: 100,
		y: canvas.height - floor,
		block: false,
		player
	});

	if (enemy === 'ai') {
		slopper = new Slopper({
			c,
			x: 300,
			y: canvas.height - floor,
			block: false,
			onSpawn: () => {
				if (waterCooler) waterCooler.advance();
				console.log('spawn');
				enemies.push(
					new Enemy({
						c,
						canvas
					})
				);
			}
		});
	}

	genericThings = [
		new GenericThing({
			c,
			canvas,
			x: -1,
			y: -1,
			image: createImage(background)
		})
	];

	let gap = 250;

	platforms = [
		new Platform({
			c,
			x: 0,
			y: canvas.height - floorPlatformImage.height,
			image: floorPlatformImage,
			block: true
		}),
		new Platform({
			c,
			x: floorPlatformImage.width + gap,
			y: canvas.height - floorPlatformImage.height,
			image: floorPlatformImage,
			block: true
		}),
		new Platform({
			c,
			x: floorPlatformImage.width * 2 + gap,
			y: canvas.height - floorPlatformImage.height,
			image: floorPlatformImage,
			block: true
		}),
		new Platform({
			c,
			x: 1000,
			y: canvas.height - cubicleOneImage.height - floor,
			image: cubicleOneImage,
			block: false
		}),
		new Platform({
			c,
			x: 1000 + cubicleOneImage.width - 10,
			y: canvas.height - cubicleTwoImage.height - floor,
			image: cubicleTwoImage,
			block: false
		}),
		new Platform({
			c,
			x: 3200 + cubicleOneImage.width - 10,
			y: canvas.height - cubicleTwoImage.height - floor,
			image: cubicleTwoImage,
			block: false
		}),
		new Platform({
			c,
			x: 4500,
			y: canvas.height - cubicleOneImage.height - floor,
			image: cubicleOneImage,
			block: false
		}),
		new Platform({
			c,
			x: 4500 + cubicleOneImage.width - 10,
			y: canvas.height - cubicleTwoImage.height - floor,
			image: cubicleTwoImage,
			block: false
		})
	];

	// enemies
	if (enemy && enemy !== 'ai') {
		console.log('enemy');
		function spawnEnemy() {
			enemies.push(
				new Enemy({
					c,
					canvas
				})
			);
		}
		gsap.to(
			{},
			{
				duration: 1,
				repeatDelay: 4,
				repeat: -1,
				onRepeat: () => {
					console.log('enemy spawn');
					spawnEnemy();
				}
			}
		);
	}

	if (showStats) {
		gsap.set('.stats .bar', { autoAlpha: 1 });
	}

	gsap.ticker.add(updatePositions);

	scrollOffset = 0;
}

// Here be dragons!
function updatePositions() {
	// clear canvas
	c.fillStyle = '#8aa1a4';
	c.fillRect(0, 0, canvas.width, canvas.height);

	genericThings.forEach((genericThing) => {
		genericThing.update();
		genericThing.velocity.x = 0;
	});

	platforms.forEach((platform) => {
		platform.update();
		platform.velocity.x = 0;
	});

	if (coworker) {
		coworker.update();
		const side = collisionLeftOrRight({ object1: player, object2: coworker });

		if (
			(side === 'left' || side === 'right') &&
			lastKey === 'space' &&
			coworker.canChat
		) {
			coworker.talkDirection = side;
			coworker.setState('talk');
		}
	}

	powerUps.forEach((powerUp, index) => {
		powerUp.update();

		if (objectsTouch({ object1: player, object2: powerUp })) {
			powerUp.collect();
		}
	});

	[printer, coffee, waterCooler, elevator, desk, slopGun, slopper].forEach(
		(item) => {
			if (!item) return;
			item.update?.();
			if ('velocity' in item && item.velocity) {
				item.velocity.x = 0;
			}
		}
	);

	enemies.forEach((enemy, index) => {
		enemy.update();

		// Remove if off-screen (fallen off canvas)
		if (enemy.position.y > canvas.height + enemy.height) {
			enemies.splice(index, 1);
			return;
		}

		if (
			objectsTouch({ object1: player, object2: enemy }) &&
			!enemy.isColliding
		) {
			enemy.isColliding = true;
			if (!invincible) {
				player.setState('damage', null, { text: enemy.damageText });
				energy.update(-10);
			}
		}
	});

	player.update();

	trellos.forEach((trello, index) => {
		trello.update();

		if (trello.position.y > canvas.height + trello.height) {
			trellos.splice(index, 1);
			tasks.complete();
			return;
		}

		if (
			collisionTop({
				object1: player,
				object2: trello
			})
		) {
			if (trello.isCompleted) return;
			player.trellosCompleted++;
			trello.die(player.trellosCompleted);
		}

		if (collisionSide({ object1: player, object2: trello })) {
			if (!trello.inflictingDamage && !trello.isCompleted) {
				trello.inflictingDamage = true;
				if (!invincible) {
					player.setState('damage', null, { text: '-1 psychic damage' });
					energy.update(-10);
					player.color = 'red';
				}
			}
		} else {
			if (trello.inflictingDamage) {
				trello.inflictingDamage = false;
				player.color = '#d2d6d8';
				player.setState('idle', null, { override: true });
			}
		}
	});

	// update and draw particles
	particles.forEach((particle, index) => {
		particle.update();

		// remove if off screen
		if (
			particle.position.x > canvas.width + 50 ||
			particle.position.x < -50 ||
			particle.position.y > canvas.height + 50
		) {
			particles.splice(index, 1);
		}

		// hit a trello?
		trellos.forEach((trello) => {
			if (
				!trello.isCompleted &&
				particle.position.x + particle.radius >= trello.position.x &&
				particle.position.x - particle.radius <=
					trello.position.x + trello.width &&
				particle.position.y + particle.radius >= trello.position.y &&
				particle.position.y - particle.radius <=
					trello.position.y + trello.height
			) {
				particles.splice(index, 1);
				player.trellosCompleted++;
				trello.die();
				admin.update(3);
			}
		});
	});

	floatingTexts.forEach((text) => text.draw());

	// scrolling code starts
	let hitSide = false;
	if (
		keys.right.pressed &&
		(player.position.x < canvas.width * 0.5 ||
			(scrollOffset >= scrollMax &&
				player.position.x < canvas.width - player.width))
	) {
		player.velocity.x = player.speed;
	} else if (
		(keys.left.pressed && player.position.x > 100) ||
		(keys.left.pressed && scrollOffset === 0 && player.position.x > 0)
	) {
		player.velocity.x = -player.speed;
	} else {
		player.velocity.x = 0;

		if (keys.right.pressed && scrollOffset < scrollMax) {
			for (let i = 0; i < platforms.length; i++) {
				const platform = platforms[i];
				platform.velocity.x = -player.speed;

				if (
					platform.block &&
					hitSideOfPlatform({
						object: player,
						platform
					})
				) {
					platforms.forEach((platform) => {
						platform.velocity.x = 0;
					});

					hitSide = true;
					break;
				}
			}

			if (!hitSide) {
				scrollOffset += player.speed;

				genericThings.forEach((genericThing) => {
					genericThing.velocity.x = -player.speed * 0.66;
				});

				trellos.forEach((trello) => {
					trello.position.x -= player.speed;
				});

				enemies.forEach((enemy) => {
					enemy.position.x -= player.speed;
				});

				if (coworker) {
					coworker.position.x -= player.speed;
				}

				powerUps.forEach((powerUp) => {
					powerUp.position.x -= player.speed;
				});

				particles.forEach((particle) => {
					particle.position.x -= player.speed;
				});

				[
					printer,
					coffee,
					waterCooler,
					elevator,
					desk,
					slopGun,
					slopper
				].forEach((item) => {
					if (item?.position && typeof item.position.x === 'number') {
						item.position.x -= player.speed;
					}
				});
			}
		} else if (keys.left.pressed && scrollOffset > 0) {
			for (let i = 0; i < platforms.length; i++) {
				const platform = platforms[i];
				platform.velocity.x = player.speed;

				if (
					platform.block &&
					hitSideOfPlatform({
						object: player,
						platform
					})
				) {
					platforms.forEach((platform) => {
						platform.velocity.x = 0;
					});

					hitSide = true;
					break;
				}
			}

			if (!hitSide) {
				scrollOffset -= player.speed;

				genericThings.forEach((genericThing) => {
					genericThing.velocity.x = player.speed * 0.66;
				});

				trellos.forEach((trello) => {
					trello.position.x += player.speed;
				});

				enemies.forEach((enemy) => {
					enemy.position.x += player.speed;
				});

				particles.forEach((particle) => {
					particle.position.x += player.speed;
				});

				if (coworker) {
					coworker.position.x += player.speed;
				}

				powerUps.forEach((powerUp) => {
					powerUp.position.x += player.speed;
				});

				[
					elevator,
					printer,
					coffee,
					waterCooler,
					desk,
					slopGun,
					slopper
				].forEach((item) => {
					if (item?.position && typeof item.position.x === 'number') {
						item.position.x += player.speed;
					}
				});
			}
		}
	}

	// slopgun pickup - standalone, outside platforms loop
	if (
		slopGun &&
		!slopGun.collected &&
		objectsTouch({ object1: player, object2: slopGun })
	) {
		slopGun.collect(player);
	}

	// platform and printer collision detection
	[...platforms, printer, coffee, waterCooler, desk].forEach((platform) => {
		if (!platform) return;
		if (!platform.position) return;

		if (
			isOnTopOfPlatform({
				object: player,
				platform
			})
		) {
			player.velocity.y = 0;

			if (player.state === 'jump') {
				player.setState('land');

				if (platform.isPrinter && admin.status > 0) {
					platform.print();
					admin.update(-1);
					player.setState('damage', null, { text: '-1 admin fatigue' });
					energy.update(-10);
				}
			}
		}

		if (
			platform.block &&
			hitBottomOfPlatform({
				object: player,
				platform
			})
		) {
			player.velocity.y = -player.velocity.y;
		}

		if (
			platform.block &&
			hitSideOfPlatform({
				object: player,
				platform
			})
		) {
			player.velocity.x = 0;
		}

		if (
			platform.isCoffee &&
			hitSideOfPlatform({
				object: player,
				platform
			})
		) {
			if (
				energy.status < 100 &&
				player.state !== 'drink' &&
				lastKey === 'space'
			) {
				player.setState('drink');
				energy.update(100);
				platform.drink();
				lastKey = null;
			}
		}

		if (
			platform.isWaterCooler &&
			hitSideOfPlatform({ object: player, platform })
		) {
			if (
				energy.status < 100 &&
				player.state !== 'drink' &&
				lastKey === 'space'
			) {
				console.log(platform.isEmpty);
				if (!platform.isEmpty) {
					player.setState('drink');
				}
				platform.drink(player, energy);
				lastKey = null;
			}
		}

		if (
			platform.isDesk &&
			hitSideOfPlatform({
				object: player,
				platform
			})
		) {
			if (player.canTriggerDeskAction && lastKey === 'space') {
				player.canTriggerDeskAction = false;

				if (admin.status <= 0 && tasks.status <= 0) {
					player.setState('punch');
					floatingTexts.push(
						new FloatingText({
							c,
							x: player.position.x,
							y: player.position.y,
							text: 'All up to date!',
							color: '#3eaa69'
						})
					);
				} else {
					floatingTexts.push(
						new FloatingText({
							c,
							x: player.position.x - 200,
							y: player.position.y - 300,
							text: 'oh no, more work to finish',
							color: '#e03838'
						})
					);
					player.setState('death');
					gsap.delayedCall(3, () => {
						player.setState('idle', null, { override: true });
						player.canTriggerDeskAction = true;
					});
				}
			}
		}

		trellos.forEach((item) => {
			if (
				isOnTopOfPlatform({
					object: item,
					platform
				})
			)
				item.velocity.y = 0;
		});

		if (coworker) {
			if (
				isOnTopOfPlatform({
					object: coworker,
					platform
				})
			)
				coworker.velocity.y = 0;
		}
	});

	// lose condition
	if (player.position.y > canvas.height) {
		lose();
	}

	// sprite jump
	if (player.velocity.y !== 0) return;
}

function initEvents() {
	addEventListener('keydown', ({ keyCode }) => {
		if (game.disableUserInput) return;

		switch (keyCode) {
			case 65:
			case 37:
				keys.left.pressed = true;
				lastKey = 'left';
				player.isLeft = true;

				if (player.currentSprite !== player.sprites.run.left) {
					player.setState('run', 'left');
				}

				break;

			case 83:
			case 40:
				lastKey = 'down';
				break;

			case 68:
			case 39:
				keys.right.pressed = true;
				lastKey = 'right';
				player.isLeft = false;

				if (player.currentSprite !== player.sprites.run.right) {
					player.setState('run', 'right');
				}

				break;

			case 87:
			case 38:
				lastKey = 'up';

				if (!keys.up.pressed && player.jumpCount < player.maxJumps) {
					keys.up.pressed = true;
					player.velocity.y -= 30;
					player.setState('jump', player.isLeft ? 'left' : 'right');
					player.jumpCount++;
				}

				break;

			case 32:
				lastKey = 'space';

				break;

			case 70:
				if (!player.powerUps.slopGun) break;

				player.setState('shoot', player.isLeft ? 'left' : 'right');
				if (waterCooler) waterCooler.advance();

				const bulletVelocity = player.isLeft ? -20 : 20;
				particles.push(
					new Particle({
						c,
						position: {
							x: player.position.x + player.width / 2,
							y: player.position.y + 115
						},
						velocity: {
							x: bulletVelocity,
							y: 0
						},
						radius: 10,
						color: '#C65DF4'
					})
				);
				break;
		}
	});

	addEventListener('keyup', ({ keyCode }) => {
		switch (keyCode) {
			case 65:
			case 37:
				keys.left.pressed = false;
				player.setState('idle');
				break;

			case 83:
			case 40:
				keys.down.pressed = false;
				break;

			case 68:
			case 39:
				keys.right.pressed = false;
				player.setState('idle');
				break;

			case 87:
			case 38:
				keys.up.pressed = false;
				break;
		}
	});
}

export { init, initEvents, game, trellos, lose, keys, coffee, particles };
