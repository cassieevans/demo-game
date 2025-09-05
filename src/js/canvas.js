import { gsap } from 'gsap';
import { RoughEase } from 'gsap/EasePack';

import { Printer } from './classes/printer.js';
import { Coffee } from './classes/coffee.js';
import { Trello } from './classes/trello.js';
import { AdminBar } from './classes/adminbar.js';
import { EnergyBar } from './classes/energybar.js';
import { Elevator } from './classes/elevator.js';
import { PowerUp } from './classes/powerup.js';

import { createImage, createImageAsync } from './utils/images.js';

import {
	isOnTopOfPlatform,
	collisionTop,
	collisionSide,
	isOnTopOfPlatformCircle,
	hitBottomOfPlatform,
	hitSideOfPlatform,
	objectsTouch
} from './utils/collisions.js';

let platform = new URL('../img/platform.png', import.meta.url);
let background = new URL('../img/background.png', import.meta.url);
let platformSmallTall = new URL(
	'../img/platformSmallTall.png',
	import.meta.url
);

let block = new URL('../img/block.png', import.meta.url);
let blockTri = new URL('../img/blockTri.png', import.meta.url);

let mdPlatform = new URL('../img/mdPlatform.png', import.meta.url);
let lgPlatform = new URL('../img/lgPlatform.png', import.meta.url);
let tPlatform = new URL('../img/tPlatform.png', import.meta.url);
let xtPlatform = new URL('../img/xtPlatform.png', import.meta.url);

let spriteRunLeft = new URL('../img/run-left.png', import.meta.url);
let spriteRunRight = new URL('../img/run-right.png', import.meta.url);
let spriteIdleLeft = new URL('../img/idle-left.png', import.meta.url);
let spriteIdleRight = new URL('../img/idle-right.png', import.meta.url);

let spriteJumpRight = new URL('../img/jump-right.png', import.meta.url);
let spriteJumpLeft = new URL('../img/jump-left.png', import.meta.url);
let spriteLandRight = new URL('../img/land-right.png', import.meta.url);
let spriteLandLeft = new URL('../img/land-left.png', import.meta.url);

let spriteDamage = new URL('../img/damage.png', import.meta.url);
let spriteDeath = new URL('../img/die.png', import.meta.url);

let spriteDrinkCoffee = new URL('../img/coffee-right.png', import.meta.url);

import { audio } from './audio.js';
import { gravity, floor, showSprites } from './constants.js';

gsap.registerPlugin(RoughEase);

