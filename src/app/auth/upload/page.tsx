'use client';
import { Input } from '@/components/ui/Input';
import { useSession } from 'next-auth/react';
import React from 'react';

export default function Page() {
	const [file, setFile] = React.useState<File | null>(null);
	const [error, setError] = React.useState<ErrorApi>();

	const { data: session } = useSession();

	if (!session) return null;
	async function uploadImage() {
		if (!file) {
			return setError({ error: 'Bad Request', message: 'No file selected' });
		}

		const formData = new FormData();
		formData.append('image', file);

		const response = await fetch('/api/upload', {
			method: 'POST',
			body: formData,
		});

		const data = await response.json();
		if (!response.ok) {
			setError(data);
		}
	}

	return (
		<div>
			<label>
				File Archieve | {file ? file.name : 'No file'}
				<Input
					type="file"
					id="file"
					name="file"
					placeholder="Put a image here"
					accept="image/*"
					onChange={(e) => {
						if (e.target.files?.[0]) {
							setFile(e.target.files[0]);
						}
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
			{error && (
				<div>
					<p>{error.error}</p>
					<p>{error.message}</p>
				</div>
			)}
			<button onClick={uploadImage}>Upload Image</button>
		</div>
	);
}
