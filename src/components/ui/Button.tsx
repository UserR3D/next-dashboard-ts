export const Button = ({
	children,
	p,
	bg,
	color,
	border,
	hover,
	type,
	handleClick,
}: {
	children: React.ReactNode;
	p?: string;
	bg?: string;
	color?: string;
	border?: string;
	hover?: string;
	type?: 'submit' | 'reset' | 'button' | undefined;
	handleClick?: React.MouseEventHandler<HTMLButtonElement>;
}) => {
	return (
		<button
			onClick={handleClick}
			type={type}
			className={`${p} ${bg} ${color} ${border} ${hover} transition`}
		>
			{children}
		</button>
	);
};
