import type { PortfolioCase } from './cases';
import type { ServiceScreen } from './exhibits';
import type { CaseStory, Trouble } from './stories';

/**
 * 개인 프로젝트 SpaceCraft(baronote.net) 사례.
 * 이력서·경력기술서에는 넣지 않고 포트폴리오(/portfolio · /portfolio/print)에만 싣는다.
 * 구현과 예시 화면은 yunwoo-yu/SpaceCraft 저장소에서 확인한다.
 */
export const SPACECRAFT_URL = 'https://baronote.net/spaces/new';
export const SPACECRAFT_TITLE = 'SpaceCraft: 3D 공간 배치부터 시공 견적 요청까지';

/** 사례 목록·인쇄 머리에 쓰는 한 줄 요약(인쇄 상한 80자). */
export const SPACECRAFT_ONE_LINE =
	'팝업스토어나 사무실을 3D로 배치하고, 가견적을 확인한 배치안으로 시공 견적을 요청하는 서비스입니다.';

/** SpaceCraft E2E 시나리오에서 예시 공간과 테스트 계정으로 검증한 화면. */
export const SPACECRAFT_SCREEN: ServiceScreen = {
	src: '/portfolio/spacecraft-render-mode.png',
	width: 1440,
	height: 900,
	alt: '팝업스토어 예시의 렌더 보기. 가운데에 3D 공간 배치, 오른쪽에 가견적과 시공 견적 요청 버튼이 있습니다.',
	device: 'desktop',
	kind: 'test-scenario',
	caption: '팝업스토어 렌더 보기와 시공 견적 요청',
};

export const SPACECRAFT_PROPOSALS_SCREEN: ServiceScreen = {
	src: '/portfolio/spacecraft-request-proposals.png',
	width: 1440,
	height: 900,
	alt: '예시 견적 요청의 가견적과 업체 제안 금액을 비교하고 업체를 선정하는 화면.',
	device: 'desktop',
	kind: 'test-scenario',
	caption: '예시 견적 요청에서 가견적과 업체 제안 금액 비교',
};

/** 인쇄 사례의 결과 아래에 싣는 주요 지표. 공개 뒤 실제로 측정한 값만 둔다. */
export interface SpacecraftMetric {
	label: string;
	value: string;
	note: string;
}

export const SPACECRAFT_METRICS: SpacecraftMetric[] = [
	{ label: '출시 3일 활성', value: '37명', note: '2026.12.20~12.22 · GA4' },
	{ label: '출시 3일 조회 / 이벤트', value: '187 / 474', note: '2026.12.20~12.22 · GA4' },
	{ label: '웹 성능 (2026.12.23 확인)', value: 'LCP 836ms', note: 'INP 72ms · CLS 0.00 · Cloudflare' },
];

/** 인쇄 사례의 기술 스택 한 줄. */
export const SPACECRAFT_STACK = [
	'React 19',
	'TypeScript',
	'Three.js',
	'Vite',
	'Zustand',
	'Tailwind',
	'Cloudflare Pages / Functions / D1',
	'Gemini API',
] as const;

/** 브라우저 자동 배치와 서버의 업체 선정에서 처리한 예외 상황. */
export const SPACECRAFT_TROUBLES: Trouble[] = [
	{
		problem: '통로 폭을 확보하기 어려울 때의 배치 기준',
		fix: '회전된 가구끼리의 충돌은 OBB SAT로 판정했습니다. 경계·충돌·출입문 검사를 통과한 후보를 점수순으로 정렬하고, 상위 6개 후보에서 BFS로 출입문과 가구 사이에 필요한 폭의 통로가 이어지는지 확인했습니다.',
		basis: 'code',
		diagram: {
			actors: ['배치 엔진', '검증 엔진', '3D 뷰어'],
			steps: [
				{ from: 0, to: 1, label: '공간 경계·가구 충돌·출입문 여유 검사' },
				{ from: 1, to: 0, label: '위반한 후보 제외', tone: 'problem' },
				{ from: 0, to: 1, label: '상위 6개 후보의 통로 폭 확인' },
				{ from: 1, to: 0, label: '통과 후보 우선, 없으면 점수 1위 선택', tone: 'fix' },
				{ from: 0, to: 2, label: '배치 결과와 통로 부족 경고 표시', tone: 'fix' },
			],
		},
	},
	{
		problem: '두 탭에서 같은 요청의 업체를 동시에 선정할 때',
		fix: '요청이 열려 있고 업체와 제안이 유효한지를 D1 갱신 조건에 포함해 한 업체만 선정되도록 했습니다. 같은 업체의 선정 요청이 다시 오면 기존 결과를 돌려줍니다.',
		basis: 'code',
	},
];

