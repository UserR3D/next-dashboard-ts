'use client';
import { useRouter } from 'next/navigation';
import React from 'react';

export function Modal({ children }: { children: React.ReactNode }) {
	const ref = React.useRef<HTMLDivElement | null>(null);
	const router = useRouter();

	React.useEffect(() => {
		const handleOutClick = (event) => {
			console.log(ref.current?.contains(event.target));
			if (!ref.current?.contains(event.target)) {
				router.back();
			}
		};

		window.addEventListener('click', handleOutClick);
		return () => {
			window.removeEventListener('click', handleOutClick);
		};
	}, [ref, router]);

	return (
		<div className=" animate-fade fixed inset-0 flex items-center justify-center z-50">
			<div
				ref={ref}
				className="shadow-red-800  bg-red-600 rounded-lg shadow-lg max-w-md w-full p-6 relative"
			>
				<button
					onClick={() => router.back()}
					aria-label="Close"
					className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
				>
					✖
				</button>
				{children}
			</div>
		</div>
	);
}
