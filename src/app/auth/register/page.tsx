'use client';

import { Register } from '@/components/Register';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { signIn, useSession } from 'next-auth/react';
import React from 'react';

export default function Page() {
	// const [file, setFile] = React.useState<File | null>(null);

	const { data: session } = useSession();

	// async function uploadImage() {
	// 	if (!file) return null;

	// 	const formData = new FormData();
	// 	formData.append('image', file);

	// 	const response = await fetch('/api/upload', {
	// 		method: 'POST',
	// 		body: formData,
	// 	});

	// 	const data = await response.json();

	// 	if (!response.ok) {
	// 		return setError(data);
	// 	}
	// }

	if (session) {
		return <p>Already Registered</p>;
	}

	if (!session) {
		return (
			<div>
				<Register />

				<div className="mt-4">
					{/*<input
						type="file"
						accept="image/*"
						onChange={(e) => {
							if (e.target.files?.[0]) {
								setFile(e.target.files[0]);
							}
						}}
					/>

					<button onClick={uploadImage}>Upload Image</button>*/}
				</div>
			</div>
		);
	}
}
