import type { Project } from '@/portfolio/career-detail';

import { getProjectDetailLabel } from './constants';
import DetailText from './DetailText';
import { muted } from './styles';

/** 프로젝트 한 건: 제목·기간과 문제·기여·결과 상세를 나란히 놓는다. */
export default function ProjectArticle({ project }: { project: Project }) {
	return (
		<article className="py-8 first:pt-0 last:pb-0 print:break-inside-auto print:py-1.5">
			<header className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 print:mb-2 print:break-after-avoid">
				<h6 className="break-keep text-pretty text-base font-bold leading-7 text-gray-950 dark:text-gray-50 print:leading-6 print:!text-gray-950">
					{project.title}
				</h6>
				{project.date && <span className={`whitespace-nowrap text-xs tabular-nums ${muted}`}>{project.date}</span>}
			</header>

			<dl className="space-y-4 print:space-y-2">
				{project.details.map((detail, index) => (
					<div
						key={`detail-${index}`}
						className="grid grid-cols-[40px_1fr] gap-3 sm:grid-cols-[48px_1fr] sm:gap-4 print:grid-cols-[34px_1fr] print:gap-3 print:break-inside-avoid">
						<dt className="text-xs font-bold leading-8 text-violet-700 print:leading-[1.6875rem] print:!text-violet-700 dark:text-violet-300">
							{getProjectDetailLabel(index)}
						</dt>
						<dd>
							<DetailText detail={detail} detailIndex={index} />
						</dd>
					</div>
				))}
			</dl>
		</article>
	);
}
