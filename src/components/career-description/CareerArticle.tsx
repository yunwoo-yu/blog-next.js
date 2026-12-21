import { getCareerPeriod } from '@/constant/resume';
import type { DetailCareer } from '@/portfolio/career-detail';

import ServiceGroupSection from './ServiceGroupSection';
import { sortServiceGroups } from './sort';
import { body, muted } from './styles';

/** 회사 한 곳: 머리줄·소개·기술 스택 아래에 서비스별 프로젝트 묶음을 둔다. */
export default function CareerArticle({ career }: { career: DetailCareer }) {
	const { text, duration, isOngoing } = getCareerPeriod(career);

	return (
		<article className="relative print:break-inside-auto">
			{/* 세로선 위에 얹는 무채색 링 도트. 이력서의 Careers 와 같은 위치·크기다. */}
			<span
				aria-hidden="true"
				className="absolute -left-[30px] top-2 h-[11px] w-[11px] rounded-full border-2 border-gray-700 bg-white dark:border-gray-300 dark:bg-gray-950 print:!border-gray-700 print:!bg-white"
			/>
			<header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
				<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
					<h4 className="text-xl font-bold text-gray-950 dark:text-gray-50 print:text-lg print:!text-gray-950">
						{career.organization}
					</h4>
					<p className={`text-sm ${body}`}>{career.position}</p>
				</div>
				<p className={`text-sm tabular-nums ${muted}`}>
					{text} {duration && <span className={isOngoing ? 'print:hidden' : ''}>({duration})</span>}
					{career.exitReason && <span data-testid="exit-reason"> · {career.exitReason}</span>}
				</p>
			</header>

			<p className={`mt-4 break-keep text-pretty text-sm leading-8 print:mt-3 print:leading-[1.6875rem] ${body}`}>
				{career.description}
			</p>

			<p data-testid="career-tech-stack" className={`mt-2 text-xs print:mt-1 ${muted}`}>
				{career.techStack.map((stack, index) => (
					<span key={stack}>
						{index > 0 && ' ·\u00A0'}
						<span className="whitespace-nowrap">{stack}</span>
					</span>
				))}
			</p>

			<div className="mt-8 flex flex-col gap-12 print:mt-4 print:gap-3">
				{sortServiceGroups(career.serviceGroups).map(group => (
					<ServiceGroupSection key={group.service} group={group} />
				))}
			</div>
		</article>
	);
}
