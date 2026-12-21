import { renderRichText } from '@/components/resume/highlight';
import type { Project } from '@/portfolio/career-detail';

/**
 * 본문 문단. 한국어는 어절 단위로 줄을 바꾸고(break-keep), 마지막 줄에 한 어절만 남지 않게 한다(text-pretty).
 * 인쇄에서는 문제·기여·결과 행을 쪼개지 않아(print:break-inside-avoid) 한 줄만 다음 쪽에 고립되지 않게 한다.
 */
const paragraph =
	'break-keep text-pretty print:[orphans:2] print:[widows:2] text-sm leading-8 text-gray-800 dark:text-gray-100 print:leading-[1.6875rem] print:!text-gray-800';

interface DetailTextProps {
	detail: Project['details'][number];
	/** 같은 프로젝트 안에서 상세 항목의 순서. 문단 key에 써 다른 항목과 겹치지 않게 한다. */
	detailIndex: number;
}

/** 원문의 빈 줄(\n\n)을 문단으로 나눈다. 링크는 마지막 문단 끝에만 붙인다. */
export default function DetailText({ detail, detailIndex }: DetailTextProps) {
	const paragraphs = detail.title.split(/\n{2,}/);

	return (
		<div className="space-y-3 print:space-y-1">
			{paragraphs.map((text, index) => (
				<p key={`detail-${detailIndex}-p-${index}`} className={paragraph}>
					{renderRichText(text, detail.highlights, index === paragraphs.length - 1 ? detail.links : [])}
				</p>
			))}
		</div>
	);
}