const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Player {
	constructor({ y }) {
		this.speed = 10;
		this.isJumping = false;
		this.isLeft = false;

		this.jumpCount = 0;
		this.maxJumps = 2;

		this.position = {
			x: 100,
			y
		};
		this.velocity = {
			x: 0,
			y: 0
		};

		this.width = 75;
		this.height = 300;

		this.image = createImage(spriteIdleRight);
		this.frames = 0;
		this.sprites = {
			idle: {
				right: createImage(spriteIdleRight),
				left: createImage(spriteIdleLeft)
			},
			run: {
				right: createImage(spriteRunRight),
				left: createImage(spriteRunLeft)
			},
			jump: {
				right: createImage(spriteJumpRight),
				left: createImage(spriteJumpLeft)
			},
			land: {
				right: createImage(spriteLandRight),
				left: createImage(spriteLandLeft)
			},
			damage: createImage(spriteDamage),
			death: createImage(spriteDeath),
			drink: createImage(spriteDrinkCoffee)
		};

		this.currentSprite = this.sprites.idle.right;
		this.currentFrames = 6;

		this.currentCropWidth = 384;

		this.invincible = false;
		this.isHurting = false;
		this.isDead = false;
		this.isDrinking = false;

		this.opacity = 1;
		this.trellosCompleted = 0;

		this.frames = 0;

		this.anim;
		this.animInProgress = false;

		this.color = 'rgba(255, 0, 0, 0)';

		this.idle();
	}

	draw() {
		const drawWidth = this.width * 4;
		const drawOffsetX = (drawWidth - this.width) / 2;

		c.save();
		c.globalAlpha = this.opacity;
		c.fillStyle = this.color;
		c.fillRect(this.position.x, this.position.y, this.width, this.height);
		c.drawImage(
			this.currentSprite,
			this.currentCropWidth * this.frames,
			0,
			this.currentCropWidth,
			280,
			this.position.x - drawOffsetX,
			this.position.y,
			drawWidth,
			this.height
		);
		c.restore();
	}

	update() {
		this.draw();
		this.position.x += this.velocity.x;
		this.position.y += this.velocity.y;

		if (this.position.y + this.height + this.velocity.y <= canvas.height)
			this.velocity.y += gravity;
	}

	run(direction) {
		if (this.animInProgress) return;
		console.log('Play run anim');
		this.currentSprite =
			direction === 'left' ? this.sprites.run.left : this.sprites.run.right;

		this.anim?.kill();
		this.frames = 0;

		this.anim = gsap.to(this, {
			frames: 7,
			duration: 0.8,
			ease: 'steps(7)',
			repeat: -1
		});
	}

	idle() {
		if (this.animInProgress) return;
		console.log('Play idle anim');
		this.jumpCount = 0; // might need to tidy this

		if (this.isHurting) return;
		this.anim?.kill();
		this.frames = 0;

		this.currentSprite = this.isLeft
			? this.sprites.idle.left
			: this.sprites.idle.right;

		this.anim = gsap.to(this, {
			frames: 5,
			duration: 1,
			ease: 'steps(5)',
			repeat: -1,
			yoyo: true
		});
	}

	land() {
		if (this.animInProgress) return;
		console.log('Play land anim');
		this.jumpCount = 0; // might need to tidy this

		this.anim?.kill();

		console.log('PLAY LAND');

		this.currentSprite = this.sprites.land.right;

		this.anim = gsap.timeline().fromTo(
			this,
			{
				frames: 0
			},
			{
				frames: 3,
				duration: 0.15,
				ease: 'steps(3)'
			}
		);
	}

	damage(text) {
		if (this.isDead) return;
		console.log('Play damage anim');
		this.anim?.kill();

		this.frames = 0;
		this.currentSprite = this.sprites.damage;

		this.anim = gsap.timeline().to(this, {
			frames: 1,
			duration: 0.1,
			ease: 'steps(1)',
			repeat: -1,
			yoyo: true
		});

		// 🆕 Add floating text
		floatingTexts.push(
			new FloatingText({
				x: this.position.x,
				y: this.position.y,
				text: text,
				color: '#e03838'
			})
		);
	}

	drink() {
		if (this.animInProgress) return;

		console.log('Play coffee anim');
		coffee.toggleFrame();

		this.animInProgress = true;
		game.disableUserInput = true;

		this.anim?.kill();

		this.frames = 0;
		this.currentSprite = this.sprites.drink;

		this.anim = gsap.to(this, {
			frames: 6,
			duration: 1,
			ease: 'steps(6)',
			repeat: 1,
			yoyo: true,
			onComplete: () => {
				this.animInProgress = false;
				game.disableUserInput = false;
				coffee.toggleFrame();
				player.idle();
			}
		});

		// 🆕 Add floating text
		floatingTexts.push(
			new FloatingText({
				x: this.position.x,
				y: this.position.y,
				text: 'mmm coffee',
				color: '#3eaa69'
			})
		);
	}

	die() {
		console.log('Play die anim');
		this.isDead = true;
		this.animInProgress = true;
		this.anim?.kill();

		this.currentSprite = this.sprites.death;
		this.frames = 0;

		this.anim = gsap
			.timeline()
			.to(this, {
				frames: 5,
				delay: 0.2,
				duration: 0.4,
				ease: 'steps(5)'
			})
			.add(lose, 1);
	}

	jump(direction) {
		if (player.isJumping || player.isHurting || player.isDead) return;
		console.log('Play jump anim');
		player.isJumping = true;

		player.currentSprite =
			direction === 'left'
				? player.sprites.jump.left
				: player.sprites.jump.right;

		this.anim?.kill();
		this.frames = 0;

		this.anim = gsap.to(this, {
			frames: 1,
			duration: 0.1,
			ease: 'steps(1)'
		});
	}
}

class Platform {
	constructor({ x, y, image, block, text }) {
		this.position = {
			x,
			y
		};

		this.velocity = {
			x: 0
		};

		this.image = image;
		this.width = image.width;
		this.height = image.height;
		this.block = block;
		this.text = text;
	}

