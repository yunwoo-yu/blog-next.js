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

/**
 * 본문 문단. 한국어는 어절 단위로 줄을 바꾸고(break-keep), 마지막 줄에 한 어절만 남지 않게 한다(text-pretty).
 * 인쇄에서는 긴 문단이 쪽 사이에서 나뉘되 한 줄만 따로 남지 않게 한다(orphans·widows).
 */
const paragraph =
	'break-keep text-pretty print:[orphans:2] print:[widows:2] text-sm leading-7 text-gray-700 dark:text-gray-200 print:leading-6 print:!text-gray-800';

/** 원문의 빈 줄(\n\n)을 문단으로 나눈다. 링크는 마지막 문단 끝에만 붙인다. */
function DetailText({ detail }: { detail: Project['details'][number] }) {
	const paragraphs = detail.title.split(/\n{2,}/);

	return (
		<div className="space-y-2 print:space-y-1">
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

export default function Careers({ careers, totalCareer }: CareersProps) {
	return (
		<SectionContainer
			title="경력"
			aside={totalCareer && `총 ${totalCareer}`}
			titleClassName="mt-5 print:mb-3 print:mt-2">
			<div className="flex flex-col gap-12 print:gap-8">
				{careers.map(career => {
					const { text, duration, isOngoing } = getCareerPeriod(career);

					return (
						<article
							key={career.organization}
							className="border-l border-violet-200 pl-5 print:break-inside-auto print:!border-violet-200 dark:border-violet-300/40">
							<header className="pb-5 print:pb-2">
								<div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
									<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
										<h4 className="text-xl font-bold text-gray-950 dark:text-gray-50 print:text-lg print:!text-gray-950">
											{career.organization}
										</h4>
										<span className="text-sm text-gray-700 dark:text-gray-300 print:!text-gray-700">
											{career.position}
										</span>
									</div>
									<p className="text-sm text-gray-500 dark:text-gray-400 print:!text-gray-500">
										{text} {duration && <span className={isOngoing ? 'print:hidden' : ''}>({duration})</span>}
										{career.exitReason && (
											<span data-testid="exit-reason" className="text-xs font-normal">
												{' '}
												· {career.exitReason}
											</span>
										)}
									</p>
								</div>

								<p className={`mt-4 print:mt-2 ${paragraph}`}>{career.description}</p>

								<ul className="mt-3 flex flex-wrap gap-1.5 print:mt-2 print:gap-1">
									{career.techStack.map(tech => (
										<li
											key={tech}
											className="rounded-md bg-slate-200 px-2 py-1 text-xs text-slate-800 print:!bg-slate-200 print:py-0.5 print:!text-slate-800 dark:bg-slate-700/80 dark:text-slate-100">
											{tech}
										</li>
									))}
								</ul>
							</header>

							<div className="mt-6 flex flex-col gap-10 print:mt-2 print:gap-5">
								{sortServiceGroups(career.serviceGroups).map(group => (
									<section key={group.service} className="print:break-inside-auto">
										<header className="mb-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-b border-gray-300 pb-2 print:mb-2 print:break-after-avoid print:!border-gray-200 dark:border-slate-700">
											<h5 className="text-base font-bold text-violet-700 print:!text-violet-700 dark:text-violet-300">
												{group.service}
											</h5>
											{group.serviceDescription && (
												<p className="text-xs text-gray-500 print:!text-gray-500 dark:text-gray-400">
													· {group.serviceDescription}
												</p>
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

										<div className="divide-y divide-dashed divide-gray-300 dark:divide-slate-700 print:!divide-gray-200">
											{group.projects.map(project => (
												<article
													key={project.title}
													className="py-6 first:pt-0 last:pb-0 print:break-inside-auto print:py-2">
													<header className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 print:mb-2 print:break-after-avoid">
														<h6 className="break-keep text-pretty text-base font-bold leading-7 text-gray-950 dark:text-gray-100 print:leading-6 print:!text-gray-950">
															{project.title}
														</h6>
														{project.date && (
															<span className="whitespace-nowrap text-xs tabular-nums text-gray-500 print:!text-gray-500 dark:text-gray-400">
																{project.date}
															</span>
														)}
													</header>

													<dl className="space-y-3 print:space-y-1.5">
														{project.details.map((detail, index) => (
															<div
																key={PROJECT_DETAIL_LABELS[index] ?? index}
																className="grid grid-cols-[40px_1fr] gap-3 sm:grid-cols-[48px_1fr] sm:gap-4 print:grid-cols-[34px_1fr] print:gap-3">
																<dt className="text-xs font-bold leading-7 text-destructive print:leading-6">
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
