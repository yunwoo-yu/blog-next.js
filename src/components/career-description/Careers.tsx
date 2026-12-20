import { renderRichText } from '@/components/resume/highlight';
import { getCareerPeriod } from '@/constant/resume';
import type { DetailCareer, Project } from '@/portfolio/career-detail';

import SectionContainer from './SectionContainer';
import { sortServiceGroups } from './sort';

const PROJECT_DETAIL_LABELS = ['문제', '기여', '결과'];
const PRODUCT_LINK_LABELS: Record<string, string> = {
	Wello: '웰로 홈페이지',
	'Wello-biz': '웰로비즈 홈페이지',
};

const getProductLinkLabel = (title: string) => PRODUCT_LINK_LABELS[title] ?? `${title} 홈페이지`;

const linkClass =
	'text-xs text-blue-600 underline underline-offset-2 hover:text-blue-700 print:!text-blue-700 print:!underline dark:text-blue-400';

const muted = 'text-gray-500 dark:text-gray-400 print:!text-gray-500';
const body = 'text-gray-800 dark:text-gray-100 print:!text-gray-900';

/**
 * 본문 문단. 한국어는 어절 단위로 줄을 바꾸고(break-keep), 마지막 줄에 한 어절만 남지 않게 한다(text-pretty).
 * 인쇄에서는 문제·기여·결과 행을 쪼개지 않아(print:break-inside-avoid) 한 줄만 다음 쪽에 고립되지 않게 한다.
 */
const paragraph =
	'break-keep text-pretty print:[orphans:2] print:[widows:2] text-sm leading-8 text-gray-800 dark:text-gray-100 print:leading-[1.6875rem] print:!text-gray-800';

/** 원문의 빈 줄(\n\n)을 문단으로 나눈다. 링크는 마지막 문단 끝에만 붙인다. */
function DetailText({ detail }: { detail: Project['details'][number] }) {
	const paragraphs = detail.title.split(/\n{2,}/);

	return (
		<div className="space-y-3 print:space-y-1">
			{paragraphs.map((text, index) => (
				<p key={text} className={paragraph}>
					{renderRichText(text, detail.highlights, index === paragraphs.length - 1 ? detail.links : [])}
				</p>
			))}
		</div>
	);
}

interface CareersProps {
	careers: DetailCareer[];
	/** 섹션 제목 옆에 적는 총 경력(예: 2년 7개월). */
	totalCareer?: string;
}

/**
 * 경력: 이력서(components/resume/Careers)와 같은 세로선·링 도트·머리줄로 회사와 기간을 적고,
 * 서비스별로 프로젝트를 문제·기여·결과로 풀어 쓴다.
 */
export default function Careers({ careers, totalCareer }: CareersProps) {
	return (
		<SectionContainer title="경력" aside={totalCareer && `총 ${totalCareer}`}>
			<div className="flex flex-col gap-10 border-l border-gray-300 pl-6 dark:border-gray-600 print:ml-2 print:gap-6 print:border-gray-300">
				{careers.map(career => {
					const { text, duration, isOngoing } = getCareerPeriod(career);

					return (
						<article key={career.organization} className="relative print:break-inside-auto">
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

							<p
								className={`mt-4 break-keep text-pretty text-sm leading-8 print:mt-3 print:leading-[1.6875rem] ${body}`}>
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
									<section key={group.service} className="print:break-inside-auto">
										<header className="mb-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-b border-gray-300/70 pb-2.5 print:mb-1.5 print:pb-1.5 print:break-after-avoid print:!border-gray-200 dark:border-slate-700">
											<h5 className="text-base font-bold text-gray-950 dark:text-gray-50 print:!text-gray-950">
												{group.service}
											</h5>
											{group.serviceDescription && (
												<p className={`text-sm leading-6 ${muted}`}>· {group.serviceDescription}</p>
											)}
											{group.serviceUrl && (
												<a
													href={group.serviceUrl}
													target="_blank"
													rel="noopener noreferrer"
													className={`ml-auto ${linkClass}`}>
													{getProductLinkLabel(group.service)}
												</a>
											)}
										</header>

										<div className="divide-y divide-gray-300/70 dark:divide-slate-700 print:!divide-gray-200">
											{group.projects.map(project => (
												<article
													key={project.title}
													className="py-8 first:pt-0 last:pb-0 print:break-inside-auto print:py-1.5">
													<header className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 print:mb-2 print:break-after-avoid">
														<h6 className="break-keep text-pretty text-base font-bold leading-7 text-gray-950 dark:text-gray-50 print:leading-6 print:!text-gray-950">
															{project.title}
														</h6>
														{project.date && (
															<span className={`whitespace-nowrap text-xs tabular-nums ${muted}`}>{project.date}</span>
														)}
													</header>

													<dl className="space-y-4 print:space-y-2">
														{project.details.map((detail, index) => (
															<div
																key={PROJECT_DETAIL_LABELS[index] ?? index}
																className="grid grid-cols-[40px_1fr] gap-3 sm:grid-cols-[48px_1fr] sm:gap-4 print:grid-cols-[34px_1fr] print:gap-3 print:break-inside-avoid">
																<dt className="text-xs font-bold leading-8 text-violet-700 print:leading-[1.6875rem] print:!text-violet-700 dark:text-violet-300">
																	{PROJECT_DETAIL_LABELS[index] ?? '상세'}
																</dt>
																<dd>
																	<DetailText detail={detail} />
																</dd>
															</div>
														))}
													</dl>
												</article>
											))}
										</div>
									</section>
								))}
							</div>
						</article>
					);
				})}
			</div>
		</SectionContainer>
	);
}
