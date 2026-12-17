'use client';
import { signIn } from 'next-auth/react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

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
			<Input type="email" id="email" name="email" setInput={setEmail}>
				Email Address
			</Input>
			<Input
				type="password"
				id="password"
				name="password"
				setInput={setPassword}
			>
				Password
			</Input>
			<Button
				type={'submit'}
				p="p-2"
				color="text-white"
				bg="bg-[#0B0D0B]"
				hover="hover:text-amber-500"
			>
				Sign in with Credentials
			</Button>
			<Button
				p="p-2"
				color="text-white"
				bg="bg-[#0B0D0B]"
				hover="hover:text-amber-500"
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
