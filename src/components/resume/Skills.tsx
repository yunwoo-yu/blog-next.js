import { SKILL_GROUPS } from '@/constant/resume';

import ResumeContainer from './ResumeContainer';

/**
 * 기술 스택: 분야 | 기술 | 실제로 쓴 곳 을 한 줄씩 적는다.
 * 기술 열의 폭을 고정해 '쓴 곳'이 세로로 맞춰지게 하고, 좁은 화면에서는 세 칸을 아래로 쌓는다.
 */
export default function Skills() {
	return (
		<ResumeContainer className="mt-8 print:mt-6">
			<section aria-labelledby="skill-stack">
				<h3 id="skill-stack" className="text-sm font-bold text-violet-700 dark:text-violet-300 print:!text-violet-700">
					기술 스택
				</h3>
				<div className="mt-3 divide-y divide-gray-300/70 dark:divide-slate-700 print:mt-2 print:!divide-gray-200">
					{SKILL_GROUPS.map(group => (
						<div
							key={group.label}
							data-testid="skill-group"
							className="grid gap-y-1 py-2 first:pt-0 last:pb-0 sm:grid-cols-[88px_260px_minmax(0,1fr)] sm:items-baseline sm:gap-x-4 print:grid-cols-[72px_260px_minmax(0,1fr)] print:gap-x-4 print:py-1.5">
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
							<p className="break-keep text-pretty text-sm leading-6 text-gray-600 dark:text-gray-300 print:!text-gray-700">
								{group.usage}
							</p>
						</div>
					))}
				</div>
			</section>
		</ResumeContainer>
	);
}
