'use client';
import { SignIn } from '@/components/SignIn';
import { useSession } from 'next-auth/react';

export default function Page() {
	const { data: session } = useSession();
	if (session) {
		return <p>Already logged in!</p>;
	}

	if (!session) {
		return (
			<section className="m-[8vw_auto] flex justify-center shadow-[#2b2d42] shadow-lg bg-[#212529] rounded-lg max-w-md w-full p-6 relative hover:ring-2 transition">
				<SignIn />
			</section>
		);
	}
}
