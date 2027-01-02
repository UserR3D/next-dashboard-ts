'use client';

import { Input } from '@/components/ui/Input';
import Image from 'next/image';
import React from 'react';

export default function Page() {
	const [title, setTitle] = React.useState('');
	const [description, setDescription] = React.useState('');
	const [imgName, setImgName] = React.useState('');
	const [error, setError] = React.useState<ErrorApi>();
	const [posts, setPosts] = React.useState<NullAble<PostsGet<ImgData>[]>>([]);
	const [file, setFile] = React.useState<File | undefined>(undefined);

	React.useEffect(() => {
		async function handleGet() {
			const response = await fetch('/api/posts', {
				method: 'GET',
			});
			const postsData = (await response.json()) as PostsGet<ImgData>[];
			return setPosts(postsData ?? null);
		}
		handleGet();
		console.log(posts);
	}, []);

	async function handleSubmit(e: React.MouseEvent) {
		e.preventDefault();

		const formData = new FormData();
		if (file) {
			formData.append('image', file);
		}
		formData.append('title', title);
		formData.append('description', description);
		formData.append('img_name', imgName);

		const response = await fetch('/api/posts', {
			method: 'POST',
			body: formData,
		});
		if (!response.ok) {
			setError({ error: 'ops a little error here', message: 'gitgud' });
		}
		setTitle('');
		setDescription('');
		setImgName('');

		return response.json;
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
					value={title}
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
					value={description}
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
					value={imgName}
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
					onLoad={() => {
						URL.revokeObjectURL(URL.createObjectURL(file));
					}}
					name={'updloadIframe'}
					id={'uploadIframe'}
				/>
			)}
			<button onClick={handleSubmit}>Buttao</button>
			<div>
				{error && (
					<div>
						<p>{error.error}</p>
						<p>{error.message}</p>
					</div>
				)}
				{posts?.length !== 0 &&
					posts?.map((item, index) => {
						return (
							<div key={index}>
								<p>{item.title}</p>
								<p>{item.description}</p>
								<p>{item.img_name}</p>
								{item.img_data && (
									<Image
										alt="user profile"
										src={item.img_data.url}
										width={400}
										height={400}
										loading="lazy"
									/>
								)}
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
								<p>{item.author.name}</p>
							</div>
						);
					})}
			</div>
		</form>
	);
}
