import RESUME from '@/constant/resume';

import { renderRichText } from './highlight';
import ResumeContainer from './ResumeContainer';

const muted = 'text-gray-500 dark:text-gray-400 print:!text-gray-500';
const body = 'text-gray-800 dark:text-gray-100 print:!text-gray-900';
/** 항목 소제목. 내용 위 한 줄에 따로 세워 소제목만 훑어도 무슨 일이었는지 읽히게 한다. */
const heading = 'font-bold text-gray-950 dark:text-gray-50 print:!text-gray-950';

/** 서비스를 만든 회사. 그룹 제목 대신 서비스 제목 줄에 작은 표식으로 붙인다. */
const company =
	'inline-flex items-center rounded bg-slate-200 px-1.5 py-0.5 text-xs leading-none text-slate-700 dark:bg-slate-700/80 dark:text-slate-100 print:!bg-slate-200 print:!text-slate-700';

/**
 * 프로젝트: 경력 순서대로 서비스를 늘어놓고, 서비스 이름을 제목으로 그 서비스에서 한 일을
 * 한 줄 불릿(결과는 문장 안에)으로 모아 적는다. 회사는 서비스 제목 줄에 표식으로 붙인다.
 */
export default function Projects() {
	// 인쇄에서는 1쪽을 요약(소개·일하는 방식·기술·경력)으로 끝내고 프로젝트를 2쪽부터 시작한다.
	return (
		<ResumeContainer title="프로젝트" className="print:break-before-page">
			<div className="flex flex-col gap-7 print:gap-5">
				{RESUME.careers.flatMap(career =>
					RESUME.projects
						.filter(project => project.organization === career.organization)
						.map(project => (
							<section key={project.service} data-org={career.organization}>
								<div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 print:break-after-avoid">
									<h5 className="text-base font-bold text-gray-950 dark:text-gray-50 print:!text-gray-950">
										{project.service}
									</h5>
									<span data-testid="project-company" className={company}>
										{career.organization}
									</span>
									{project.serviceDescription && (
										<p className={`text-sm leading-6 ${muted}`}>· {project.serviceDescription}</p>
									)}
								</div>

								{/* 소제목을 내용 위 한 줄에 따로 세우고, 내용은 전체 폭을 쓴다. 불릿 점은 소제목 줄에 맞춘다. */}
								<ul className="mt-3 list-disc space-y-3 pl-5 marker:text-gray-400 print:mt-2 print:space-y-2.5">
									{project.items.map(item => (
										<li
											key={item.title}
											data-testid="work-item"
											className={`break-keep text-sm leading-7 print:break-inside-avoid print:leading-6 ${body}`}>
											<strong className={`block ${heading}`}>{item.heading}</strong>
											<span className="block text-pretty">
												{renderRichText(item.summary, item.highlights, item.links)}
											</span>
										</li>
									))}
								</ul>
							</section>
						)),
				)}
			</div>
		</ResumeContainer>
	);
}
