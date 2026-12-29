import type { Metadata } from 'next';
import './globals.css';
import { NextAuthProvider } from './providers';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
	title: 'Vercel - NextJS + Prisma',
	icons: '/vercel.svg',
};

export default async function RootLayout({
	children,
	modal,
}: Readonly<{
	modal: React.ReactNode;
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`antialiased`}>
				<NextAuthProvider>
					<Header />
					{modal}
					<main>{children}</main>
				</NextAuthProvider>
			</body>
		</html>
	);
}
