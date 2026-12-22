import type { PortfolioCase } from './cases';
import type { ServiceScreen } from './exhibits';
import type { CaseStory, Trouble } from './stories';

/**
 * 개인 프로젝트 SpaceCraft(baronote.net) 사례.
 * 이력서·경력기술서에는 넣지 않고 포트폴리오(/portfolio · /portfolio/print)에만 싣는다.
 * 사실은 저장소(yunwoo-yu/webgl-space-estimator)와 공개 화면(https://baronote.net)에서 확인한 것만 쓴다.
 */
export const SPACECRAFT_URL = 'https://baronote.net/app';
export const SPACECRAFT_TITLE = 'SpaceCraft: 자연어로 설계하는 3D 공간·견적 시뮬레이터';

/** 사례 목록·인쇄 머리에 쓰는 한 줄 요약(인쇄 상한 80자). */
export const SPACECRAFT_ONE_LINE =
	'팝업스토어·사무실을 준비할 때 가구를 배치해 보고, 통로와 예상 비용을 확인하는 3D 웹 서비스입니다.';

/** 공개된 시뮬레이터 화면. 웹 상세는 전체 화면을, 인쇄는 같은 화면을 105mm 칸 비율로 잘라 쓴다. */
export const SPACECRAFT_SCREEN: ServiceScreen = {
	src: '/portfolio/spacecraft-app-20261223.jpg',
	width: 1440,
	height: 900,
	alt: 'SpaceCraft 공개 시뮬레이터 화면. 왼쪽 자연어 스펙과 프리셋, 가운데 3D 공간 배치, 오른쪽 배치 검증과 실시간 견적서가 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: 'baronote.net/app 공개 시뮬레이터',
};

export const SPACECRAFT_PRINT_SCREEN: ServiceScreen = {
	src: '/portfolio/print/spacecraft-app.jpg',
	width: 1440,
	height: 652,
	alt: 'SpaceCraft 공개 시뮬레이터 화면을 인쇄용으로 잘라 낸 크롭. 자연어 스펙 입력, 3D 공간 배치, 배치 검증 통과, 실시간 견적서가 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: 'baronote.net/app 공개 시뮬레이터',
};

/** 인쇄 사례의 결과 아래에 싣는 주요 지표. 공개 뒤 실제로 측정한 값만 둔다. */
export interface SpacecraftMetric {
	label: string;
	value: string;
	note: string;
}

export const SPACECRAFT_METRICS: SpacecraftMetric[] = [
	{ label: '출시 3일 활성', value: '37명', note: '2026.12.20~12.22 · GA4' },
	{ label: '조회 / 이벤트', value: '187 / 474', note: 'GA4 기준' },
	{ label: '웹 성능 (CWV)', value: 'LCP 836ms', note: 'INP 72ms · CLS 0.00 · CF' },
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

/** 자동 배치에서 충돌과 통로 폭을 처리하는 흐름. */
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
];

/** 포트폴리오 상세 페이지가 쓰는 판단·구현 포인트. */
export const SPACECRAFT_STORY: CaseStory = {
	slug: 'spacecraft',
	decisions: [
		{
			question: '3D 가구 모델을 어떻게 준비할까',
			options: [
				{
					label: '이 방법',
					name: '절차적 메시 조합',
					verdict: 'chosen',
					reason: '공통 치수 규칙을 적용해 사용자가 가구 크기를 바꿔도 구성 부품의 크기를 함께 조정할 수 있습니다.',
					basis: 'code',
				},
				{
					label: '다른 방법',
					name: '외부 .glb 모델 파일',
					verdict: 'rejected',
					reason: '품목마다 모델 파일과 치수 정보를 함께 관리해야 합니다.',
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
	organization: '개인 프로젝트',
	position: '개인 프로젝트',
	service: 'SpaceCraft · baronote.net',
	period: '2026.12 ~',
	summary:
		'팝업스토어나 사무실을 준비하는 사람을 위한 3D 배치·가견적 서비스입니다. 공간 치수와 필요한 가구를 문장으로 입력하면 배치와 예상 비용을 한 화면에서 확인할 수 있습니다.',
	keywords: ['SpaceCraft', 'React 19', 'TypeScript', 'Three.js', 'WebGL', 'Cloudflare D1', 'Vite'],
	stages: [
		{
			id: 'problem',
			label: '문제',
			heading: '왜 만들었나',
			text: '팝업스토어를 준비할 때는 가구를 주문하기 전에 진열대가 몇 개나 들어가는지, 손님이 지나다닐 공간이 남는지, 예산에 맞는지부터 판단해야 합니다. 배치안이 바뀔 때마다 도면과 견적을 따로 고치는 수고를 줄이고, 구매나 시공을 결정하기 전에 여러 안을 비교해 볼 수 있게 만들었습니다.',
			highlights: ['구매나 시공을 결정하기 전에 여러 안을 비교'],
			links: [],
		},
		{
			id: 'contribution',
			label: '기여',
			heading: '어떻게 쓰나',
			text: '“8m × 6m 팝업스토어에 쇼케이스 4개와 계산대 1개, 통로 1.2m”라고 입력하면 편집할 수 있는 3D 배치가 나옵니다. 가구를 옮기면 출입문과 통로를 다시 검사하고, 가구 수량이나 공간 면적을 바꾸면 가견적에 반영됩니다.\n\n입력 해석부터 Three.js 편집 화면, 가견적 계산과 공유 링크까지 직접 개발했습니다. 자동 배치에서 통로 폭을 확보하기 어려우면 차선 위치와 경고를 보여 주고, 사용자가 배치안을 이어서 수정할 수 있게 했습니다.',
			highlights: ['편집할 수 있는 3D 배치', '가견적에 반영', '직접 개발'],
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
