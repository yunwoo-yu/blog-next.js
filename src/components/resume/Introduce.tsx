import ResumeContainer from './ResumeContainer';

/**
 * 자기소개: 소개 문단(맡아 온 영역과 일하는 환경) 뒤에 실제로 일하는 방식을 적는다.
 * 방식은 구호가 아니라 행동(언제 무엇을 하고, 무엇으로 확인하는지)으로 쓴다. 근거:
 * - 완료 기준·지시서, 구현/평가 분리, diff 확인: portfolio/method.ts, 저장소 작업 지침
 * - 테스트 먼저: AGENTS.md 의 TDD 파이프라인과 push 전 게이트(yarn prepush)
 * - 검증 도구: 웰마켙 개발 환경 전용 주문 상태 어드민(constant/resume.ts)
 * - 수치 출처: 이력서 결과 문장의 (GA4 …)·(Lighthouse 측정)·(CS 담당자 전언)
 * 근거가 없는 방식은 넣지 않는다.
 */
export const INTRO_PARAGRAPH =
	"B2C 플랫폼, B2B SaaS, CMS, 운영 어드민까지 맡아 왔고, '팀의 일'을 함께 풀며 결과를 지표로 확인합니다.";

export const WORK_PRINCIPLE_TITLE = '일하는 방식';

export const WORK_PRINCIPLES: { heading: string; text: string }[] = [
	{
		heading: '시작 전에 완료 기준을 명령으로 적습니다',
		text: '목표·범위·완료 조건을 지시서로 먼저 쓰고, 완료는 테스트·타입 검사 같은 명령으로 정합니다.',
	},
	{
		heading: '재현하기 어려운 상태는 도구부터 만듭니다',
		text: '기다려야 나오는 주문 상태는 백엔드와 개발 환경 전용 어드민을 만들어 반복 검증했습니다.',
	},
	{
		heading: 'AI에는 구현을, 검증은 다른 세션에 맡깁니다',
		text: '구현과 평가 세션을 나눠 평가는 diff와 실행 결과로만 하고, 머지 전 diff는 직접 읽습니다.',
	},
	{
		heading: '수치는 측정 방법과 함께 씁니다',
		text: 'GA4·Lighthouse·CS 전언처럼 근거가 다른 값은 출처를 밝히고, 확인 못 한 효과는 쓰지 않습니다.',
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
									{item.text}
								</p>
							</div>
						</li>
					))}
				</ol>
			</section>
		</ResumeContainer>
	);
}
