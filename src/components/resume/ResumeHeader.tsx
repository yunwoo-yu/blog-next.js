import Address from './Address';
import NameTitle from './NameTitle';
import PrintButton from './PrintButton';

interface ResumeHeaderProps {
	/** 화면에는 숨기고 보조기기에 읽히는 문서 제목. */
	documentTitle?: string;
	/** 이름 위에 작게 보이는 문서 종류(예: 경력기술서). 이력서에는 두지 않는다. */
	label?: string;
}

export default function ResumeHeader({ documentTitle = '프론트엔드 개발자 이력서', label }: ResumeHeaderProps) {
	return (
		<div className="mb-10 print:mb-6">
			<h2 className="sr-only">{documentTitle}</h2>
			<div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
				<div className="flex flex-col gap-2">
					{label && (
						<p
							data-testid="document-label"
							className="text-sm font-bold tracking-wide text-violet-700 dark:text-violet-300 print:!text-violet-700">
							{label}
						</p>
					)}
					<NameTitle />
				</div>
				<div className="flex flex-col items-start gap-6 sm:items-end">
					<PrintButton />
					<Address />
				</div>
			</div>
		</div>
	);
}
