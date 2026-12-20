import Image from 'next/image';

import salinLogo from '@/assets/images/resume-salin.jpg';
import welloLogo from '@/assets/images/resume-wello.png';
import { ORGANIZATIONS } from '@/constant/organizations';
import RESUME, { formatMonths, getCareerMonths, getCareerPeriod, getOrganizationSummary } from '@/constant/resume';

import { ProjectServices } from './Projects';
import ResumeContainer from './ResumeContainer';

const muted = 'text-gray-500 dark:text-gray-400 print:!text-gray-500';
const body = 'text-gray-800 dark:text-gray-100 print:!text-gray-900';
const logos = new Map([
	[ORGANIZATIONS.WELLO as string, welloLogo],
	[ORGANIZATIONS.SALIN, salinLogo],
]);

/**
 * 경력: 하나의 세로선 아래에 회사마다 회사명, 직무·기간·퇴사 사유, 소개,
 * 프로젝트 개수(서비스별)를 차례로 적는다. 세로선 위에는 무채색 링 도트를 얹어 항목의 시작을 표시한다.
 * 한 일은 프로젝트 섹션에서 서비스별로 모아 적는다.
 */
export default function Careers({ integrated = false }: { integrated?: boolean }) {
	return (
		<ResumeContainer
			title="경력"
			titleAside={
				<span data-testid="total-career" className={`-ml-1 text-sm font-normal tabular-nums ${muted}`}>
					총 {formatMonths(RESUME.careers.reduce((sum, career) => sum + getCareerMonths(career), 0))}
				</span>
			}>
			<div
				className={
					integrated
						? 'divide-y divide-gray-300 dark:divide-gray-600 print:!divide-gray-300'
						: 'flex flex-col gap-8 border-l border-gray-300 pl-6 dark:border-gray-600 print:ml-2 print:gap-6 print:border-gray-300'
				}>
				{RESUME.careers.map(career => {
					const { text, duration, isOngoing } = getCareerPeriod(career);
					const { projects, services } = getOrganizationSummary(RESUME.projects, career.organization);
					const logo = integrated && logos.get(career.organization);

					return (
						<article
							key={career.organization}
							className={integrated ? 'py-6 first:pt-0 last:pb-0 print:py-3' : 'relative print:break-inside-avoid'}>
							{/* 세로선 위에 얹는 무채색 링 도트. 선(1px 테두리 중심 = 본문 왼쪽에서 -24.5px)과 도트 중심을 맞추려고
							    홀수 폭 11px을 -30px(-24.5px - 5.5px)에 둔다. 짝수 폭은 중심이 정수 픽셀에만 놓여 0.5px 어긋난다. */}
							{!integrated && (
								<span
									aria-hidden="true"
									className="absolute -left-[30px] top-2 h-[11px] w-[11px] rounded-full border-2 border-gray-700 bg-white dark:border-gray-300 dark:bg-gray-950 print:!border-gray-700 print:!bg-white"
								/>
							)}
							{/* 머리줄: 왼쪽에 회사·직무, 오른쪽에 기간·퇴사 사유. 좁은 화면에서는 아래로 쌓는다. */}
							<header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 print:break-after-avoid">
								<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
									<h4 className="inline-flex items-center gap-2 text-xl font-bold text-gray-950 dark:text-gray-50 print:text-lg print:!text-gray-950">
										{/* 원본(200~240px)을 그대로 써 인쇄에서도 선명하게 한다. 최적화하면 화면 1배 기준 32px 축소본이 PDF에 들어가 뭉개진다. */}
										{logo && <Image src={logo} alt="" width={24} height={24} unoptimized className="rounded-sm" />}
										{/* 회사명은 밑줄로 링크임을 드러내 회사 사이트로 연결한다. */}
										{career.url ? (
											<a
												href={career.url}
												target="_blank"
												rel="noreferrer"
												className="underline decoration-gray-400 decoration-1 underline-offset-4 hover:decoration-current print:decoration-gray-400">
												{career.organization}
											</a>
										) : (
											career.organization
										)}
									</h4>
									<p className={`text-sm ${body}`}>{career.position}</p>
								</div>
								<p className={`text-sm tabular-nums ${muted}`}>
									{text} {duration && <span className={isOngoing ? 'print:hidden' : ''}>({duration})</span>}
									{career.exitReason && <span data-testid="exit-reason"> · {career.exitReason}</span>}
								</p>
							</header>
							<p
								className={`mt-3 break-keep text-pretty text-sm leading-7 print:mt-2 print:leading-6 ${body} ${integrated ? 'print:break-inside-avoid print:break-after-avoid' : ''}`}>
								{career.description}
							</p>
							{/* 같은 서비스 목록이 바로 아래 프로젝트 섹션에 있으므로 인쇄에서는 줄여 2쪽에 맞춘다. */}
							{integrated ? (
								<ProjectServices
									projects={RESUME.projects.filter(project => project.organization === career.organization)}
									integrated
								/>
							) : (
								<p data-testid="project-summary" className={`mt-2 text-sm font-bold print:hidden ${body}`}>
									프로젝트 {projects}개
									<span className={`font-normal ${muted}`}>
										{' · '}
										{services.map(({ service }) => service).join(' / ')}
									</span>
								</p>
							)}
						</article>
					);
				})}
			</div>
		</ResumeContainer>
	);
}
