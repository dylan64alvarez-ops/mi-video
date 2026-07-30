import React from 'react';
import {Composition} from 'remotion';
import {MainVideo, mainVideoDefaultProps} from './MainVideo';
import {AnuncioCurso} from './AnuncioCurso';
import {IntroBienvenida, introBienvenidaDefaultProps} from './IntroBienvenida';
import {AperturaLogo} from './AperturaLogo';

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="MainVideo"
				component={MainVideo}
				durationInFrames={150}
				fps={30}
				width={1920}
				height={1080}
				defaultProps={mainVideoDefaultProps}
			/>
			<Composition
				id="AnuncioCurso"
				component={AnuncioCurso}
				durationInFrames={450}
				fps={30}
				width={1920}
				height={1080}
			/>
			<Composition
				id="IntroBienvenida"
				component={IntroBienvenida}
				durationInFrames={240}
				fps={30}
				width={1920}
				height={1080}
				defaultProps={introBienvenidaDefaultProps}
			/>
			<Composition
				id="AperturaLogo"
				component={AperturaLogo}
				durationInFrames={300}
				fps={30}
				width={1920}
				height={1080}
			/>
		</>
	);
};
