import { SKILL_GROUPS } from '@/constant/resume';

import ResumeContainer from './ResumeContainer';

/**
 * 기술 스택: 분야 | 기술 두 칸으로 한 줄씩 적는다.
 * 분야 칸 폭을 고정해 기술 목록이 세로로 맞춰지게 하고, 좁은 화면에서는 두 칸을 아래로 쌓는다.
 */
/** 경력 뒤에 독립 섹션으로 둘 때 쓰는 제목 모양. ResumeContainer 의 섹션 제목(구분선 포함)과 같다. */
const SECTION_TITLE =
	'mb-5 flex items-center gap-3 text-xl font-bold text-gray-950 after:h-px after:flex-1 after:bg-gray-300 dark:text-gray-50 dark:after:bg-gray-600 print:mb-3 print:text-lg print:!text-gray-950 print:after:!bg-gray-300';
/** 소개 바로 아래에 둘 때 쓰는 작은 소제목 모양(일하는 방식과 같다). */
const SUB_TITLE = 'text-sm font-bold text-violet-700 dark:text-violet-300 print:!text-violet-700';

/** standalone: 경력 뒤에 독립 섹션으로 둔다(통합 레이아웃). 기본은 소개 바로 아래의 소제목. */
export default function Skills({ standalone = false }: { standalone?: boolean }) {
	return (
		<ResumeContainer className={standalone ? 'mt-14 print:mt-8' : 'mt-8 print:mt-6'}>
			<section aria-labelledby="skill-stack">
				<h3 id="skill-stack" className={standalone ? SECTION_TITLE : SUB_TITLE}>
					<span>기술 스택</span>
				</h3>
				<div
					className={`divide-y divide-gray-300/70 dark:divide-slate-700 print:!divide-gray-200 ${standalone ? '' : 'mt-3 print:mt-2'}`}>
					{SKILL_GROUPS.map(group => (
						<div
							key={group.label}
							data-testid="skill-group"
							className="grid gap-y-1 py-2 first:pt-0 last:pb-0 sm:grid-cols-[96px_minmax(0,1fr)] sm:items-baseline sm:gap-x-4 print:grid-cols-[84px_minmax(0,1fr)] print:gap-x-4 print:py-1.5">
							<p className="text-sm text-gray-500 dark:text-gray-400 print:!text-gray-500">{group.label}</p>
							<ul className="flex flex-wrap items-baseline text-sm font-bold leading-6 text-gray-950 dark:text-gray-50 print:!text-gray-950">
								{group.skills.map(skill => (
									// 구분점은 글자가 아니라 의사 요소로 그려 복사·읽기에 섞이지 않게 한다.
									<li
										key={skill}
										className="whitespace-nowrap before:px-1.5 before:font-normal before:text-gray-400 before:content-['·'] first:before:content-none">
										{skill}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</section>
		</ResumeContainer>
	);
}
