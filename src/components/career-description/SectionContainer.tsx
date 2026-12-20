interface SectionContainerProps {
	title?: string;
	titleClassName?: string;
	/** 제목 줄 오른쪽 끝에 작게 적는 보조 정보(예: 총 경력). */
	aside?: string;
	children: React.ReactNode;
}

/** 경력기술서 섹션. 이력서(ResumeContainer)와 같은 제목 크기·구분선·간격을 쓰고, 제목 뒤 선 오른쪽에 보조 정보를 둔다. */
export default function SectionContainer({ title, titleClassName = '', aside, children }: SectionContainerProps) {
	return (
		<section className="[&_strong]:font-bold">
			{title && (
				<div
					className={`mb-6 mt-16 flex items-center gap-3 after:order-1 after:h-px after:flex-1 after:bg-gray-300 dark:after:bg-gray-600 print:mb-2.5 print:mt-6 print:after:!bg-gray-300 ${titleClassName}`}>
					<h3 className="text-xl font-bold text-gray-950 dark:text-gray-50 print:text-lg print:!text-gray-950">
						{title}
					</h3>
					{aside && (
						<p
							data-testid="section-aside"
							className="order-2 whitespace-nowrap text-sm tabular-nums text-gray-500 dark:text-gray-400 print:!text-gray-500">
							{aside}
						</p>
					)}
				</div>
			)}
			{children}
		</section>
	);
}
