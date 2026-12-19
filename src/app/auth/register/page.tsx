'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { signIn, useSession } from 'next-auth/react';
import React from 'react';

type ErrorAdd = {
	error: string;
	message: string;
};

export default function Page() {
	const [email, setEmail] = React.useState('');
	const [password, setPassword] = React.useState('');
	const [name, setName] = React.useState('');
	const [file, setFile] = React.useState<File | null>(null);
	const [results, setResults] = React.useState<boolean>(false);
	const [error, setError] = React.useState<ErrorAdd>();

	const { data: session } = useSession();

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

	async function uploadImage() {
		if (!file) return null;

		const formData = new FormData();
		formData.append('image', file);

		const response = await fetch('/api/upload', {
			method: 'POST',
			body: formData,
		});

		const data = await response.json();

		if (!response.ok) {
			return setError(data);
		}
	}

	if (session) {
		return <p>Already Registered</p>;
	}

	if (!session) {
		return (
			<div>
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
				</form>

				<div className="mt-4">
					<input
						type="file"
						accept="image/*"
						onChange={(e) => {
							if (e.target.files?.[0]) {
								setFile(e.target.files[0]);
							}
						}}
					/>

					<button onClick={uploadImage}>Upload Image</button>
				</div>

				{error && (
					<div className="text-red-800">
						<p>{error.error}</p>
						<p>{error.message}</p>
					</div>
				)}

				{results && (
					<div>
						<p>Success</p>
						<p>User created successfully</p>
					</div>
				)}
			</div>
		);
	}
}
