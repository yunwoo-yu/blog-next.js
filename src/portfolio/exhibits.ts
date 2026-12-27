/**
 * 사례별 "전시" 데이터. 공개 화면 이미지와 역할/문제/결정/결과 문구를 담는다.
 * 사실(기간·문제·결과 수치)은 이력서에 있는 것만 옮기고, 이력서에 없는 수치는 만들지 않는다.
 */

import { MORE_EXHIBITS } from './exhibit-data-more';

export type Variant = 'before' | 'after';

export type ScreenKind = 'public-live' | 'test-scenario';

export interface ServiceScreen {
	src: string;
	width: number;
	height: number;
	alt: string;
	device: 'desktop' | 'mobile';
	kind: ScreenKind;
	/** 화면에 붙는 출처·날짜 설명. 내가 만든 당시 화면이라고 주장하지 않는다. */
	caption: string;
}

/** 실제로 공개된 서비스 화면에 붙이는 표기. 가상 화면(ExampleScreen)의 표기와 구분한다. */
export const SERVICE_SCREEN_NOTICE = '현재 공개된 서비스 화면';

export const getServiceScreenNotice = (kind: ScreenKind) =>
	kind === 'test-scenario' ? '테스트 데이터로 재현한 서비스 화면' : SERVICE_SCREEN_NOTICE;

export interface ExhibitCallouts {
	/** 내가 맡은 부분 */
	role: string;
	problem: string;
	decision: string;
	outcome: string;
}

export interface Exhibit {
	slug: string;
	/** 전시 선택 버튼에 쓰는 짧은 이름 */
	shortTitle: string;
	/** 큰 타이포로 보이는 한 줄 */
	headline: string;
	ownedParts: string[];
	callouts: ExhibitCallouts;
	/** 전·후 화면 쌍. 공개된 캡처가 있는 쪽만 채운다. */
	screens: Partial<Record<Variant, ServiceScreen>>;
	/** 해당 서비스의 공개 화면(주문·결제 같은 사례 화면이 아닌 서비스 정체성용). */
	identity?: ServiceScreen;
	/** 모바일 공개 화면 */
	mobile?: ServiceScreen;
	/** 사례 상세에서 더 보여 주는 공개 화면들. 사례 화면이 아니라 서비스 맥락을 보여 준다. */
	gallery?: ServiceScreen[];
	/** 사례 본문에 싣는 실제 서비스 화면. 그 화면이 사례의 작업을 보여 줄 때만 채운다. */
	detailScreen?: ServiceScreen;
	/** 인쇄(PDF) 지면에 맞춰 자른 크롭. 웹 화면을 그대로 줄이면 글자를 읽을 수 없어 따로 둔다. */
	printScreen?: ServiceScreen;
}

const WELLO_MARKET_PC: ServiceScreen = {
	src: '/portfolio/wello-market-pc-20261007.jpg',
	width: 1440,
	height: 900,
	alt: '웰마켙 공개 홈 화면. 상단 내비게이션과 기부 배너, 지역 상품 카드가 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: '웰마켙 공개 홈',
};

const WELLO_SEARCH_PC: ServiceScreen = {
	src: '/portfolio/wello-search-pc-20261007.jpg',
	width: 1440,
	height: 900,
	alt: 'Wello 통합검색 PC 화면. 검색창과 카테고리 선택, 아티클 결과 목록이 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: 'Wello 공개 통합검색',
};

const WELLO_HOME_MOBILE: ServiceScreen = {
	src: '/portfolio/wello-home-mobile-20261007.jpg',
	width: 390,
	height: 844,
	alt: 'Wello 홈 모바일 화면. 상단 검색·알림 아이콘과 서비스 바로가기, 정책 카드가 보입니다.',
	device: 'mobile',
	kind: 'public-live',
	caption: 'Wello 공개 모바일 홈.',
};

const WELLO_HOME_PC: ServiceScreen = {
	src: '/portfolio/wello-home-pc-20261012.jpg',
	width: 1440,
	height: 900,
	alt: 'Wello 홈 PC 화면. 왼쪽 내비게이션 아래 서비스 바로가기 아이콘과 피드, 오른쪽 안내 영역의 3단 레이아웃이 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: 'Wello 공개 홈 PC 화면',
};

