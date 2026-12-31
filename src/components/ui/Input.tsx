import { ChangeEvent } from 'react';

export const Input = ({
	children,
	type,
	id,
	name,
	placeholder,
	accept,
	className,
	onChange,
}: {
	children?: React.ReactNode;
	type: 'text' | 'email' | 'password' | 'file' | 'search';
	id: string;
	name: string;
	placeholder?: string;
	accept?: string;
	className?: string;
	onChange: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
}) => {
	return (
		<label>
			{children}
			<input
				onChange={onChange}
				type={type}
				id={id}
				name={name}
				placeholder={placeholder}
				accept={accept}
				className={`border-2 border-solid w-full h-full ${className}`}
			/>
		</label>
	);
};
