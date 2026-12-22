import type { PortfolioCase } from './cases';
import type { ServiceScreen } from './exhibits';
import type { CaseStory, Trouble } from './stories';

/**
 * 개인 프로젝트 SpaceCraft(baronote.net) 사례.
 * 이력서·경력기술서에는 넣지 않고 포트폴리오(/portfolio · /portfolio/print)에만 싣는다.
 * 사실은 저장소(yunwoo-yu/webgl-space-estimator)와 공개 화면(https://baronote.net)에서 확인한 것만 쓴다.
 */
export const SPACECRAFT_URL = 'https://baronote.net';
export const SPACECRAFT_TITLE = 'SpaceCraft: 자연어로 설계하는 3D 공간·견적 시뮬레이터';

/** 사례 목록·인쇄 머리에 쓰는 한 줄 요약(인쇄 상한 80자). */
export const SPACECRAFT_ONE_LINE =
	'자연어 한 줄을 공간·출입문·가구·예산으로 해석해, 충돌과 통로 폭을 검증한 3D 배치와 견적을 만듭니다.';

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

/** 구현 포인트. 앞 항목은 본문 설명, 뒤 항목은 도식으로 보여 준다. */
export const SPACECRAFT_TROUBLES: Trouble[] = [
	{
		problem: '자연어 한 줄에 치수나 예산이 빠졌을 때',
		fix: '응답 스키마로 키를 고정한 Gemini 구조화 출력을 먼저 쓰고, 키가 없거나 실패하면 결정론적 로컬 파서가 같은 형식으로 대신 채웁니다. AI 결과의 치수·수량·문 위치는 범위로 자르고, 카탈로그 밖 품목은 배치에서 뺍니다.',
		basis: 'code',
	},
	{
		problem: '자동 배치가 통로를 막거나 출입문과 겹칠 때',
		fix: '후보 위치마다 경계·OBB 충돌·출입문 스윙 섹터를 먼저 걸러내고, BFS 거리장으로 출입문에서 각 가구까지의 통로 폭을 검사해 통과한 후보만 점수순으로 놓습니다. 자리가 없으면 실패 사유와 함께 다음 품목으로 넘어가고, 화면에는 충돌·경계·스윙·동선 위반을 항목별로 표시합니다.',
		basis: 'code',
		diagram: {
			actors: ['배치 엔진', '검증 엔진', '3D 뷰어'],
			steps: [
				{ from: 0, to: 1, label: '0.25m 후보 위치와 방향 2종' },
				{ from: 1, to: 0, label: '경계·OBB 충돌·스윙 섹터 위반', tone: 'problem' },
				{ from: 1, to: 0, label: 'BFS 통로 폭까지 통과한 후보만 반환', tone: 'fix' },
				{ from: 0, to: 2, label: '같은 입력엔 같은 배치, 위반은 항목별 표시', tone: 'fix' },
			],
		},
	},
];

/** 포트폴리오 상세 페이지가 쓰는 판단·구현 포인트. 인쇄는 구현 포인트만 쓴다. */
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
					reason:
						'외부 파일 없이 23종을 같은 재질과 치수 규칙으로 만들고, 치수를 바꿔도 부품 비율을 코드로 유지합니다.',
					basis: 'code',
				},
				{
					label: '다른 방법',
					name: '외부 .glb 모델 파일',
					verdict: 'rejected',
					reason: '파일과 로더가 따로 필요하고, 파일이 없거나 깨지면 가구를 아예 그릴 수 없습니다.',
					basis: 'code',
				},
			],
		},
		{
			question: '자연어 해석을 AI에만 맡길까',
			options: [
				{
					label: '이 방법',
					name: 'Gemini + 로컬 파서',
					verdict: 'chosen',
					reason: 'AI 응답은 응답 스키마로 키를 고정하고, 키가 없거나 실패하면 같은 형식의 로컬 파서로 대체합니다.',
					basis: 'code',
				},
				{
					label: '다른 방법',
					name: 'Gemini 단독 해석',
					verdict: 'rejected',
					reason: '키가 없거나 호출이 실패하면 스펙을 읽지 못해 입력 자체를 막아야 합니다.',
					basis: 'code',
				},
			],
		},
	],
	troubles: SPACECRAFT_TROUBLES,
	checks: [
		'수치는 2026-12-23 기준 확인값: GA4 출시 3일(2026-12-20~12-22) 누적 활성 37·조회 187·이벤트 474(28일 조회 범위에 실제 데이터가 사흘치뿐), Cloudflare Web Analytics LCP 836ms·INP 72ms·CLS 0.00',
		'다른 도구와의 비교나 우위 주장은 넣지 않았다',
	],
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
		'자연어 한 줄을 공간 치수·출입문·가구·예산으로 해석해 3D 배치와 견적을 만들고, 충돌·출입문 스윙·최소 통로 폭을 검증하는 웹 서비스를 설계·개발해 운영하고 있습니다.',
	keywords: ['SpaceCraft', 'React 19', 'TypeScript', 'Three.js', 'WebGL', 'Cloudflare D1', 'Vite'],
	stages: [
		{
			id: 'problem',
			label: '문제',
			text: '공간을 기획할 때 치수·출입문·가구·예산은 말과 표에 흩어져 있고, 통로를 막거나 출입문 여는 범위와 겹치는 배치는 3D로 보기 전에는 찾기 어렵습니다. 배치를 바꾸면 견적도 함께 갱신되고 쓰던 공간을 링크로 공유할 수 있어야 했습니다.',
			highlights: ['치수·출입문·가구·예산은 말과 표에 흩어져 있고', '3D로 보기 전에는 찾기 어렵습니다'],
			links: [],
		},
		{
			id: 'contribution',
			label: '기여',
			text: '자연어 한 줄은 Gemini 구조화 출력으로 공간 치수·출입문·가구·예산을 읽고, 키가 없거나 호출이 실패하면 결정론적 로컬 파서가 같은 스키마로 대신 채웁니다. 배치 엔진은 OBB SAT 충돌·경계, 출입문 스윙 섹터, BFS 거리장 최소 통로 폭을 검사하고, 난수 없이 같은 입력에 같은 배치를 냅니다.\n\n공간은 0.5m 칸 마스크(cellMask)로 ㄱ자·ㄷ자까지 편집해 실제 면적·평수를 견적에 연동했고, 카탈로그 23종 가구는 외부 .glb 없이 Box·Cylinder·Cone·Sphere를 조합한 절차적 메시로 만들었습니다. 로그인은 Google·카카오 OAuth를 붙였고 Cloudflare D1에 공간 3개를 무료로 저장하며, A4 견적서·3D 스냅샷·공유 링크까지 baronote.net에서 운영 중입니다.',
			highlights: ['Gemini 구조화 출력', 'OBB SAT 충돌·경계', 'BFS 거리장 최소 통로 폭', '절차적 메시'],
			links: [],
		},
		{
			id: 'result',
			label: '결과',
			text: '출시 3일 누적 활성 사용자 37명, 조회 187, 이벤트 474를 기록했습니다. (GA4, 2026.12.20~12.22 기준) Cloudflare 측정 LCP 836ms·INP 72ms·CLS 0.00으로 Core Web Vitals 세 지표 모두 좋음 구간입니다. (Cloudflare Web Analytics, 2026.12.23 기준).',
			highlights: ['활성 사용자 37명, 조회 187, 이벤트 474', 'Core Web Vitals 세 지표 모두 좋음 구간'],
			links: [],
		},
	],
};
