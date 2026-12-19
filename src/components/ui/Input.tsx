export const Input = ({
	children,
	type,
	id,
	name,
	setInput,
}: {
	children: React.ReactNode;
	type: 'text' | 'email' | 'password' | 'file' | 'search';
	id: string;
	name: string;
	setInput: React.Dispatch<React.SetStateAction<string>>;
}) => {
	return (
		<label>
			{children}
			<input
				onChange={(e) => {
					setInput(e.target.value);
				}}
				type={type}
				id={id}
				name={name}
				className="border-2 border-solid-"
			/>
		</label>
	);
};