	draw() {
		c.drawImage(this.image, this.position.x, this.position.y);

		if (this.text) {
			c.font = '20px Arial';
			c.fillText(this.text, this.position.x, this.position.y);
		}
	}

	update() {
		this.draw();
		this.position.x += this.velocity.x;
	}
}

class GenericObject {
	constructor({ x, y, image }) {
		this.position = {
			x,
			y
		};

		this.velocity = {
			x: 0
		};

		this.image = image;
		this.width = image.width;
		this.height = image.height;
	}

	draw() {
		c.drawImage(this.image, this.position.x, this.position.y);
	}

	update() {
		this.draw();
		this.position.x += this.velocity.x;
	}
}

class FloatingText {
	constructor({ x, y, text, color }) {
		this.x = x;
		this.y = y;
		this.text = text;
		this.color = color;
		this.opacity = 1;

		this.originalY = y;

		this.timeline = gsap.timeline({
			onComplete: () => {
				// Remove from global floatingTexts array
				floatingTexts = floatingTexts.filter((t) => t !== this);
				console.log(floatingTexts);
			}
		});

		this.timeline
			.to(this, {
				y: '-=150',
				duration: 1.5,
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
		c.save();
		c.globalAlpha = this.opacity;
		c.font = '24px PixelFlicker';
		c.fillStyle = this.color;
		c.fillText(this.text, this.x, this.y);
		c.restore();
	}
}

let platformImage;
let platformSmallTallImage;
let lgPlatformImage;
let tPlatformImage;
let xtPlatformImage;
let blockImage;
let blockTriImage;

let player;
let printer;
let coffee;
let elevator;
let platforms = [];
let genericObjects = [];
let floatingTexts = [];
let trellos = [];
let powerUps = [];

let admin;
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
		y: canvas.height - floor - 400 // little drop on load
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
		}
	};
	scrollOffset = 0;

	game = {
		disableUserInput: false
	};

	admin = new AdminBar();
	energy = new EnergyBar(player);

	platforms = [];
	trellos = [];
	powerUps = [];
	genericObjects = [];
	printer = null;
	coffee = null;
	elevator = null;

	platformImage = await createImageAsync(platform);
	platformSmallTallImage = await createImageAsync(platformSmallTall);
	lgPlatformImage = await createImageAsync(lgPlatform);
	tPlatformImage = await createImageAsync(tPlatform);
	xtPlatformImage = await createImageAsync(xtPlatform);

	blockImage = await createImageAsync(block);
	blockTriImage = await createImageAsync(blockTri);

	trellos = [
		new Trello({
			c,
			canvas,
			position: {
				x: 2000,
				y: 100
			},
			velocity: {
				x: -0.3,
				y: 0
			},
			distance: {
				limit: 400,
				traveled: 0
			},
			player
		})
	];

	powerUps = [
		new PowerUp({
			c,
			canvas,
			position: {
				x: 900,
				y: canvas.height - 600
			},
			energy,
			admin,
			player
		})
	];

	printer = new Printer({
		c,
		x: 1500,
		y: canvas.height - floor,
		block: false,
		text: 'printer'
	});

	coffee = new Coffee({
		c,
		x: 2000,
		y: canvas.height - floor,
		block: false
	});

	elevator = new Elevator({
		c,
		x: 100,
		y: canvas.height - floor,
		block: false,
		player
	});

	genericObjects = [
		new GenericObject({
			x: -1,
			y: -1,
			image: createImage(background)
		})
	];

	platforms = [
		new Platform({
			x: 908 + 100,
			y: 300,
			image: blockTriImage,
			block: true
		}),
		new Platform({
			x: 908 + 100 + blockImage.width,
			y: 100,
			image: blockImage,
			block: true
		}),
		new Platform({
			x: 1991 + lgPlatformImage.width - tPlatformImage.width,
			y: canvas.height - lgPlatformImage.height - tPlatformImage.height,
			image: tPlatformImage,
			block: false
		}),
		new Platform({
			x: 1991 + lgPlatformImage.width - tPlatformImage.width - 100,
			y:
				canvas.height -
				lgPlatformImage.height -
				tPlatformImage.height +
				blockImage.height,
			image: blockImage,
			block: true
		}),
		new Platform({
			x: 5712 + xtPlatformImage.width + 175,
			y: canvas.height - xtPlatformImage.height,
			image: blockImage,
			block: true,
			text: 5712 + xtPlatformImage.width + 175
		}),
		new Platform({
			x: 6116 + 175,
			y: canvas.height - xtPlatformImage.height,
			image: blockImage,
			block: true
		}),
		new Platform({
			x: 6116 + 175 * 2,
			y: canvas.height - xtPlatformImage.height,
			image: blockImage,
			block: true
		}),
		new Platform({
			x: 6116 + 175 * 3,
			y: canvas.height - xtPlatformImage.height - 100,
			image: blockImage,
			block: true
		}),
		new Platform({
			x: 6116 + 175 * 4,
			y: canvas.height - xtPlatformImage.height - 200,
			image: blockTriImage,
			block: true
		}),
		new Platform({
			x: 6116 + 175 * 4 + blockTriImage.width,
			y: canvas.height - xtPlatformImage.height - 200,
			image: blockTriImage,
			block: true,
			text: 6116 + 175 * 4 + blockTriImage.width
		}),
		new Platform({
			x: 6968 + 300,
			y: canvas.height - lgPlatformImage.height,
			image: lgPlatformImage,
			block: true,
			text: 6968 + 300
		})
	];

	gsap.ticker.add(updatePositions);

	scrollOffset = 0;

	const platformsMap = [
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg',
		'lg'
		// 'gap',
		// 'lg',
		// 'gap',
		// 'gap',
		// 'lg',
		// 'gap',
		// 't',
		// 'gap',
		// 'xt',
		// 'gap',
		// 'xt',
		// 'gap',
		// 'gap',
		// 'xt'
	];

	let platformDistance = 0;

	platformsMap.forEach((symbol) => {
		switch (symbol) {
			case 'lg':
				platforms.push(
					new Platform({
						x: platformDistance,
						y: canvas.height - lgPlatformImage.height,
						image: lgPlatformImage,
						block: true,
						text: platformDistance
					})
				);

				platformDistance += lgPlatformImage.width - 2;

				break;

			case 'gap':
				platformDistance += 15;

				break;

			case 't':
				platforms.push(
					new Platform({
						x: platformDistance,
						y: canvas.height - tPlatformImage.height,
						image: tPlatformImage,
						block: true
					})
				);

				platformDistance += tPlatformImage.width - 2;

				break;

			case 'xt':
				platforms.push(
					new Platform({
						x: platformDistance,
						y: canvas.height - xtPlatformImage.height,
						image: xtPlatformImage,
						block: true,
						text: platformDistance
					})
				);

				platformDistance += xtPlatformImage.width - 2;

				break;
		}
	});
}