/** 포트폴리오 상세 페이지가 쓰는 판단·구현 포인트. */
export const SPACECRAFT_STORY: CaseStory = {
	slug: 'spacecraft',
	decisions: [
		{
			question: '공유 링크를 받은 사람이 배치안을 어떻게 검토할까',
			options: [
				{
					label: '이 방법',
					name: '읽기 전용 공유 화면',
					verdict: 'chosen',
					reason:
						'로그인 없이 배치·검증·가견적을 확인하고, 수정이 필요하면 같은 배치를 새 초안으로 가져올 수 있습니다.',
					basis: 'code',
				},
				{
					label: '다른 방법',
					name: '편집기로 바로 이동',
					verdict: 'rejected',
					reason: '배치안을 확인하려는 사람에게도 편집 도구와 로그인 안내가 함께 보입니다.',
					basis: 'code',
				},
			],
		},
	],
	troubles: SPACECRAFT_TROUBLES,
	checks: ['GA4 출시 첫 3일(2026.12.20~12.22) 누적 활성 사용자 37명'],
};

/** 포트폴리오 개요 목록·상세·인쇄가 함께 쓰는 개인 프로젝트 사례. */
export const SPACECRAFT_CASE: PortfolioCase = {
	slug: 'spacecraft',
	title: SPACECRAFT_TITLE,
	serviceUrl: SPACECRAFT_URL,
	organization: '개인 프로젝트',
	position: '개인 프로젝트',
	service: 'SpaceCraft · baronote.net',
	period: '2026.12 ~',
	summary:
		'팝업스토어나 사무실을 준비하는 사람이 3D 배치와 가견적을 확인하는 서비스입니다. 완성한 배치안으로 시공 견적을 요청하고 업체 제안을 비교할 수 있습니다.',
	keywords: ['SpaceCraft', 'React 19', 'TypeScript', 'Three.js', 'WebGL', 'Cloudflare D1', 'Vite'],
	stages: [
		{
			id: 'problem',
			label: '문제',
			heading: '왜 만들었나',
			text: '팝업스토어를 준비하려면 가구가 몇 개 들어가는지, 손님이 지나다닐 통로가 남는지, 예산에 맞는지부터 판단해야 합니다. 배치안을 검토한 다음 시공업체에 공간과 예산을 다시 설명하는 수고를 줄이려고, 같은 배치안으로 견적을 요청할 수 있게 만들었습니다.',
			highlights: ['같은 배치안으로 견적을 요청'],
			links: [],
		},
		{
			id: 'contribution',
			label: '기여',
			heading: '어떻게 쓰나',
			text: 'Three.js로 배치 편집기를 만들어 가구를 옮길 때 출입문과 통로를 다시 검사하도록 했습니다. 공유받은 사람은 로그인 없이 배치와 가견적을 확인하고, 수정하려면 같은 배치를 새 초안으로 가져올 수 있습니다.\n\n팝업스토어 배치안을 그대로 시공 견적 요청에 붙여 업체 제안을 비교할 수 있게 했습니다. 요청을 접수할 때 서버에서 가견적을 다시 계산하고 단가표 기준일과 금액 내역을 D1에 저장해 제안 비교의 기준을 남겼습니다.',
			highlights: ['로그인 없이 배치와 가견적을 확인', '업체 제안을 비교', '단가표 기준일과 금액 내역을 D1에 저장'],
			links: [],
		},
		{
			id: 'result',
			label: '결과',
			text: '출시 첫 3일간 누적 활성 사용자 37명을 기록했습니다(GA4, 2026.12.20~12.22). 공개 데모에서 배치와 가견적을 바로 확인할 수 있습니다.',
			highlights: ['활성 사용자 37명'],
			links: [{ title: '공개 데모', url: SPACECRAFT_URL }],
		},
	],
};