const WELLO_SEARCH_MOBILE: ServiceScreen = {
	src: '/portfolio/wello-search-mobile-20261012.jpg',
	width: 390,
	height: 844,
	alt: 'Wello 통합검색 모바일 화면. 검색창 오른쪽에 필터 아이콘이 있고 아래에 아티클 결과 목록이 보입니다.',
	device: 'mobile',
	kind: 'public-live',
	caption: 'Wello 공개 통합검색 모바일 화면. 필터는 PC 사이드바 대신 드로어로 열립니다.',
};

const WELLO_MARKET_LIST_PC: ServiceScreen = {
	src: '/portfolio/wello-market-list-pc-20261012.jpg',
	width: 1440,
	height: 900,
	alt: '웰마켙 PC 상품 목록 화면. 기부 안내 배너와 지역 상품 카드가 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: '웰마켙 공개 상품 목록',
};

const WELLO_MARKET_PRODUCT_PC: ServiceScreen = {
	src: '/portfolio/wello-market-product-pc-20261012.jpg',
	width: 1440,
	height: 900,
	alt: '웰마켙 상품 상세 PC 화면. 상품명, 가격, 웰포인트 적립 혜택, 배송비와 옵션 선택이 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption:
		'웰마켙 공개 상품 상세. 웰포인트 혜택이 결제 금액에 더해지는 지점입니다. 결제 화면은 로그인이 필요해 싣지 않았습니다.',
};

const WELLO_MARKET_BUYBOX_PC: ServiceScreen = {
	src: '/portfolio/wello-market-product-pc-20261208.jpg',
	width: 1440,
	height: 900,
	alt: '현재 공개된 웰마켙 상품 상세 화면. 상품명과 42,900원 가격, 구매 혜택의 웰포인트 최대 500원 적립, 무료배송, 옵션 선택과 구매하기 버튼이 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: '웰마켙 상품 상세. 웰포인트 적립이 결제 금액에 더해지는 지점이고, 결제 화면은 로그인 뒤에 열립니다.',
};

const WELLO_MARKET_BUYBOX_PRINT: ServiceScreen = {
	src: '/portfolio/print/welmarket-benefits.png',
	width: 924,
	height: 442,
	alt: '웰마켙 상품 상세의 가격 42,900원과 구매 혜택 웰포인트 최대 500원 적립, 무료배송 부분.',
	device: 'desktop',
	kind: 'public-live',
	caption: '가격·구매 혜택·배송비. 웰포인트가 결제 금액에 더해집니다.',
};

const WELLO_SEARCH_RESULTS_PC: ServiceScreen = {
	src: '/portfolio/wello-search-results-pc-20261208.jpg',
	width: 835,
	height: 645,
	alt: '현재 공개된 웰로 통합검색 결과 화면. 왼쪽의 카테고리·지자체 필터와 전체 97건, 답례품 카드의 이름과 기부시 증정 가격이 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: '답례품 "한우" 검색 결과. 주소 welfarehello.com/search?category=gifts&q=한우 에서 연 화면입니다.',
};

const WELLO_SEARCH_RESULTS_PRINT: ServiceScreen = {
	src: '/portfolio/print/wello-search-results.jpg',
	width: 1260,
	height: 560,
	alt: '웰로 통합검색의 필터와 결과 목록. 카테고리 필터, 전체 97건, 답례품 사진과 이름.',
	device: 'desktop',
	kind: 'public-live',
	caption: '답례품 "한우" 검색 결과. 검색 조건은 주소에 남습니다.',
};

const WELLOBIZ_HOME_PC_2026: ServiceScreen = {
	src: '/portfolio/wellobiz-home-pc-20261208.jpg',
	width: 1440,
	height: 900,
	alt: '현재 공개된 웰로비즈 소개 페이지. 상단 내비게이션의 서비스·요금안내·케이스저지·인사이트와 사업 지원 소개 문구, 무료로 시작하기 버튼이 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: '웰로비즈 소개 페이지. 로그인 뒤에 열리는 앱 화면은 싣지 않았습니다.',
};

const WELLO_MARKET_MOBILE: ServiceScreen = {
	src: '/portfolio/wello-market-mobile-20261012.jpg',
	width: 390,
	height: 844,
	alt: '웰마켙 모바일 홈 화면. 상단 장바구니 아이콘, 기부 안내 배너와 상품 이미지, 하단 탭 바가 보입니다.',
	device: 'mobile',
	kind: 'public-live',
	caption: '웰마켙 공개 모바일 홈.',
};

