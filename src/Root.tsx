import React from 'react';
import {Composition} from 'remotion';
import {MainVideo, mainVideoDefaultProps} from './MainVideo';
import {AnuncioCurso} from './AnuncioCurso';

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
		</>
	);
};
