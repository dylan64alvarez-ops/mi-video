import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const GraduationCapIcon: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 24 24" fill="none">
		<path
			d="M12 3L1 8l11 5 9-4.09V17h2V8L12 3z"
			fill="white"
		/>
		<path
			d="M5 10.18v4.32c0 1.1 3.13 3.5 7 3.5s7-2.4 7-3.5v-4.32L12 13l-7-2.82z"
			fill="white"
			opacity={0.85}
		/>
	</svg>
);

export const AnuncioCurso: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const title1Opacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const title1ExitProgress = interpolate(frame, [60, 90], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const title1TranslateY = interpolate(title1ExitProgress, [0, 1], [0, -100]);
	const title1FadeOut = interpolate(title1ExitProgress, [0, 1], [1, 0]);

	const title2Opacity = interpolate(frame, [75, 105], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const title2TranslateY = interpolate(frame, [75, 105], [30, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const iconScale = spring({
		frame: frame - 120,
		fps,
		config: {damping: 200},
	});
	const iconOpacity = interpolate(frame, [120, 140], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	const ctaOpacity = interpolate(frame, [360, 385], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const buttonScale = spring({
		frame: frame - 375,
		fps,
		config: {damping: 200},
	});

	return (
		<AbsoluteFill
			style={{
				background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)',
				alignItems: 'center',
				justifyContent: 'center',
				fontFamily: 'sans-serif',
			}}
		>
			<div
				style={{
					position: 'absolute',
					opacity: title1Opacity * title1FadeOut,
					transform: `translateY(${title1TranslateY}px)`,
					fontSize: 64,
					fontWeight: 700,
					color: 'white',
					textAlign: 'center',
				}}
			>
				Nueva Capacitación Disponible
			</div>

			<div
				style={{
					position: 'absolute',
					opacity: title2Opacity,
					transform: `translateY(${title2TranslateY}px)`,
					fontSize: 64,
					fontWeight: 700,
					color: 'white',
					textAlign: 'center',
				}}
			>
				Liderazgo y Gestión de Equipos
			</div>

			<div
				style={{
					position: 'absolute',
					top: '65%',
					opacity: iconOpacity,
					transform: `scale(${iconScale})`,
				}}
			>
				<GraduationCapIcon size={120} />
			</div>

			<div
				style={{
					position: 'absolute',
					bottom: '18%',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: 24,
					opacity: ctaOpacity,
				}}
			>
				<div style={{fontSize: 40, color: 'white', fontWeight: 600}}>
					Inscríbete ahora
				</div>
				<div
					style={{
						transform: `scale(${buttonScale})`,
						backgroundColor: '#38BDF8',
						color: '#0F172A',
						fontSize: 32,
						fontWeight: 700,
						padding: '16px 48px',
						borderRadius: 12,
					}}
				>
					Ver curso
				</div>
			</div>
		</AbsoluteFill>
	);
};
