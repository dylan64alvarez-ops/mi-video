import React from 'react';
import {
	AbsoluteFill,
	interpolate,
	spring,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

export type MainVideoProps = {
	title: string;
	subtitle: string;
};

export const mainVideoDefaultProps: MainVideoProps = {
	title: 'Mi Video',
	subtitle: 'Hecho con Remotion',
};

export const MainVideo: React.FC<MainVideoProps> = ({title, subtitle}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const titleScale = spring({
		frame,
		fps,
		config: {damping: 200},
	});

	const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<AbsoluteFill
			style={{
				backgroundColor: '#0b0b0f',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<div
				style={{
					transform: `scale(${titleScale})`,
					fontSize: 90,
					fontWeight: 700,
					fontFamily: 'sans-serif',
					color: 'white',
				}}
			>
				{title}
			</div>
			<div
				style={{
					opacity: subtitleOpacity,
					marginTop: 24,
					fontSize: 36,
					fontFamily: 'sans-serif',
					color: '#a3a3a3',
				}}
			>
				{subtitle}
			</div>
		</AbsoluteFill>
	);
};
