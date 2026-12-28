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

/** 작성자가 GA4·Cloudflare·D1에서 확인해 제공한 최신 집계. 출처별 수치를 섞지 않는다. */
export const SPACECRAFT_USAGE = {
	period: '2026.12.20~12.28',
	asOf: '2026.12.28 08:25 KST',
	ga4: { activeUsers: 83, views: 441, events: 1112 },
	cloudflare: { visits: 152, pageViews: 582, excludesBots: true },
	d1: { members: 7, includesTestAccounts: true, savedSpaces: 2 },
	webVitals: { lcpMs: 1032, inpMs: 80, cls: 0, percentile: 75 },
	actions: [
		{ label: '공간 편집', value: 94, period: '2026.12.20~12.28' },
		{ label: '프리셋 선택', value: 22, period: '2026.12.20~12.28' },
		{ label: '배치 툴 진입', value: 12, period: '2026.12.20~12.28' },
		{ label: '자연어 파싱', value: 6, period: '2026.12.20~12.28' },
		{ label: 'AI 스펙 파싱', value: 27, period: '2026.12.27 하루' },
	],
} as const;

/** 인쇄 사례의 결과 아래에 싣는 주요 지표. */
export interface SpacecraftMetric {
	label: string;
	value: string;
	note: string;
}

export const SPACECRAFT_METRICS: SpacecraftMetric[] = [
	{ label: '활성 사용자', value: `${SPACECRAFT_USAGE.ga4.activeUsers}명`, note: `${SPACECRAFT_USAGE.period} GA4 집계` },
	{ label: '가입 회원', value: `${SPACECRAFT_USAGE.d1.members}명`, note: 'D1 집계, 테스트 계정 포함' },
	{
		label: '웹 성능 P75',
		value: `LCP ${(SPACECRAFT_USAGE.webVitals.lcpMs / 1000).toFixed(2)}초`,
		note: 'Cloudflare 실측',
	},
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
		fix: '회전된 가구끼리 겹치는지는 OBB SAT로 검사했습니다. 공간 안에 들어가고 출입문을 막지 않는 후보 중 점수가 높은 6개를 골라, BFS로 필요한 폭의 통로가 이어지는지 확인했습니다.',
		basis: 'code',
		diagram: {
			actors: ['배치 엔진', '검증 엔진', '3D 뷰어'],
			steps: [
				{ from: 0, to: 1, label: '경계와 충돌 검사, 출입문 여유 확인' },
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
	decisions: [],
	troubles: SPACECRAFT_TROUBLES,
	checks: [
		'공유 화면의 동작은 본문에 남기고 실제로 비교했는지 확인되지 않은 편집기 대안은 설계 선택에서 제외했습니다.',
		'작성자가 2026.12.28 08:25 KST 기준 GA4·Cloudflare·D1 실측 집계를 제공했습니다. GA4 조회 441회와 Cloudflare 페이지뷰 582회를 구분하고 회원 7명은 테스트 계정을 포함합니다.',
		'AI 스펙 파싱 27회는 2026.12.27 하루 집계입니다. 기능별 횟수는 순차 전환율이 아니며, 활성 사용자 전일 증가율은 비교 기준 확인 전까지 싣지 않습니다.',
		'사용자가 건축 전공과 주변 건축 실무의 아날로그 업무를 배경으로, 프로덕트 엔지니어로서 기획·개발·운영 전 과정을 경험하려 시작했다고 확인했습니다.',
		'사용자가 DWG 가져오기·내보내기 호환성을 해결하지 못했고 이후 도입할 계획이라고 확인했습니다. 과거 시도의 세부 실패 원인은 코드에서 확인한 현재 제약과 구분합니다.',
	],
};

/** 포트폴리오 개요 목록·상세·인쇄가 함께 쓰는 개인 프로젝트 사례. */
export const SPACECRAFT_CASE: PortfolioCase = {
	slug: 'spacecraft',
	title: SPACECRAFT_TITLE,
	serviceUrl: SPACECRAFT_URL,
	organization: '개인 프로젝트',
	position: '개인 프로젝트',
	service: 'SpaceCraft',
	period: '2026.12 ~',
	summary:
		'팝업스토어나 사무실을 준비하는 사람이 3D 배치와 가견적을 확인하는 서비스입니다. 완성한 배치안으로 시공 견적을 요청하고 업체 제안을 비교할 수 있습니다.',
	keywords: ['SpaceCraft', 'React 19', 'TypeScript', 'Three.js', 'WebGL', 'Cloudflare D1', 'Vite'],
	stages: [
		{
			id: 'problem',
			label: '문제',
			heading: '개발 배경',
			text: '건축을 전공했고 주변에도 건축 일을 하는 사람이 많습니다. 아직 수작업으로 처리되는 업무를 웹 서비스로 풀어보려고 공간 배치와 견적 요청을 연결했습니다. 프로덕트 엔지니어로서 기획에서 배포 후 운영까지 직접 맡아보는 것이 목표였습니다.',
			highlights: ['수작업으로 처리되는 업무', '기획에서 배포 후 운영까지 직접 맡아보는 것'],
			links: [],
		},
		{
			id: 'contribution',
			label: '기여',
			heading: '구현 내용',
			text: 'Three.js 편집기에서 가구를 움직이면 출입문 앞 여유와 통로 폭을 다시 확인하도록 만들었습니다. 배치안은 로그인하지 않고도 볼 수 있게 공유하고, 같은 배치를 복사해 수정할 수 있도록 했습니다.\n\n완성한 배치안으로 시공 견적을 요청하고 업체의 제안을 비교할 수 있게 했습니다. 요청을 받을 때 서버에서 금액을 다시 계산하고 단가표 기준일과 계산 내역을 D1에 저장해, 이후 단가가 바뀌어도 요청 당시의 금액을 확인할 수 있게 했습니다.',
			highlights: ['가구를 움직이면 출입문 앞 여유와 통로 폭을 다시 확인', '요청 당시의 금액을 확인'],
			links: [],
		},
		{
			id: 'result',
			label: '결과',
			heading: '운영 현황과 남은 과제',
			text: `공개 후 12월 28일까지 활성 사용자 ${SPACECRAFT_USAGE.ga4.activeUsers}명을 확인했고, 가입 회원은 테스트 계정을 포함해 ${SPACECRAFT_USAGE.d1.members}명입니다. DWG 도면을 불러와 작업하고 다시 내보내는 기능은 아직 해결하지 못했으며, 기존 도면을 참고해 배치를 시작하는 기능부터 추가할 계획입니다.`,
			highlights: [
				`활성 사용자 ${SPACECRAFT_USAGE.ga4.activeUsers}명`,
				`테스트 계정을 포함해 ${SPACECRAFT_USAGE.d1.members}명`,
				'DWG 도면을 불러와 작업하고 다시 내보내는 기능은 아직 해결하지 못했으며',
			],
			links: [],
		},
	],
};
