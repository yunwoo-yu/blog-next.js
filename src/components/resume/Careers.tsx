import RESUME, { getCareerPeriod, getOrganizationSummary } from '@/constant/resume';

import ResumeContainer from './ResumeContainer';

const muted = 'text-gray-500 dark:text-gray-400 print:!text-gray-500';
const body = 'text-gray-800 dark:text-gray-100 print:!text-gray-900';

/**
 * 경력: 하나의 세로선 아래에 회사마다 회사명, 직무·기간·퇴사 사유, 소개, 다룬 기술,
 * 프로젝트 개수(서비스별)를 차례로 적는다. 세로선 위에는 무채색 링 도트를 얹어 항목의 시작을 표시한다.
 * 한 일은 프로젝트 섹션에서 서비스별로 모아 적는다.
 */
export default function Careers() {
	return (
		<ResumeContainer title="경력" titleClassName="print:mb-2 print:mt-3">
			<div className="flex flex-col gap-8 border-l border-gray-300 pl-6 dark:border-gray-600 print:gap-3 print:border-gray-300">
				{RESUME.careers.map(career => {
					const { text, duration, isOngoing } = getCareerPeriod(career);
					const { projects, services } = getOrganizationSummary(RESUME.projects, career.organization);

					return (
						<article key={career.organization} className="relative print:break-inside-avoid">
							{/* 세로선 위에 얹는 무채색 링 도트. 선(1px 테두리 중심 = 본문 왼쪽에서 -24.5px)과 도트 중심을 맞추려고
							    홀수 폭 11px을 -30px(-24.5px - 5.5px)에 둔다. 짝수 폭은 중심이 정수 픽셀에만 놓여 0.5px 어긋난다. */}
							<span
								aria-hidden="true"
								className="absolute -left-[30px] top-2 h-[11px] w-[11px] rounded-full border-2 border-gray-700 bg-white dark:border-gray-300 dark:bg-gray-950 print:!border-gray-700 print:!bg-white"
							/>
							<h4 className="text-xl font-bold text-gray-950 dark:text-gray-50 print:text-lg print:!text-gray-950">
								{career.organization}
							</h4>
							<div className="print:flex print:flex-wrap print:items-baseline print:gap-x-3">
								<p className={`mt-1 text-sm ${body}`}>{career.position}</p>
								<p className={`mt-1 text-sm ${muted}`}>
									{text} {duration && <span className={isOngoing ? 'print:hidden' : ''}>({duration})</span>}
									{career.exitReason && <span data-testid="exit-reason"> · {career.exitReason}</span>}
								</p>
							</div>
							<p className={`mt-3 break-keep text-sm leading-7 print:mt-1 print:leading-6 ${body}`}>
								{career.description}
							</p>
							<p data-testid="career-tech-stack" className={`mt-1 text-xs ${muted}`}>
								{career.techStack.map((stack, index) => (
									/* 기술 이름은 중간에서 끊기지 않게 하고, 줄을 바꿀 때는 앞의 가운데점과 함께 내려간다. */
									<span key={stack}>
										{index > 0 && ' ·\u00A0'}
										<span className="whitespace-nowrap">{stack}</span>
									</span>
								))}
							</p>
							{/* 같은 서비스 목록이 바로 아래 프로젝트 섹션에 있으므로 인쇄에서는 줄여 2쪽에 맞춘다. */}
							<p data-testid="project-summary" className={`mt-2 text-sm font-medium print:hidden ${body}`}>
								프로젝트 {projects}개
								<span className={`font-normal ${muted}`}>
									{' · '}
									{services.map(({ service }) => service).join(' / ')}
								</span>
							</p>
						</article>
					);
				})}
			</div>
		</ResumeContainer>
	);
}
