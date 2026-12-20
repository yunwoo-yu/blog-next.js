import { renderRichText } from '@/components/resume/highlight';
import type { Activity } from '@/constant/resume';

import SectionContainer from './SectionContainer';

/** 대외활동. 이력서(components/resume/Activities)와 같은 머리줄·목록 모양을 쓴다. */
export default function Activities({ activities }: { activities: Activity[] }) {
	return (
		<SectionContainer title="대외활동">
			<div className="flex flex-col gap-9 print:gap-4">
				{activities.map(activity => (
					<article key={activity.title} className="print:break-inside-avoid">
						<header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 print:mb-0">
							<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
								<h4 className="text-base font-bold leading-7 text-gray-950 dark:text-gray-100 print:leading-6 print:!text-gray-950">
									{activity.title}
								</h4>
								{activity.organization && (
									<span className="text-xs text-gray-500 dark:text-gray-400 print:!text-gray-500">
										{activity.organization}
									</span>
								)}
							</div>
							<p className="text-sm text-gray-500 dark:text-gray-400 print:!text-gray-500">{activity.period}</p>
						</header>
						{activity.items.length > 0 && (
							<ul className="ml-5 list-disc">
								{activity.items.map((item, index) => {
									const text = typeof item === 'string' ? item : item.text;
									const links = typeof item === 'string' ? undefined : item.links;
									return (
										<li
											key={index}
											className="my-1.5 break-keep text-pretty text-sm leading-7 text-gray-700 dark:text-gray-200 print:my-0.5 print:leading-[1.5625rem] print:!text-gray-800">
											{renderRichText(text, [], links)}
										</li>
									);
								})}
							</ul>
						)}
					</article>
				))}
			</div>
		</SectionContainer>
	);
}