const CORE_EXHIBITS: Exhibit[] = [
	{
		slug: 'wellomarket-checkout',
		shortTitle: '결제·배송',
		headline: '결제부터 배송·구매확정까지',
		ownedParts: [
			'장바구니의 선택 상품으로 사전 주문서를 생성해 결제로 연결',
			'상품·배송비 쿠폰과 웰포인트 적용, 결제 연동 및 오류 처리',
			'주문 상태별 취소·배송조회·반품·구매확정 버튼과 리뷰 작성 화면',
			'운영 어드민의 입점업체 관리·반품 화면',
			'백엔드와 협업해 주문 상태를 바꾸는 개발 환경 전용 어드민 화면 구현',
		],
		callouts: {
			role: '장바구니에서 결제로 연결하는 로직과 주문 이후 고객 화면, 운영 어드민의 입점업체 관리·반품 화면을 구현했습니다.',
			problem:
				'상품·업체별 할인 규칙을 결제에 반영해야 했고, 실제 배송을 기다리면 주문 상태별 고객 화면을 반복 확인하기 어려웠습니다.',
			decision:
				'서버 확정 금액으로 결제를 요청하고, 개발 환경 전용 어드민 화면에서 입점업체별 주문 상태를 바꿀 수 있게 했습니다.',
			outcome: '개발 환경에서 주문 상태별로 올바른 버튼이 표시되는지 반복 검증할 수 있게 됐습니다.',
		},
		screens: {},
		identity: WELLO_MARKET_PC,
		gallery: [WELLO_MARKET_LIST_PC, WELLO_MARKET_PRODUCT_PC, WELLO_MARKET_MOBILE],
		detailScreen: WELLO_MARKET_BUYBOX_PC,
		printScreen: WELLO_MARKET_BUYBOX_PRINT,
	},
	{
		slug: 'wello-responsive-search',
		shortTitle: '통합검색',
		headline: '검색 조건이 URL에 남는 6개 분야 통합검색',
		ownedParts: [
			'6개 분야 검색 API 연동, 전체 결과의 분야별 미리보기와 정책·답례품 등의 분야별 필터',
			'PC 검색 화면의 600px 본문 양옆 필터·보조 영역 배치',
			'검색어·카테고리·필터·정렬·페이지와 URL 동기화(검색어 push, 필터·정렬 replace)',
			'PC 체크박스·모바일 칩이 공유하는 필터 상태와 상위 지역 변경 시 하위 지역 초기화',
			'잘못된 페이지·정렬 값의 기본값 복구',
		],
		callouts: {
			role: '6개 분야 통합검색의 화면·상태·URL 동기화를 구축했습니다.',
			problem: 'PC에서도 600px 고정폭 화면이 보였고, 정책·동네소식·답례품 등 콘텐츠가 여러 메뉴에 흩어져 있었습니다.',
			decision:
				'분야별 결과를 한 화면에 모으고 PC에서는 본문 양옆에 필터와 보조 영역을 두었으며, 검색 조건을 URL에 두어 공유·재진입이 되게 했습니다.',
			outcome: '데스크톱 평균 참여 시간이 약 20% 증가했습니다(GA4, 개편 전후 2주 단순 비교).',
		},
		screens: { after: WELLO_SEARCH_PC },
		mobile: WELLO_HOME_MOBILE,
		gallery: [WELLO_HOME_PC, WELLO_SEARCH_MOBILE],
		detailScreen: WELLO_SEARCH_RESULTS_PC,
		printScreen: WELLO_SEARCH_RESULTS_PRINT,
	},
	{
		slug: 'wellobiz-chakra-zod',
		shortTitle: 'UI 스택 정리',
		headline: 'Chakra·yup을 걷어내도 폼 필드는 지워지지 않는다',
		ownedParts: [
			'Chakra 의존 컴포넌트의 공통 디자인 시스템 대체',
			'Swiper를 Embla Carousel로, 스와이프를 Pointer Events 직접 구현으로 교체',
			'yup 스키마의 Zod 전환과 looseObject 스키마로 필드 보존',
			'입력·출력 타입이 다른 스키마를 받고 오류를 중첩 구조로 바꾸는 폼 연결 resolver',
		],
		callouts: {
			role: 'Wello-biz의 Chakra UI·yup과 서드파티 UI 라이브러리를 걷어내고 UI와 검증 기준을 공통 디자인 시스템·Zod로 맞췄습니다.',
			problem:
				'Chakra UI·yup·Swiper 등 별도 라이브러리를 써서, 공통 디자인 시스템과 Zod를 쓰는 모노레포의 다른 앱과 같은 역할의 UI·검증 코드를 두 방식으로 유지했습니다.',
			decision:
				'컴포넌트는 공통 디자인 시스템으로, 캐러셀과 스와이프는 더 단순한 구현으로 바꾸고, 사라지는 필드는 looseObject 스키마로 보존했습니다.',
			outcome:
				'Wello-biz에서 Chakra UI·yup·Swiper·react-swipeable·react-feather 직접 의존성 5개를 제거하고, 공통 UI는 디자인 시스템과 Tailwind로, 폼 검증은 Zod로 통일했습니다.',
		},
		screens: {},
		detailScreen: WELLOBIZ_HOME_PC_2026,
	},
	{
		slug: 'avatar-studio-performance',
		shortTitle: '아바타 스튜디오',
		headline: '3D 뷰 lazy 로딩과 CDN 이전으로 첫 화면 단축',
		ownedParts: [
			'3D 뷰를 lazy 로딩과 Suspense 경계로 분리',
			'아바타 파츠·JSON 에셋을 S3·CDN 경로로 이전하고 경로를 환경 변수 상수화',
			'3D 뷰와 편집 상태를 역할별 컴포넌트·훅으로 분리(편집 화면이 데이터를 계산, 3D 뷰는 표시)',
			'업로드 이미지의 텍스처 반영, 16MB·정사각형 검사',
		],
		callouts: {
			role: '외주 업체에서 인수한 WebGL 아바타 서비스의 초기 진입과 구조를 개선했습니다.',
			problem:
				'3D 렌더링과 대용량 정적 자산이 진입을 막아 3초 이상 빈 화면이 보였고, 3D·편집 로직이 섞여 작은 변경도 위험했습니다.',
			decision:
				'무거운 3D 뷰를 lazy 로딩과 Suspense 경계로 분리하고, 아바타 파츠·JSON 에셋은 S3·CDN 경로에서 불러오도록 옮겼습니다. 편집 기능과 3D 표시도 역할별로 나눴습니다.',
			outcome: 'FCP가 3초 이상에서 400~600ms로 줄었습니다(Lighthouse 측정).',
		},
		screens: {},
	},
];

