'use client';
import React from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { signIn } from 'next-auth/react';

type ErrorAdd = {
	error: string;
	message: string;
};

export const Register = () => {
	const [email, setEmail] = React.useState('');
	const [password, setPassword] = React.useState('');
	const [name, setName] = React.useState('');
	const [results, setResults] = React.useState<boolean>(false);
	const [error, setError] = React.useState<ErrorAdd>();

	async function addUser(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();
		setError(undefined);

		const response = await fetch('/api/users/', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				email,
				name,
				password,
			}),
		});
		const dataS = await response.json();

		if (!response.ok) return setError(dataS);

		setResults(true);
		await signIn('credentials', {
			email,
			password,
			redirect: true,
			callbackUrl: '/',
		});
	}
	return (
		<form onSubmit={addUser}>
			<Input type="text" id="name" name="name" setInput={setName}>
				Name
			</Input>
			<Input type="email" id="email" name="email" setInput={setEmail}>
				Email
			</Input>
			<Input
				type="password"
				id="password"
				name="password"
				setInput={setPassword}
			>
				Password
			</Input>
			<Button type="submit" p="p-3">
				Register
			</Button>
			{error && (
				<section className="text-red-800">
					<p>{error.error}</p>
					<p>{error.message}</p>
				</section>
			)}

			{results && (
				<section>
					<p>Success</p>
					<p>User created successfully</p>
				</section>
			)}
		</form>
	);
};
