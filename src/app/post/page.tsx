'use client';

import { Input } from '@/components/ui/Input';
import React from 'react';

export default function Page() {
	const [title, setTitle] = React.useState('');
	const [description, setDescription] = React.useState('');
	const [imgName, setImgName] = React.useState('');
	const [posts, setPosts] = React.useState<NullAble<PostsGet[]>>([]);
	const [file, setFile] = React.useState<File | undefined>(undefined);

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
				img_name: imgName,
				published: true,
			}),
		});
		const post = await response.json();
		return post;
	}
	if (posts?.length === 0) return null;

	return (
		<form>
			<label>
				Title
				<Input
					id="title"
					name="title"
					placeholder="Title"
					type="text"
					onChange={(e) => {
						setTitle(e.target.value);
					}}
				/>
			</label>
			<label>
				Description
				<Input
					id="description"
					name="description"
					placeholder="Description"
					type="text"
					onChange={(e) => {
						setDescription(e.target.value);
					}}
				/>
			</label>
			<label>
				Image Tag
				<Input
					id="imageName"
					name="imageName"
					placeholder="Tag"
					type="text"
					onChange={(e) => {
						setImgName(e.target.value);
					}}
				/>
			</label>
			<label>
				File Archieve | {file ? file.name : 'No File'}
				<Input
					id="imageData"
					name="imageData"
					type="file"
					onChange={(e) => {
						if (e.target.files?.[0]) setFile(e.target.files[0]);
					}}
				/>
			</label>
			{file && (
				<iframe
					src={URL.createObjectURL(file)}
					title={file.name}
					loading="lazy"
					referrerPolicy="strict-origin-when-cross-origin"
					onLoad={() => {
						URL.revokeObjectURL(URL.createObjectURL(file));
					}}
					name={'updloadIframe'}
					id={'uploadIframe'}
				/>
			)}
			<button onClick={handleSubmit}>Buttao</button>
			<div>
				{posts?.length !== 0 &&
					posts?.map((item, index) => {
						return (
							<div key={index}>
								<p>{item.title}</p>
								<p>{item.description}</p>
								<p>{item.img_name}</p>
								<p>{item.img_data}</p>
								<p>{item.view_p}</p>
								<p>{item.published}</p>
								<p>
									{new Date(item.createdAt).toLocaleString('BR', {
										day: '2-digit',
										month: '2-digit',
										year: 'numeric',
										hour: '2-digit',
										minute: '2-digit',
									})}
								</p>
							</div>
						);
					})}
			</div>
		</form>
	);
}
