import { renderRichText } from './highlight';
import ResumeContainer from './ResumeContainer';

/**
 * 자기소개: 기존 자기소개(맡아 온 영역·좋아하는 환경)를 줄인 소개 문단 뒤에 실제로 일하는 방식을 적는다.
 * 방식은 구호가 아니라 행동(무엇을 하고, 무엇으로 확인하는지)으로 쓴다. 근거:
 * - 목표 문서: 저장소의 AGENTS.md·CLAUDE.md 처럼 사람과 AI 가 함께 보는 작업 지침, 작업마다 쓰는 지시서
 * - 병렬 작업: 작업 지침의 오케스트레이션 설정(워크트리별 구현 워커, 구현 보고를 넘기지 않고 다른 모델로 띄우는 평가 워커), portfolio/method.ts
 * - 데이터: 통합검색 GA4 전후 비교, 아바타 Lighthouse 측정·3D 뷰 lazy 로딩, 200KB대 라이브러리 교체 등 번들 감축(portfolio/career-detail.ts)
 * 근거가 없는 방식은 넣지 않는다.
 */
export const INTRO_PARAGRAPH =
	"스타트업 환경에서 B2C 플랫폼, B2B SaaS, CMS, 운영 어드민까지 프론트엔드를 넓게 맡으며 빠르게 변하는 상황에 주도적으로 대응해 왔습니다. '내 일'과 '팀의 일' 사이에 선을 긋기보다 함께 고민하는 환경을 좋아하고, 맡은 기능이 실제 서비스에 반영돼 지표로 성과를 확인할 때 가장 큰 성취감을 느낍니다.";

export const WORK_PRINCIPLE_TITLE = '일하는 방식';

export const WORK_PRINCIPLES: { heading: string; text: string }[] = [
	{
		heading: '목표를 문서로 먼저 맞춥니다',
		text: '작업 목표·범위·완료 조건을 md 문서로 먼저 쓰고, AI 에이전트도 같은 문서를 보고 작업하게 합니다. 완료는 테스트·타입 검사 통과로 판단합니다.',
	},
	{
		heading: '오케스트레이션으로 병렬 작업합니다',
		text: '독립된 작업은 git worktree로 나눠 여러 AI 에이전트가 동시에 진행하게 합니다.',
	},
	{
		heading: '검토는 맥락 없이 다른 모델에 맡깁니다',
		text: '구현 맥락이 넘어가지 않게 다른 모델에 diff와 실행 결과만 주고 검토시키며, 머지 전 diff는 직접 읽습니다.',
	},
	{
		heading: '데이터로 확인하며 일합니다',
		text: '화면 개편은 GA4로 전후를 비교하고, 성능은 Lighthouse와 번들 크기로 측정해 무거운 부분부터 줄입니다.',
	},
];

const body = 'break-keep text-pretty text-sm leading-7 print:leading-6';

export default function Introduce() {
	return (
		<ResumeContainer className="mt-6 print:mt-4">
			<p data-testid="intro-paragraph" className={`${body} text-gray-800 dark:text-gray-100 print:!text-gray-900`}>
				{INTRO_PARAGRAPH.split(/('[^']+')/).map((part, index) =>
					// '내 일'·'팀의 일' 같은 따옴표 구절은 가운데서 줄이 바뀌지 않게 묶는다.
					index % 2 === 1 ? (
						<span key={part} className="whitespace-nowrap">
							{part}
						</span>
					) : (
						part
					),
				)}
			</p>

			<section aria-labelledby="work-principle" className="mt-8 print:mt-6">
				<h3
					id="work-principle"
					className="text-sm font-bold text-violet-700 dark:text-violet-300 print:!text-violet-700">
					{WORK_PRINCIPLE_TITLE}
				</h3>
				{/* 넓은 화면과 인쇄에서는 2열로 두어 세로 길이를 아끼고, 각 방식은 행동(제목) → 구체적인 방법(설명) 순서로 읽힌다. */}
				<ol className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2 print:mt-2 print:grid-cols-2 print:gap-x-8 print:gap-y-3">
					{WORK_PRINCIPLES.map((item, index) => (
						<li key={item.heading} data-testid="work-principle" className="flex gap-3 print:gap-2">
							<span
								aria-hidden="true"
								className="pt-px text-sm font-bold tabular-nums leading-6 text-violet-700 dark:text-violet-300 print:!text-violet-700">
								{String(index + 1).padStart(2, '0')}
							</span>
							<div>
								<p className="break-keep text-pretty text-sm font-bold leading-6 text-gray-950 dark:text-gray-50 print:!text-gray-950">
									{item.heading}
								</p>
								<p className="mt-1 break-keep text-pretty text-sm leading-6 text-gray-600 dark:text-gray-300 print:!text-gray-700">
									{renderRichText(item.text)}
								</p>
							</div>
						</li>
					))}
				</ol>
			</section>
		</ResumeContainer>
	);
}
