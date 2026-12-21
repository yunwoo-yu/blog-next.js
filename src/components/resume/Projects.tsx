import RESUME, { type ProjectItem, type ServiceProject } from '@/constant/resume';

import { renderRichText } from './highlight';
import ResumeContainer from './ResumeContainer';

const muted = 'text-gray-500 dark:text-gray-400 print:!text-gray-500';
const body = 'text-gray-800 dark:text-gray-100 print:!text-gray-900';
/** 항목 소제목. 내용 위 한 줄에 따로 세워 소제목만 훑어도 무슨 일이었는지 읽히게 한다. */
const heading = 'font-bold text-gray-950 dark:text-gray-50 print:!text-gray-950';

export default function Projects() {
	return (
		<ResumeContainer title="프로젝트">
			<div className="space-y-5 print:space-y-4">
				{RESUME.careers.map(career => {
					const projects = RESUME.projects.filter(project => project.organization === career.organization);
					if (!projects.length) return null;

					return (
						<section
							key={career.organization}
							aria-label={career.organization}
							className="rounded-lg border border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900/50 print:rounded-none print:border-0 print:!bg-white">
							<h4 className="rounded-t-[7px] border-b border-slate-300 bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-800 sm:px-5 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 print:rounded-none print:!border-slate-300 print:!bg-white print:px-0 print:py-1 print:!text-slate-950 print:break-after-avoid">
								{career.organization}
							</h4>
							<StandaloneServiceList projects={projects} />
						</section>
					);
				})}
			</div>
		</ResumeContainer>
	);
}

/** 단독 프로젝트 섹션: 회사 카드 안에 서비스를 구분선으로 나열하고 불릿 목록으로 한 일을 적는다. */
export function StandaloneServiceList({ projects }: { projects: ServiceProject[] }) {
	return (
		<div className="divide-y divide-slate-200 px-4 sm:px-5 dark:divide-slate-700 print:divide-slate-200 print:px-0">
			{projects.map(project => (
				<section key={project.service} className="py-4 sm:py-5 print:py-2">
					<header className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 break-keep print:break-after-avoid">
						<h5 className={`text-base ${heading}`}>{project.service}</h5>
						{project.serviceDescription && (
							<p className={`text-sm leading-6 ${muted}`}>· {project.serviceDescription}</p>
						)}
					</header>
					<ul className="mt-3 list-disc space-y-3 pl-5 marker:text-gray-400 print:mt-2 print:space-y-2.5">
						{project.items.map(item => (
							<WorkItem key={item.title} item={item} />
						))}
					</ul>
				</section>
			))}
		</div>
	);
}

/** 통합 레이아웃의 서비스 목록: 경력 아래에 서비스 제목과 항목을 구분선으로 잇는다. */
export function IntegratedServiceList({ projects }: { projects: ServiceProject[] }) {
	return (
		<div className="mt-5 divide-y divide-gray-300 dark:divide-gray-600 print:mt-3 print:!divide-gray-300">
			{projects.map(project => (
				<section
					key={project.service}
					// 항목이 적은 서비스는 인쇄에서 쪽 중간에 갈리지 않게 해, 다음 쪽이 서비스 제목 없이 시작하지 않게 한다.
					className={`py-4 first:pt-0 last:pb-0 print:py-2 ${project.items.length <= 2 ? 'print:break-inside-avoid' : ''}`}>
					<ServiceTitle project={project} />
					{/* Safari VoiceOver는 목록 장식이 없으면 목록 의미를 잃어 통합 레이아웃에는 role을 명시한다. */}
					{/* biome-ignore lint/a11y/noRedundantRoles: 기존 접근성 속성 유지 */}
					<ul role="list" className="mt-2 space-y-3 print:mt-1 print:space-y-1.5">
						{project.items.map(item => (
							<WorkItem key={item.title} item={item} />
						))}
					</ul>
				</section>
			))}
		</div>
	);
}

/** 프로젝트 항목 한 건: 굵은 소제목 아래에 요약과 링크를 둔다. */
function WorkItem({ item }: { item: ProjectItem }) {
	return (
		<li
			data-testid="work-item"
			className={`break-keep text-sm leading-7 print:break-inside-avoid print:leading-6 ${body}`}>
			{/* 소제목을 본문 위 한 줄에 따로 세워, 본문의 굵은 성과 구절과 섞이지 않고 항목 시작점이 보이게 한다. */}
			<strong className={`block ${heading}`}>{item.heading}</strong>
			<span className="block text-pretty">{renderRichText(item.summary, item.highlights, item.links)}</span>
		</li>
	);
}

/**
 * 통합 레이아웃의 서비스 제목: 무슨 서비스인지(설명)를 먼저 굵게 쓰고 서비스 이름을 뒤에 붙인다.
 * 회사명(웰로) 바로 다음에 서비스 이름(Wello)이 와서 반복처럼 읽히지 않게 하려는 순서다.
 * 사이트가 있는 서비스는 이름을 사이트 링크로 건다.
 */
function ServiceTitle({ project }: { project: ServiceProject }) {
	const name = 'font-bold text-violet-700 dark:text-violet-300 print:!text-violet-700';

	return (
		<h5 className="break-keep text-base font-bold leading-7 text-gray-950 dark:text-gray-50 print:break-after-avoid print:!text-gray-950">
			{project.serviceDescription && <>{project.serviceDescription} </>}
			{project.serviceUrl ? (
				<a
					href={project.serviceUrl}
					target="_blank"
					rel="noreferrer"
					className={`${name} underline-offset-2 hover:underline`}>
					{project.service}
				</a>
			) : (
				<span className={name}>{project.service}</span>
			)}
		</h5>
	);
}
