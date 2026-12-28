export const Input = ({
	children,
	type,
	id,
	name,
	placeholder,
	setValue,
	value,
}: {
	children?: React.ReactNode;
	type: 'text' | 'email' | 'password' | 'file' | 'search';
	id: string;
	name: string;
	placeholder: string;
	setValue: React.Dispatch<React.SetStateAction<string>>;
	value: string;
}) => {
	return (
		<label>
			{children}
			<input
				onChange={(e) => {
					setValue(e.target.value);
				}}
				value={value}
				type={type}
				id={id}
				name={name}
				placeholder={placeholder}
				className="border-2 border-solid w-full"
			/>
		</label>
	);
};
