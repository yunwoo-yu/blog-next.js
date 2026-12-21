import type { ServiceGroup } from '@/portfolio/career-detail';

import { getProductLinkLabel } from './constants';
import ProjectArticle from './ProjectArticle';
import { muted } from './styles';

const linkClass =
	'text-xs text-blue-600 underline underline-offset-2 hover:text-blue-700 print:!text-blue-700 print:!underline dark:text-blue-400';

/** 서비스 하나의 묶음: 서비스 이름·설명·홈페이지 링크 아래에 프로젝트를 차례로 둔다. */
export default function ServiceGroupSection({ group }: { group: ServiceGroup }) {
	return (
		<section className="print:break-inside-auto">
			<header className="mb-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-b border-gray-300/70 pb-2.5 print:mb-1.5 print:pb-1.5 print:break-after-avoid print:!border-gray-200 dark:border-slate-700">
				<h5 className="text-base font-bold text-gray-950 dark:text-gray-50 print:!text-gray-950">{group.service}</h5>
				{group.serviceDescription && <p className={`text-sm leading-6 ${muted}`}>· {group.serviceDescription}</p>}
				{group.serviceUrl && (
					<a href={group.serviceUrl} target="_blank" rel="noopener noreferrer" className={`ml-auto ${linkClass}`}>
						{getProductLinkLabel(group.service)}
					</a>
				)}
			</header>

			<div className="divide-y divide-gray-300/70 dark:divide-slate-700 print:!divide-gray-200">
				{group.projects.map(project => (
					<ProjectArticle key={project.title} project={project} />
				))}
			</div>
		</section>
	);
}
