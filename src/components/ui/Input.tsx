import { ChangeEvent } from 'react';

export const Input = ({
	type,
	id,
	name,
	placeholder,
	accept,
	className,
	value,
	onChange,
}: {
	type: 'text' | 'email' | 'password' | 'file' | 'search';
	id: string;
	name: string;
	placeholder?: string;
	accept?: string;
	className?: string;
	value?: string;
	onChange: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
}) => {
	return (
		<input
			onChange={onChange}
			type={type}
			id={id}
			name={name}
			placeholder={placeholder}
			accept={accept}
			value={value}
			className={`border-2 border-solid w-full h-full ${className}`}
		/>
	);
};
