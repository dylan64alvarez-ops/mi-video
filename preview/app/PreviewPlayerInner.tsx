'use client';

import {Player} from '@remotion/player';
import {
	IntroBienvenida,
	introBienvenidaDefaultProps,
} from '../../src/IntroBienvenida';

const COMPOSITION_WIDTH = 1920;
const COMPOSITION_HEIGHT = 1080;
const COMPOSITION_FPS = 30;
const COMPOSITION_DURATION_IN_FRAMES = 240;

const PLAYER_WIDTH = 960;
const PLAYER_HEIGHT =
	(PLAYER_WIDTH / COMPOSITION_WIDTH) * COMPOSITION_HEIGHT;

export default function PreviewPlayer() {
	return (
		<Player
			component={IntroBienvenida}
			inputProps={introBienvenidaDefaultProps}
			durationInFrames={COMPOSITION_DURATION_IN_FRAMES}
			fps={COMPOSITION_FPS}
			compositionWidth={COMPOSITION_WIDTH}
			compositionHeight={COMPOSITION_HEIGHT}
			style={{
				width: PLAYER_WIDTH,
				height: PLAYER_HEIGHT,
			}}
			controls
			loop
			autoPlay={false}
		/>
	);
}
