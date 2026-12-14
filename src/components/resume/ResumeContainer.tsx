interface ResumeContainerProps {
	title?: string;
	titleClassName?: string;
	/** 제목 없이 쓰는 섹션의 바깥 여백(위쪽 간격)을 컴포넌트마다 다르게 줄 때 쓴다. */
	className?: string;
	children: React.ReactNode;
}

export default function ResumeContainer({
	title,
	titleClassName = '',
	className = '',
	children,
}: ResumeContainerProps) {
	return (
		<section className={`[&_strong]:font-bold ${className}`}>
			{title && (
				<h3
					className={`mb-5 mt-14 text-xl font-bold text-gray-950 dark:text-gray-50 print:mb-2 print:mt-3 print:text-lg print:!text-gray-950 ${titleClassName}`}>
					<span>{title}</span>
				</h3>
			)}
			{children}
		</section>
	);
}
