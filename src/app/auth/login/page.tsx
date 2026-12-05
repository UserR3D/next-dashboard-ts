'use client';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React from 'react';

export default function Page() {
	const { data: session } = useSession();
	const router = useRouter();

	const [email, setEmail] = React.useState('');
	const [password, setPassword] = React.useState('');
	const [error, setError] = React.useState('');

	async function handleSubmit(e: React.SubmitEvent) {
		e.preventDefault();
		const result = await signIn('credentials', {
			email,
			password,
			redirect: false,
		});
		if (result?.error) {
			setError(result.error);
		}
		if (result?.ok) {
			router.push('/');
		}
	}

	if (session) {
		return <p>Already logged in!</p>;
	}

	if (!session) {
		return (
			<form
				className="container-sm gap-4 p-4 grid place-items-center"
				onSubmit={handleSubmit}
			>
				<label htmlFor="email">
					Email address
					<input
						onChange={(e) => setEmail(e.target.value)}
						type="email"
						id="email"
						name="email"
					/>
				</label>
				<label htmlFor="password">
					Password
					<input
						onChange={(e) => setPassword(e.target.value)}
						type="password"
						id="password"
						name="password"
					/>
				</label>
				<button className="bg-black p-2" type="submit">
					Sign in with Email
				</button>
				<button
					className="bg-black p-2"
					onClick={(e) => {
						e.preventDefault();
						signIn('github', { redirect: true, callbackUrl: '/' });
					}}
				>
					Sign with Github
				</button>
				{error && <p className="text-red-500">{error}</p>}
			</form>
		);
	}
}