/** 전시 순서. 사례 카드·월드 장의 순서와 같다(테스트가 cases.ts 와 맞는지 확인한다). */
export const EXHIBIT_ORDER = [
	'admin-session-refresh',
	'donation-duplicate-guard',
	'wellomarket-checkout',
	'wello-responsive-search',
	'wellobiz-chakra-zod',
	'mydata-integration',
	'ai-chatbot-cms',
	'swing-frontend',
	'avatar-studio-performance',
] as const;

const ALL_EXHIBITS = [...CORE_EXHIBITS, ...MORE_EXHIBITS];

export const EXHIBITS: Exhibit[] = EXHIBIT_ORDER.map(slug => {
	const found = ALL_EXHIBITS.find(item => item.slug === slug);

	if (!found) throw new Error(`전시 데이터가 없습니다: ${slug}`);

	return found;
});

export const getExhibit = (slug: string) => EXHIBITS.find(item => item.slug === slug);

/**
 * 무대에 올릴 공개 화면. 사례 전용 캡처(screens)가 있으면 그 전·후 쌍만 쓰고, 없는 쪽을 다른 화면으로 채우지 않는다
 * (개선 전 자리에 개선 후 화면이 나오면 거짓이 된다). 사례 전용 캡처가 아예 없으면 서비스 공개 화면을 맥락용으로 쓴다.
 */
export const getStageScreen = (exhibit: Exhibit, variant: Variant): ServiceScreen | undefined => {
	if (Object.keys(exhibit.screens).length > 0) return exhibit.screens[variant];

	return exhibit.identity ?? exhibit.gallery?.[0] ?? exhibit.mobile;
};

/** 전시가 쓰는 모든 공개 화면. */
export const getAllScreens = (exhibit: Exhibit): ServiceScreen[] =>
	[
		...Object.values(exhibit.screens),
		exhibit.identity,
		exhibit.mobile,
		exhibit.detailScreen,
		exhibit.printScreen,
		...(exhibit.gallery ?? []),
	].flatMap(screen => (screen ? [screen] : []));

/** 도식이 쓰는 모든 이미지 경로. 테스트에서 파일 존재를 확인한다. */
export const getExhibitImagePaths = () => EXHIBITS.flatMap(item => getAllScreens(item).map(screen => screen.src));
