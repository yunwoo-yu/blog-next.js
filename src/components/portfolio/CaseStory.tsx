import { type CaseStory as CaseStoryData, getVisibleStory } from '@/portfolio/stories';
import { cn } from '@/utils/utils';

import Paragraphs from './Paragraphs';
import SequenceDiagram from './SequenceDiagram';

/** 초안(basis: draft)은 개발 모드에서만 보인다. 운영 빌드에서는 isVisible 이 걸러 낸다. */
const DraftBadge = () => (
	<span className="ml-2 inline-block rounded bg-pf-gray-100 px-1.5 py-0.5 align-middle text-[12px] font-normal text-pf-gray-700">
		초안 · 개발 모드에서만 보임
	</span>
);

const subTitle = 'text-[17px] font-bold text-pf-gray-900';

/** 대안이 실제로 있었던 판단(고른 방법을 크게, 고르지 않은 방법을 회색으로)과 구현 포인트를 단순한 목록으로 보여 준다. 판단이 없으면 그 섹션을 그리지 않는다. */
const CaseStory = ({ story }: { story: CaseStoryData | undefined }) => {
	const { decisions, troubles } = getVisibleStory(story);

	return (
		<>
			{decisions.length > 0 && (
				<section id="decisions" aria-labelledby="decisions-title" className="mt-10">
					<h3 id="decisions-title" className={subTitle}>
						설계 선택
					</h3>
					<ul className="mt-3 grid gap-8">
						{decisions.map(decision => {
							const chosen = decision.options.filter(option => option.verdict === 'chosen');
							const rejected = decision.options.filter(option => option.verdict === 'rejected');

							return (
								<li key={decision.question}>
									<h4 className="break-keep text-[17px] font-bold leading-[1.5] text-pf-gray-900">
										{decision.question}
									</h4>
									<dl className="mt-3 divide-y divide-pf-line border-y border-pf-line">
										{[...chosen, ...rejected].map(option => (
											<div key={option.name} data-testid={`decision-${option.verdict}`} className="py-4">
												<dt className="break-keep text-[16px] font-bold leading-[1.5] text-pf-gray-900">
													<span
														className={cn(
															'mr-3 text-[13px] font-semibold',
															option.verdict === 'chosen' ? 'text-pf-blue-700' : 'text-pf-gray-600',
														)}>
														{option.label}
													</span>
													{option.name}
													{option.basis === 'draft' && <DraftBadge />}
												</dt>
												<dd className="mt-2 break-keep text-[15px] leading-[1.7] text-pf-gray-700">{option.reason}</dd>
											</div>
										))}
									</dl>
								</li>
							);
						})}
					</ul>
				</section>
			)}

			{troubles.length > 0 && (
				<section id="troubles" aria-labelledby="troubles-title" className="mt-10">
					<h3 id="troubles-title" className={subTitle}>
						구현 포인트
					</h3>
					<ol className="mt-3 divide-y divide-pf-line">
						{troubles.map(trouble => (
							<li key={trouble.problem} data-testid="trouble" className="py-8 first:pt-2 last:pb-0">
								<h4 className="break-keep text-[19px] font-bold leading-[1.5] tracking-[-0.01em] text-pf-gray-900">
									{trouble.problem}
									{trouble.basis === 'draft' && <DraftBadge />}
								</h4>
								{trouble.diagram && <SequenceDiagram diagram={trouble.diagram} />}
								<div data-testid="trouble-fix" className="mt-5">
									<Paragraphs text={trouble.fix} className="text-[16px] leading-[1.75] text-pf-gray-800" />
								</div>
							</li>
						))}
					</ol>
				</section>
			)}
		</>
	);
};

export default CaseStory;
