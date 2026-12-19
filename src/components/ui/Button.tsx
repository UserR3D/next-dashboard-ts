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
	hover?: undefined | string;
	type?: 'submit' | 'reset' | 'button' | undefined;
	handleClick?: React.MouseEventHandler<HTMLButtonElement>;
}) => {
	return (
		<button
			onClick={handleClick}
			type={type}
			className={`${p} ${bg} ${color} ${border} ${hover} p-2 bg-[#0B0D0B] hover:hover:bg-[#191B1C] hover:ring-3 ring-1 transition rounded-lg`}
		>
			{children}
		</button>
	);
};
