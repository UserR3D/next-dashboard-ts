'use server';

import { RealTimeChat } from '@/app/hooks/RealTimeChat';
import Link from 'next/link';

export default async function Home() {
	return (
		<main>
			<RealTimeChat />
			<Link href={'/dashboard'}>DashBoard</Link>
			<Link href={'/post'}>Post</Link>
		</main>
	);
}
