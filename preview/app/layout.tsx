import type {Metadata} from 'next';

export const metadata: Metadata = {
	title: 'Remotion Preview',
	description: 'Preview del proyecto de Remotion con @remotion/player',
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="es">
			<body style={{margin: 0, fontFamily: 'sans-serif'}}>{children}</body>
		</html>
	);
}
