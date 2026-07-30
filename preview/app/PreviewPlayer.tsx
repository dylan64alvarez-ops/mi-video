'use client';

import dynamic from 'next/dynamic';

const PreviewPlayerInner = dynamic(() => import('./PreviewPlayerInner'), {
	ssr: false,
});

export default function PreviewPlayer() {
	return <PreviewPlayerInner />;
}
