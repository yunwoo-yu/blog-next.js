import { renderRichText } from './highlight';
import ResumeContainer from './ResumeContainer';

/**
 * 자기소개: 기존 자기소개(맡아 온 영역·좋아하는 환경)를 줄인 소개 문단 뒤에 실제로 일하는 방식을 적는다.
 * 방식은 구호가 아니라 행동(무엇을 하고, 무엇으로 확인하는지)으로 쓴다. 근거:
 * - 문제 정의·제안: CS 담당자와의 대화에서 중복 기부 문제를 발견해 원인을 확인하고 개선을 제안한 경험
 * - 목표 문서: 저장소의 AGENTS.md·CLAUDE.md 처럼 사람과 AI 가 함께 보는 작업 지침, 작업마다 쓰는 지시서
 * - 병렬 작업: 작업 지침의 오케스트레이션 설정(워크트리별 구현 워커, 구현 보고를 넘기지 않고 다른 모델로 띄우는 평가 워커), portfolio/method.ts
 * - 데이터: 통합검색 GA4 전후 비교, 아바타 Lighthouse 측정·3D 뷰 lazy 로딩, 200KB대 라이브러리 교체 등 번들 감축(portfolio/career-detail.ts)
 * 근거가 없는 방식은 넣지 않는다.
 */
export const INTRO_PARAGRAPH =
	"B2C 플랫폼부터 B2B SaaS·운영 어드민까지, 새로운 제품과 도메인에 빠르게 적응하며 기능을 구축하고 운영 문제를 해결해 온 프론트엔드 개발자입니다. '내 일'과 '팀의 일' 사이에 선을 긋기보다 함께 고민하는 환경을 좋아하고, 맡은 기능이 실제 서비스에 반영돼 지표로 성과를 확인할 때 가장 큰 성취감을 느낍니다.";

export const WORK_PRINCIPLE_TITLE = '일하는 방식';

export const WORK_PRINCIPLES: { heading: string; text: string }[] = [
	{
		heading: '문제를 정의하고 해결 방향을 제안합니다',
		text: '사용자 경험과 서비스 운영을 함께 살피며 개선할 지점을 찾습니다. 문제가 발생하는 맥락과 원인을 파악하고, 실제 불편을 줄일 수 있는 해결 방향을 제안합니다.',
	},
	{
		heading: '변경의 효과를 측정합니다',
		text: '화면 개편은 사용자 참여 지표로, 성능 개선은 로딩 시간과 번들 크기로 전후를 비교합니다. 측정 결과를 바탕으로 다음 개선의 우선순위를 정합니다.',
	},
	{
		heading: '오케스트레이션으로 병렬 작업합니다',
		text: '작업 목표·범위·완료 조건을 md 문서로 먼저 맞춥니다. 독립된 작업은 git worktree로 나눠 여러 AI 에이전트가 동시에 진행하게 합니다.',
	},
	{
		heading: '검토는 맥락 없이 다른 모델에 맡깁니다',
		text: '구현 맥락이 넘어가지 않게 다른 모델에 diff와 실행 결과만 주고 검토시키며, 머지 전 diff는 직접 읽습니다.',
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
