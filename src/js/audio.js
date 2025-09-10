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

import speakerOne from '../audio/speakers/audio-1.wav';
import speakerTwo from '../audio/speakers/audio-2.wav';
import speakerThree from '../audio/speakers/audio-3.wav';
import speakerFour from '../audio/speakers/audio-4.wav';
import speakerFive from '../audio/speakers/audio-5.wav';
import speakerSix from '../audio/speakers/audio-6.wav';
import speakerSeven from '../audio/speakers/audio-7.wav';
import speakerEight from '../audio/speakers/audio-8.wav';
import speakerNine from '../audio/speakers/audio-9.wav';
import speakerTen from '../audio/speakers/audio-10.wav';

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
	}),
	speaker1: new Howl({
		src: [speakerOne],
		volume: 0.3
	}),
	speaker2: new Howl({
		src: [speakerTwo],
		volume: 0.3
	}),
	speaker3: new Howl({
		src: [speakerThree],
		volume: 0.3
	}),
	speaker4: new Howl({
		src: [speakerFour],
		volume: 0.3
	}),
	speaker5: new Howl({
		src: [speakerFive],
		volume: 0.3
	}),
	speaker6: new Howl({
		src: [speakerSix],
		volume: 0.3
	}),
	speaker7: new Howl({
		src: [speakerSeven],
		volume: 0.3
	}),
	speaker8: new Howl({
		src: [speakerEight],
		volume: 0.3
	}),
	speaker9: new Howl({
		src: [speakerNine],
		volume: 0.3
	}),
	speaker10: new Howl({
		src: [speakerTen],
		volume: 0.3
	})
};
