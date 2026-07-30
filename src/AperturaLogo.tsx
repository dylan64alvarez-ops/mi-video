import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';

export const AperturaLogo: React.FC = () => {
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
		</AbsoluteFill>
	);
};
