'use client'
import React from "react";

type ErrorAdd = {
	error: string;
	message: string;
};
export default function Page() {
 	const [file, setFile] = React.useState<File | null>(null);
	const [results, setResults] = React.useState<boolean>(false);
  const [error, setError] = React.useState<ErrorAdd>();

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
  return (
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
  )
}
