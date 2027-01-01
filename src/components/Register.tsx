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
	const [error, setError] = React.useState<ErrorAdd | null>(null);

	async function addUser(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();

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
			redirect: false,
			callbackUrl: '/',
		});
	}
	return (
		<form className="flex flex-col gap-4 justify-center" onSubmit={addUser}>
			<label>
				Name
				<Input
					placeholder="Name"
					type="text"
					id="name"
					name="name"
					onChange={(e) => {
						setName(e.target.value);
					}}
				/>
			</label>
			<label>
				Email
				<Input
					placeholder="Email"
					type="email"
					id="email"
					name="email"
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
			<Button type="submit">Register</Button>
			<div
				style={
					error
						? {
								opacity: 100,
								transition: 'opacity 0.4s ease',
							}
						: {
								opacity: 0,
							}
				}
				className="text-red-500 wrap-break-word break-all"
			>
				<p>{error?.error}</p>
				<p>{error?.message}</p>
			</div>
			{results && (
				<div>
					<p>Success</p>
					<p>User created successfully</p>
				</div>
			)}
		</form>
	);
};
