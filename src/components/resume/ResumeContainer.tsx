interface ResumeContainerProps {
	title?: string;
	/** 제목 바로 옆에 붙이는 보조 정보(예: 총 경력). */
	titleAside?: React.ReactNode;
	titleClassName?: string;
	/** 제목 없이 쓰는 섹션의 바깥 여백(위쪽 간격)을 컴포넌트마다 다르게 줄 때 쓴다. */
	className?: string;
	children: React.ReactNode;
}

export default function ResumeContainer({
	title,
	titleAside,
	titleClassName = '',
	className = '',
	children,
}: ResumeContainerProps) {
	return (
		<section className={`[&_strong]:font-bold ${className}`}>
			{title && (
				<h3
					className={`mb-5 mt-14 flex items-center gap-3 text-xl font-bold after:h-px after:flex-1 after:bg-gray-300 dark:after:bg-gray-600 print:after:!bg-gray-300 text-gray-950 dark:text-gray-50 print:mb-3 print:mt-8 print:text-lg print:!text-gray-950 ${titleClassName}`}>
					<span>{title}</span>
					{titleAside}
				</h3>
			)}
			{children}
		</section>
	);
}
