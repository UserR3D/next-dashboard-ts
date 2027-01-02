'use client';

import { Register } from '@/components/Register';
import { useSession } from 'next-auth/react';

export default function Page() {
	const { data: session } = useSession();

	if (session) {
		return <p>Already Registered</p>;
	}

	return (
		<section>
			<Register />
		</section>
	);
}
