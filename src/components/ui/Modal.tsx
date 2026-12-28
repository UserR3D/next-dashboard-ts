'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';

export function Modal({ children }: { children: React.ReactNode }) {
	const ref = React.useRef<HTMLDivElement | null>(null);
	const router = useRouter();

	React.useEffect(() => {
		const handleOutClick = (e: MouseEvent) => {
			if (ref.current && !ref.current?.contains(e.target as Node)) {
				router.back();
			}
		};
		const handleKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				router.back();
			}
		};
		window.addEventListener('click', handleOutClick);
		window.addEventListener('keydown', handleKey);
		return () => {
			window.removeEventListener('click', handleOutClick);
			window.removeEventListener('keydown', handleKey);
		};
	}, [ref, router]);

	return (
		<div className="fixed inset-0 flex items-center justify-center z-50">
			<div
				ref={ref}
				className="animate-scale rounded-lg max-w-xs w-full min-h-170 relative box-border p-6 justify-center  shadow-[#2b2d42] shadow-lg bg-[#212529] hover:ring-2"
			>
				<Image src={'/favicon.ico'} width={200} height={200} alt="logo" />
				<button
					onClick={() => router.back()}
					aria-label="Go back/Off modal"
					className="absolute top-4 left-4  hover:text-cyan-200"
				>
					←
				</button>
				{children}
			</div>
		</div>
	);
}