// this function runs constantly and checks the positioning of everything
// if things collide we fire off animations that live within the classes of the items
function updatePositions() {
	c.fillRect(0, 0, canvas.width, canvas.height);

	genericObjects.forEach((genericObject) => {
		genericObject.update();
		genericObject.velocity.x = 0;
	});

	platforms.forEach((platform) => {
		platform.update();
		platform.velocity.x = 0;
	});

	trellos.forEach((trello, index) => {
		trello.update();

		// trello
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
			if (!trello.inflictingDamage && !trello.isCompleted && !player.isDead) {
				trello.inflictingDamage = true;
				player.isHurting = true;
				console.log('trello overlap');
				player.damage('+1 Psychic Damage');
				energy.zap();
			}
		} else {
			if (trello.inflictingDamage) {
				trello.inflictingDamage = false;
				player.isHurting = false;
				// player.color = 'green';
				player.idle();
			}
		}
	});

	powerUps.forEach((powerUp, index) => {
		powerUp.update();

		if (
			collisionTop({
				object1: player,
				object2: powerUp
			})
		) {
			console.log('CHATGPT');
		}

		if (collisionSide({ object1: player, object2: powerUp })) {
			powerUp.collect();
		}
	});

	[printer, coffee, elevator].forEach((item) => {
		item.update();
		item.velocity.x = 0;
	});

	player.update();

	floatingTexts.forEach((text) => text.draw());

	// scrolling code starts
	let hitSide = false;
	if (keys.right.pressed && player.position.x < 400) {
		player.velocity.x = player.speed;
	} else if (
		(keys.left.pressed && player.position.x > 100) ||
		(keys.left.pressed && scrollOffset === 0 && player.position.x > 0)
	) {
		player.velocity.x = -player.speed;
	} else {
		player.velocity.x = 0;

		// scrolling code
		if (keys.right.pressed) {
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

				genericObjects.forEach((genericObject) => {
					genericObject.velocity.x = -player.speed * 0.66;
				});

				trellos.forEach((trello) => {
					trello.position.x -= player.speed;
				});

				powerUps.forEach((powerUp) => {
					powerUp.position.x -= player.speed;
				});

				[printer, coffee, elevator].forEach((item) => {
					item.position.x -= player.speed;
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

				genericObjects.forEach((genericObject) => {
					genericObject.velocity.x = player.speed * 0.66;
				});

				trellos.forEach((trello) => {
					trello.position.x += player.speed;
				});

				powerUps.forEach((powerUp) => {
					powerUp.position.x += player.speed;
				});

				[elevator, printer, coffee].forEach((item) => {
					item.position.x += player.speed;
				});
			}
		}
	}

	// platform and printer collision detection
	[...platforms, printer, coffee].forEach((platform) => {
		if (
			isOnTopOfPlatform({
				object: player,
				platform
			})
		) {
			player.velocity.y = 0;

			if (player.isJumping) {
				player.isJumping = false;
				player.land();
				gsap.delayedCall(0.2, () => {
					player.idle();
				});

				if (platform.isPrinter && admin.status > 0) {
					platform.print(paperImage);
					admin.complete();
					player.damage('-1 burnout');
					energy.zap(10);
					gsap.delayedCall(0.4, () => {
						player.idle();
					});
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
			if (energy.status < 100 && !player.isDrinking && lastKey === 'space') {
				let amount = 100 - energy.status;
				player.drink();
				energy.add(amount);
				console.log('COFFEE TIME');
			}
		}

		trellos.forEach((trello) => {
			if (
				isOnTopOfPlatform({
					object: trello,
					platform
				})
			)
				trello.velocity.y = 0;
		});
	});

	// lose condition
	if (player.position.y > canvas.height) {
		lose(); // immediately die, no animation
	}

	// sprite switching

	if (player.shooting) {
		player.currentSprite = player.sprites.shoot.fireFlower.right;

		if (lastKey === 'left')
			player.currentSprite = player.sprites.shoot.fireFlower.left;

		return;
	}

	// sprite jump
	if (player.velocity.y !== 0) return;
} // animation loop ends

init();

addEventListener('keydown', ({ keyCode }) => {
	if (game.disableUserInput) return;

	switch (keyCode) {
		case 65:
		case 37:
			console.log('left');
			keys.left.pressed = true;
			lastKey = 'left';
			player.isLeft = true;

			if (player.currentSprite !== player.sprites.run.left) {
				player.run('left');
			}

			break;

		case 83:
		case 40:
			console.log('down');
			lastKey = 'down';

			break;

		case 68:
		case 39:
			console.log('right');
			keys.right.pressed = true;
			lastKey = 'right';
			player.isLeft = false;

			if (player.currentSprite !== player.sprites.run.right) {
				player.run('right');
			}

			break;

		case 87:
		case 38:
			console.log('up', player.jumpCount);
			lastKey = 'up';

			if (!keys.up.pressed && player.jumpCount < player.maxJumps) {
				keys.up.pressed = true;
				player.velocity.y -= 30;
				player.jump(player.isLeft ? 'left' : 'right');

				player.jumpCount++;
			}

			break;

		case 32:
			console.log('space');
			lastKey = 'space';
			break;
	}
});

addEventListener('keyup', ({ keyCode }) => {
	switch (keyCode) {
		case 65:
		case 37:
			console.log('keyup left');
			keys.left.pressed = false;

			if (!player.isJumping) {
				player.idle();
			}

			break;

		case 83:
		case 40:
			console.log('keyup down');
			keys.down.pressed = false;
			break;

		case 68:
		case 39:
			console.log('keyup right');
			keys.right.pressed = false;

			if (!player.isJumping) {
				player.idle();
			}

			break;

		case 87:
		case 38:
			console.log('keyup up');
			keys.up.pressed = false;
			break;
	}
});
