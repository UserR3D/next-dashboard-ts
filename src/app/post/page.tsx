'use client';

import { Input } from '@/components/ui/Input';
import React from 'react';

export default function Page() {
	const [title, setTitle] = React.useState('');
	const [description, setDescription] = React.useState('');

	async function handleSubmit(e: React.MouseEvent) {
		e.preventDefault();
		const response = await fetch('/api/posts', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				title,
				description,
			}),
		});
		const post = await response.json();
		return post;
	}
	return (
		<form>
			<Input
				id="title"
				name="title"
				placeholder="Title"
				setValue={setTitle}
				type="text"
				value={title}
			>
				Title
			</Input>
			<Input
				id="description"
				name="description"
				placeholder="Description"
				setValue={setDescription}
				type="text"
				value={description}
			>
				Description
			</Input>
			<button onClick={handleSubmit}>Buttao</button>
		</form>
	);
}
