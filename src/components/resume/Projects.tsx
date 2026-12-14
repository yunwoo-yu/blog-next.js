import RESUME from '@/constant/resume';

import { renderRichText } from './highlight';
import ResumeContainer from './ResumeContainer';

const muted = 'text-gray-500 dark:text-gray-400 print:!text-gray-500';
const body = 'text-gray-800 dark:text-gray-100 print:!text-gray-900';
/** 불릿 맨 앞 소제목. 훑을 때 먼저 눈에 들어오도록 굵게 두고, 뒤 문장과는 여백과 공백으로 가른다. */
const heading = 'mr-1.5 font-bold text-gray-950 dark:text-gray-50 print:!text-gray-950';

/** 서비스를 만든 회사. 그룹 제목 대신 서비스 제목 줄에 작은 표식으로 붙인다. */
const company =
	'inline-flex items-center rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-medium leading-none text-slate-700 dark:bg-slate-700/80 dark:text-slate-100 print:!bg-slate-200 print:!text-slate-700';

/**
 * 프로젝트: 경력 순서대로 서비스를 늘어놓고, 서비스 이름을 제목으로 그 서비스에서 한 일을
 * 한 줄 불릿(결과는 문장 안에)으로 모아 적는다. 회사는 서비스 제목 줄에 표식으로 붙인다.
 */
export default function Projects() {
	return (
		<ResumeContainer title="프로젝트" titleClassName="print:mb-2 print:mt-3">
			<div className="flex flex-col gap-7 print:gap-3">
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

								<ul className="mt-2 list-disc space-y-2 pl-5 marker:text-gray-400 print:mt-1.5 print:space-y-1.5">
									{project.items.map(item => (
										<li
											key={item.title}
											data-testid="work-item"
											className={`break-keep text-sm leading-7 print:break-inside-avoid print:leading-[22px] ${body}`}>
											<strong className={heading}>{item.heading}</strong>{' '}
											{renderRichText(item.summary, item.highlights, item.links)}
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
