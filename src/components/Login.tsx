'use client';
import { signIn } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Button } from './ui/Button';

export const Login = () => {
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
			router.back();
		}
	}

	return (
		<form className="grid gap-2.5 justify-center" onSubmit={handleSubmit}>
			<Image src={'/favicon.ico'} width={200} height={200} alt="logo" />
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
			<Button
				type={'submit'}
				p="p-2"
				color="text-white"
				bg="bg-[#0B0D0B]"
				hover="hover:bg-[#191B1C]"
			>
				Sign in with Credentials
			</Button>
			<Button
				p="p-2"
				color="text-white"
				bg="bg-[#0B0D0B]"
				hover="hover:bg-[#191B1C]"
				handleClick={(e) => {
					e.preventDefault();
					router.back();
					signIn('github', { redirect: true, callbackUrl: '/dashboard' });
				}}
			>
				Sign with Github
			</Button>
			{error && <p className="text-red-500">{error}</p>}
		</form>
	);
};
