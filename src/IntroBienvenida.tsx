import React from 'react';
import {
	AbsoluteFill,
	Easing,
	interpolate,
	useCurrentFrame,
} from 'remotion';

export type IntroBienvenidaProps = {
	courseName: string;
};

// Cambia este valor (o pasa la prop `courseName`) para personalizar el curso.
export const introBienvenidaDefaultProps: IntroBienvenidaProps = {
	courseName: 'Nombre del Curso',
};

const easeInOut = Easing.inOut(Easing.ease);

export const IntroBienvenida: React.FC<IntroBienvenidaProps> = ({
	courseName,
}) => {
	const frame = useCurrentFrame();

	// 1-3s: el título principal aparece con fade-in + leve desplazamiento hacia arriba.
	const titleFadeIn = interpolate(frame, [30, 60], [0, 1], {
		easing: easeInOut,
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const titleEnterY = interpolate(frame, [30, 60], [20, 0], {
		easing: easeInOut,
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// 3-3.5s: el título se encoge y se desliza hacia arriba, como título fijo.
	const titleScale = interpolate(frame, [90, 105], [1, 0.55], {
		easing: easeInOut,
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const titleShiftY = interpolate(frame, [90, 105], [0, -380], {
		easing: easeInOut,
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// 3.5-6s: aparece debajo el texto de bienvenida al curso.
	const subtitleFadeIn = interpolate(frame, [105, 150], [0, 1], {
		easing: easeInOut,
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const subtitleEnterY = interpolate(frame, [105, 150], [20, 0], {
		easing: easeInOut,
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	// 6-8s: fade-out suave de todo el contenido.
	const globalFadeOut = interpolate(frame, [180, 240], [1, 0], {
		easing: easeInOut,
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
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
					opacity: titleFadeIn * globalFadeOut,
					transform: `translateY(${titleEnterY + titleShiftY}px) scale(${titleScale})`,
					fontSize: 72,
					fontWeight: 700,
					color: 'white',
					textAlign: 'center',
					maxWidth: '80%',
				}}
			>
				Universidad Corporativa CoopeAnde
			</div>

			<div
				style={{
					position: 'absolute',
					top: '58%',
					opacity: subtitleFadeIn * globalFadeOut,
					transform: `translateY(${subtitleEnterY}px)`,
					fontSize: 44,
					fontWeight: 600,
					color: '#FBBF24',
					textAlign: 'center',
					maxWidth: '80%',
				}}
			>
				Bienvenido al curso: {courseName}
			</div>
		</AbsoluteFill>
	);
};
