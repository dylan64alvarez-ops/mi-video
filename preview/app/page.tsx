import PreviewPlayer from './PreviewPlayer';

export default function Home() {
	return (
		<main
			style={{
				minHeight: '100vh',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				gap: 24,
				backgroundColor: '#f4f4f5',
				padding: 24,
			}}
		>
			<h1 style={{fontSize: 24, margin: 0}}>IntroBienvenida — Preview</h1>
			<PreviewPlayer />
		</main>
	);
}
