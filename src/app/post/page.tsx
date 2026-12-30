'use client';

import { Input } from '@/components/ui/Input';
import React from 'react';

export default function Page() {
	const [title, setTitle] = React.useState('');
	const [description, setDescription] = React.useState('');
	const [posts, setPosts] = React.useState<NullAble<PostsGet[]>>([]);
	React.useEffect(() => {
		async function handleGet() {
			const response = await fetch('/api/posts', {
				method: 'GET',
			});
			const postsData = (await response.json()) as PostsGet[];
			return setPosts(postsData ?? null);
		}
		handleGet();
	}, []);

	async function handleSubmit(e: React.MouseEvent) {
		e.preventDefault();
		const response = await fetch('/api/posts', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				title,
				description,
				published: true,
			}),
		});
		const post = await response.json();
		return post;
	}

	if (posts?.length === 0) return null;

	return (
		<form>
			<Input
				id="title"
				name="title"
				placeholder="Title"
				type="text"
				onChange={(e) => {
					setTitle(e.target.value);
				}}
			>
				Title
			</Input>
			<Input
				id="description"
				name="description"
				placeholder="Description"
				type="text"
				onChange={(e) => {
					setDescription(e.target.value);
				}}
			>
				Description
			</Input>
			<button onClick={handleSubmit}>Buttao</button>
			<div>
				{posts?.length !== 0 &&
					posts?.map((item, index) => {
						return <p key={index}>{item.description}</p>;
					})}
			</div>
		</form>
	);
}
