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
	const [error, setError] = React.useState<string | null>(null);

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
			className="flex flex-col gap-4 justify-center"
			onSubmit={handleSubmit}
		>
			<label>
				Email
				<Input
					placeholder="Your Email"
					type="email"
					id="yemail"
					name="yemail"
					onChange={(e) => {
						setEmail(e.target.value);
					}}
				/>
			</label>
			<label>
				Password
				<Input
					placeholder="Password"
					type="password"
					id="password"
					name="password"
					onChange={(e) => {
						setPassword(e.target.value);
					}}
				/>
			</label>
			<Button
				type={'submit'}
				p="p-2"
				color="text-white"
				hover="hover:text-amber-500"
			>
				Sign in with Credentials
			</Button>
			<p
				style={
					error
						? {
								opacity: 100,
								height: 25,
								transition: 'opacity 0.66s ease, height 0.66s ease',
							}
						: {
								opacity: 0,
								height: 0,
							}
				}
				className="text-red-500"
			>
				{error}
			</p>
			<hr />
			<p>New here?</p>
			<Link href="/auth/register">Register</Link>
			<hr />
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
		</form>
	);
};
