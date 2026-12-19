interface SectionContainerProps {
	title?: string;
	titleClassName?: string;
	/** 제목 줄 오른쪽 끝에 작게 적는 보조 정보(예: 총 경력). */
	aside?: string;
	children: React.ReactNode;
}

/** 경력기술서 섹션. 제목 뒤로 가는 선을 그어 섹션의 시작을 표시한다. */
export default function SectionContainer({ title, titleClassName = '', aside, children }: SectionContainerProps) {
	return (
		<section className="[&_strong]:font-bold">
			{title && (
				<div
					className={`mb-6 mt-12 flex items-center gap-3 after:order-1 after:h-px after:flex-1 after:bg-violet-200 dark:after:bg-violet-300/35 print:mb-4 print:mt-7 print:after:!bg-violet-200 ${titleClassName}`}>
					<h3 className="text-2xl font-bold text-gray-950 dark:text-gray-50 print:text-xl print:!text-gray-950">
						{title}
					</h3>
					{aside && (
						<p
							data-testid="section-aside"
							className="order-2 text-sm text-gray-500 dark:text-gray-400 print:!text-gray-500">
							{aside}
						</p>
					)}
				</div>
			)}
			{children}
		</section>
	);
}
