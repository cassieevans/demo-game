import { Howl } from 'howler';

import audioDie from '../audio/audioDie.mp3';
import audioSquash from '../audio/audioSquash.mp3';
import audioBg from '../audio/bg.wav';
import audioPowerUp from '../audio/powerUp.mp3';
import audioDing from '../audio/elevator.mp3';
import audioOuch from '../audio/ouch.mp3';
import audioCoffee from '../audio/coffee.mp3';
import audioType from '../audio/typing.mp3';
import audioPrint from '../audio/printer.mp3';

import { mute } from './constants.js';

export const audio = {
	start: new Howl({
		src: [audioDing],
		volume: 0.3
	}),
	die: new Howl({
		src: [audioDie],
		volume: 0.1
	}),
	powerUp: new Howl({
		src: [audioPowerUp],
		volume: 0.4
	}),
	squash: new Howl({
		src: [audioSquash],
		volume: 0.1
	}),
	damage: new Howl({
		src: [audioOuch],
		volume: 0.4
	}),
	drink: new Howl({
		src: [audioCoffee],
		volume: 0.8
	}),
	type: new Howl({
		src: [audioType],
		volume: 0.8
	}),
	print: new Howl({
		src: [audioPrint],
		volume: 0.3
	})
	// musicLevel1: new Howl({
	// 	src: [audioBg],
	// 	volume: 0.1,
	// 	loop: true,
	// 	autoplay: mute ? false : true
	// })
};
