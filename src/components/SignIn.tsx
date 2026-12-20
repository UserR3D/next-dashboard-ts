'use client';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import Link from 'next/link';

export const SignIn = () => {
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
		<form
			className="grid gap-2.5 text-center justify-center"
			onSubmit={handleSubmit}
		>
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
			<hr />
			<p>New here?</p>
			<Link className="" href="/auth/register">
				Register
			</Link>
			<hr />
			<Button
				type={'submit'}
				p="p-2"
				color="text-white"
				hover="hover:text-amber-500"
			>
				Sign in with Credentials
			</Button>
			<Button
				p="p-2"
				color="text-white"
				hover="hover:text-amber-500"
				handleClick={(e) => {
					e.preventDefault();
					signIn('github', { redirect: true, callbackUrl: '/' });
				}}
			>
				Sign with Github
			</Button>
			{error && <p className="text-red-500">{error}</p>}
		</form>
	);
};
