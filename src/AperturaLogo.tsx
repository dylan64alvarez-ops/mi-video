import React from 'react';
import {
	AbsoluteFill,
	Audio,
	Easing,
	Img,
	OffthreadVideo,
	Sequence,
	interpolate,
	staticFile,
	useCurrentFrame,
} from 'remotion';

// El clip dura 10.005s (300 frames @ 30fps); la persona termina de
// revelar el banner y mira a cámara en el frame 135 (~4.5s).
const LOGO_START_FRAME = 135;
const LOGO_ANIMATION_DURATION = 20;
const LOGO_END_FRAME = LOGO_START_FRAME + LOGO_ANIMATION_DURATION;

const easeInOut = Easing.inOut(Easing.ease);

export const AperturaLogo: React.FC = () => {
	const frame = useCurrentFrame();

	const logoOpacity = interpolate(
		frame,
		[LOGO_START_FRAME, LOGO_END_FRAME],
		[0, 1],
		{easing: easeInOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);
	const logoScale = interpolate(
		frame,
		[LOGO_START_FRAME, LOGO_END_FRAME],
		[0.9, 1],
		{easing: easeInOut, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
	);

	return (
		<AbsoluteFill style={{backgroundColor: 'black'}}>
			<OffthreadVideo
				src={staticFile('assets/persona-clip.mp4')}
				style={{
					width: '100%',
					height: '100%',
					objectFit: 'cover',
				}}
			/>

			<AbsoluteFill
				style={{alignItems: 'center', justifyContent: 'center'}}
			>
				<Img
					src={staticFile('assets/logo-universidad-corporativa.png')}
					style={{
						width: '40%',
						height: 'auto',
						opacity: logoOpacity,
						transform: `scale(${logoScale})`,
					}}
				/>
			</AbsoluteFill>

			{/* Locución generada por TTS: "Universidad Corporativa". */}
			<Sequence from={LOGO_END_FRAME}>
				<Audio src={staticFile('assets/voz-universidad-corporativa.mp3')} />
			</Sequence>
		</AbsoluteFill>
	);
};
