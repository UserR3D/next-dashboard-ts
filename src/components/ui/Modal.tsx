'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';

export function Modal({ children }: { children: React.ReactNode }) {
	const ref = React.useRef<HTMLDivElement | null>(null);
	const router = useRouter();

	React.useEffect(() => {
		const handleOutClick = (event) => {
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
		<div className="fixed inset-0 flex items-center justify-center z-50">
			<div
				ref={ref}
				className="grid justify-center  shadow-[#2b2d42] shadow-lg bg-[#212529] rounded-lg max-w-md w-full p-6 relative hover:ring-2 transition"
			>
				<Image src={'/favicon.ico'} width={200} height={200} alt="logo" />
				<button
					onClick={() => router.back()}
					aria-label="Close"
					className="absolute top-2 right-2  hover:text-cyan-200 transition"
				>
					✖
				</button>
				{children}
			</div>
		</div>
	);
}
