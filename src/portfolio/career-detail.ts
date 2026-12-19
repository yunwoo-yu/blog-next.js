import { REVERSE_INFINITE_SCROLL_POST_URL } from '@/constant';
import { ORGANIZATIONS } from '@/constant/organizations';
import {
	type Careers,
	compareRecent,
	getProjectRange,
	type ProjectItem,
	SWING_PROJECT_TITLE,
	WELLO_MARKET_PROJECT_TITLE,
} from '@/constant/resume';

export type Project = {
	title: string;
	date?: string;
	details: (Pick<ProjectItem, 'links'> & { title: string; highlights: string[] })[];
};

export type ServiceGroup = {
	service: string;
	serviceUrl?: string;
	serviceDescription?: string;
	projects: Project[];
};

export type DetailCareer = Careers & { serviceGroups: ServiceGroup[] };

export type CareerProject = Pick<ServiceGroup, 'service' | 'serviceUrl' | 'serviceDescription'> & {
	project: Project;
};

/** 서비스 구분 없이 프로젝트를 종료일 → 시작일 순으로 최신부터 펼친다. 날짜가 없으면 맨 뒤, 같으면 작성 순서. */
export function getCareerProjects(career: Pick<DetailCareer, 'serviceGroups'>): CareerProject[] {
	return career.serviceGroups
		.flatMap(({ projects, ...service }) => projects.map(project => ({ ...service, project })))
		.map((item, index) => ({ item, index, range: getProjectRange(item.project.date) }))
		.sort((a, b) => compareRecent(a.range, b.range) || a.index - b.index)
		.map(({ item }) => item);
}

/**
 * 포트폴리오용 상세 경력 원문. 이력서(@/constant/resume)는 같은 프로젝트를 1~2줄 요약으로 싣는다.
 * 조직·서비스·프로젝트 제목과 기간은 이력서 항목과 같아야 한다(career-detail.test.ts 가 검사).
 * 사실을 바꾸면 두 파일을 함께 고친다.
 */
export const CAREER_DETAIL: DetailCareer[] = [
	{
		organization: ORGANIZATIONS.WELLO,
		position: '프론트엔드 개발자 | 제품실 개발팀',
		startDate: '2025.11',
		endDate: '2026.06',
		description:
			'누적 이용자 500만 규모의 Wello와 B2B SaaS Wello-biz의 사용자 서비스, 커머스, 마이데이터, 통합 어드민 프론트엔드 개발을 pnpm·Turborepo 기반 모노레포 환경에서 담당했습니다.',
		techStack: [
			'React 19',
			'Next.js 16',
			'TypeScript',
			'TanStack Query v5',
			'Zustand',
			'Tailwind CSS',
			'Zod',
			'OpenAPI',
			'Storybook',
		],
		serviceGroups: [
			{
				service: 'Wello',
				serviceUrl: 'https://www.welfarehello.com/',
				serviceDescription: 'AI 기반 개인 맞춤형 정책 추천 플랫폼',
				projects: [
					{
						title: WELLO_MARKET_PROJECT_TITLE,
						date: '2026.02 ~ 2026.05',
						details: [
							{
								title:
									'입점업체가 10곳 이상인 웰마켙에서 상품별 쿠폰, 업체별 배송비·배송비 쿠폰, 웰포인트(서비스 포인트)를 한 결제 흐름에 반영해야 했습니다. 실제 배송을 기다리면 주문 상태별 고객 화면을 반복 검증하기 어려웠습니다.',
								highlights: ['상품별 쿠폰, 업체별 배송비·배송비 쿠폰', '주문 상태별 고객 화면을 반복 검증'],
							},
							{
								title:
									'장바구니에서 선택한 상품으로 사전 주문서를 생성해 결제로 연결했습니다. 서버 확정 금액으로 결제를 요청하고, 주문 만료·재고 부족·결제 인증 실패를 처리했습니다.\n\n주문 상태별 고객 화면과 운영 어드민의 입점업체 관리·반품 화면을 구현했습니다. 백엔드와 협업해 입점업체별 주문 상태를 바꾸는 개발 환경 전용 어드민 화면을 만들었습니다.',
								highlights: ['사전 주문서를 생성해 결제로 연결', '개발 환경 전용 어드민 화면'],
							},
							{
								title:
									'결제부터 배송조회·취소·반품·구매확정까지 고객 화면을 출시했습니다. 개발 환경에서 주문 상태별로 올바른 버튼이 표시되는지 반복 검증할 수 있게 됐습니다.',
								highlights: ['배송조회·취소·반품·구매확정', '반복 검증할 수 있게 됐습니다'],
							},
						],
					},
					{
						title: 'Wello PC 웹 개편: 6개 분야 통합검색 구축',
						date: '2026.04',
						details: [
							{
								title:
									'PC에서도 600px 고정폭 화면이 표시됐고, 정책·정책정보·동네소식·답례품·기부사업·웰마켙 콘텐츠가 여러 메뉴에 흩어져 원하는 정보를 찾기 어려웠습니다. 검색 조건을 정한 뒤 상세 화면에 다녀오거나 링크를 공유해도 같은 조건이 유지돼야 했습니다.',
								highlights: ['600px 고정폭 화면', '여러 메뉴에 흩어져'],
							},
							{
								title:
									'6개 분야 검색 API를 연동해 통합검색을 구축하고, 전체 결과에는 분야별 미리보기를, 정책·답례품 등에는 분야별 필터를 두었습니다. PC 검색 화면은 600px 본문 양옆에 필터와 보조 영역을 배치해 넓은 화면을 활용했습니다.\n\n진입하거나 뒤로가기로 오면 URL에서 카테고리·검색어·필터·정렬·페이지를 복원하고, 검색어는 push, 필터와 정렬은 replace로 나눠 체크박스를 누를 때마다 히스토리가 쌓이지 않게 했습니다. 필터 상태는 PC 체크박스와 모바일 선택 버튼이 함께 썼고, 잘못된 주소 값은 기본값으로 되돌렸습니다.',
								highlights: [
									'6개 분야 검색 API를 연동해 통합검색을 구축',
									'600px 본문 양옆에 필터와 보조 영역을 배치',
									'카테고리·검색어·필터·정렬·페이지를 복원',
								],
							},
							{
								title:
									'데스크톱 평균 참여 시간이 약 20% 증가했습니다(GA4, 개편 전후 2주 단순 비교). 메뉴마다 따로 찾던 6개 분야 콘텐츠도 통합검색 한 화면으로 모였습니다.',
								highlights: ['데스크톱 평균 참여 시간이 약 20% 증가', '통합검색 한 화면으로 모였습니다'],
							},
						],
					},
					{
						title: '고향사랑기부 외부 납부 확인 및 중복 기부 재확인',
						date: '2025.12 ~ 2026.01',
						details: [
							{
								title:
									'고향사랑기부는 신청 후 외부 지로 화면에서 납부를 마치는 구조였습니다. 결제한 뒤 확인 버튼을 누르지 않고 나가면 완료가 바로 반영되지 않았고, 기부됐는지 모른 채 다시 기부하는 일이 생겨 중복 기부 관련 CS가 반복됐습니다. 외부로 나가는 방식도 Wello 앱, KB 웹뷰, 토스, 일반 웹마다 달랐습니다.',
								highlights: ['완료가 바로 반영되지 않았고', '중복 기부 관련 CS가 반복'],
							},
							{
								title:
									'외부 납부로 나가기 직전에 납부 번호를 저장해 두고, 확인 버튼 없이 돌아와도 화면 복귀 시점에 그 값으로 서버에 조회해 실제 완료 여부를 판별했습니다. 환경마다 이동 방식은 나눴지만 복귀 뒤에는 모두 같은 서버 조회를 거쳤습니다.\n\n기부 페이지 진입 시 미완료 기부의 완료 처리를 요청하고, 결제 버튼에서는 직전 납부가 반영되도록 그 결과를 기다린 뒤 최신 완료 이력을 조회해, 지자체·금액·기부일시를 보여 주고 계속할지 고르게 했습니다. 서버는 별도 배치로 미완료 기부 상태를 맞췄고, 프론트는 화면 복귀와 재기부 시점의 확인을 맡았습니다.',
								highlights: ['확인 버튼 없이 돌아와도', '그 결과를 기다린 뒤 최신 완료 이력을 조회'],
							},
							{
								title: '중복 기부 관련 CS 재문의가 약 70% 줄었습니다(CS 담당자 전언).',
								highlights: ['CS 재문의가 약 70% 줄었습니다'],
							},
						],
					},
					{
						title: '의료·통신 마이데이터 연동 및 연결 관리 구축',
						date: '2025.12 ~ 2026.01',
						details: [
							{
								title:
									'마이데이터를 정책 추천에 활용하려면 의료 KHIS와 통신 KOSCOM의 서로 다른 인증·동의·전송요구·전자서명 절차를 하나의 흐름으로 연결해야 했습니다. 이 긴 절차는 외부 인증을 다녀오거나 새로고침한 뒤에도 진행 중이던 단계에서 이어져야 했습니다.',
								highlights: ['서로 다른 인증·동의·전송요구·전자서명 절차', '진행 중이던 단계에서 이어져야'],
							},
							{
								title:
									'외부 본인인증 SDK의 스크립트 로딩과 콜백 실행 순서는 커스텀 훅으로 관리하고, 화면을 닫을 때 이 인증 연결을 정리했습니다. 현재 단계는 주소에, 단계별 입력값은 세션 스토리지에 나눠 저장해 새로고침하거나 외부 인증을 다녀와도 같은 단계로 돌아오게 했습니다.\n\n기관별 인증·동의·전송요구·전자서명 화면은 단계 목록만 달리해 같은 방식으로 다뤘고, 연결 관리에서는 분야별 상세, 재동의, 개별·일괄 철회, 전송 이력을 구현했습니다.',
								highlights: ['콜백 실행 순서는 커스텀 훅으로 관리', '단계별 입력값은 세션 스토리지'],
							},
							{
								title:
									'외부 인증이나 새로고침 뒤에도 이전 단계와 입력값을 복원해 연동을 이어갈 수 있게 했고, 일괄 철회 중 일부가 실패해도 성공한 철회는 유지하고 실패한 항목만 안내하도록 QA까지 마쳤습니다.',
								highlights: ['이전 단계와 입력값을 복원', '성공한 철회는 유지'],
							},
						],
					},
					{
						title: 'React 19·Next.js 16 메이저 업그레이드',
						date: '2025.12 ~ 2026.01',
						details: [
							{
								title:
									'멀티앱 모노레포에서 React 19·Next.js 16 메이저 업그레이드를 진행해야 했습니다. 비동기 params 등 메이저 버전의 변경 사항을 함께 전환해야 했습니다.',
								highlights: ['React 19·Next.js 16 메이저 업그레이드', '비동기 params'],
							},
							{
								title:
									'멀티앱 모노레포의 React 19·Next.js 16 메이저 업그레이드를 분담해 진행했습니다. 공식 codemod로 비동기 params 등 변경 사항을 일괄 전환했습니다.\n\n담당 앱의 호환성 이슈를 정리했습니다.',
								highlights: ['공식 codemod로 비동기 params 등 변경 사항을 일괄 전환', '담당 앱의 호환성 이슈를 정리'],
							},
							{
								title:
									'담당 앱을 React 19·Next.js 16으로 올리고, 비동기 params 등 변경 사항을 공식 codemod로 일괄 전환해 호환성 이슈를 정리했습니다.',
								highlights: ['React 19·Next.js 16으로 올리고', '호환성 이슈를 정리'],
							},
						],
					},
					{
						title: '번들 크기 줄이기: 라이브러리 교체와 tree shaking 정리',
						date: '2025.12 ~ 2026.01',
						details: [
							{
								title:
									'초기 번들 크기를 줄여야 했습니다. 200KB대 화면 캡처 라이브러리를 쓰고 있었고, tree-shaking도 동작하게 개선해야 했습니다.',
								highlights: ['초기 번들 크기를 줄여야', '200KB대 화면 캡처 라이브러리'],
							},
							{
								title:
									'200KB대 화면 캡처 라이브러리를 경량 패키지로 교체하고, 애니메이션 라이브러리를 경량화했습니다.\n\n중복 설정을 제거하고 sideEffects를 명시해 tree-shaking이 동작하게 개선했습니다.',
								highlights: ['경량 패키지로 교체', 'sideEffects를 명시해 tree-shaking이 동작하게 개선'],
							},
							{
								title:
									'화면 캡처 라이브러리 교체와 애니메이션 라이브러리 경량화, tree-shaking 정리로 초기 번들 크기를 줄였습니다.',
								highlights: ['초기 번들 크기를 줄였습니다'],
							},
						],
					},
					{
						title: 'SSR 환경의 로그인 세션·개인화 데이터 오류 수정',
						date: '2025.12 ~ 2026.01',
						details: [
							{
								title:
									'SSR 환경에서 로그인 직후 서버가 새 세션을 못 읽는 문제가 있었습니다. 사용자별 데이터에 revalidate 캐시가 걸려 최대 60초간 타인의 지역 소식이 노출되기도 했고, 마이페이지 초기 렌더링에는 깜빡임이 있었습니다.',
								highlights: ['로그인 직후 서버가 새 세션을 못 읽는 문제', '최대 60초간 타인의 지역 소식이 노출'],
							},
							{
								title:
									'로그인 직후 서버가 새 세션을 못 읽던 문제를 수정하고, 사용자별 데이터에 revalidate 캐시가 걸려 최대 60초간 타인의 지역 소식이 노출되던 문제를 해결했습니다.\n\n마이페이지 초기 렌더링의 깜빡임도 수정했습니다.',
								highlights: ['revalidate 캐시', '깜빡임도 수정'],
							},
							{
								title:
									'SSR 환경의 인증·캐시 오류를 해결했습니다. 로그인 직후 새 세션을 읽지 못하던 문제, 타인의 지역 소식이 노출되던 문제, 마이페이지 초기 렌더링 깜빡임을 수정했습니다.',
								highlights: ['SSR 환경의 인증·캐시 오류를 해결', '마이페이지 초기 렌더링 깜빡임을 수정'],
							},
						],
					},
				],
			},
			{
				service: 'Wello 통합 어드민',
				serviceDescription: 'Wello·Wello-biz 통합 운영 어드민',
				projects: [
					{
						title: 'Next.js·Vue 통합 어드민 토큰 자동 갱신',
						date: '2026.03',
						details: [
							{
								title:
									'어드민은 하나의 프로젝트로, 같은 코드가 웰로용과 웰로비즈용 두 도메인에 배포되고 Next.js 앱 안에 Vue 레거시 어드민이 iframe으로 함께 올라가 있습니다. 웰로·웰로비즈 어드민을 함께 열고 작업하면 한쪽이 로그아웃된다는 제보가 있었는데, 토큰이 만료돼도 자동 갱신이 없어 매번 다시 로그인해야 했고 Next.js 쪽은 탭의 토큰과 쿠키의 토큰이 달라져도 옛 토큰으로 요청했습니다. 두 도메인은 같은 이름의 쿠키가 서로의 로그인 정보를 덮어쓰기도 했습니다.',
								highlights: ['하나의 프로젝트', '같은 이름의 쿠키가 서로의 로그인 정보를 덮어쓰기'],
							},
							{
								title:
									'OpenAPI로 자동 생성한 API 클라이언트는 401이 난 요청에 실린 토큰과 현재 쿠키를 비교해 다르면 재요청하고, 갱신 실패 뒤에도 쿠키를 다시 확인했습니다. 같은 실행 환경의 동시 요청은 그 Promise를 같이 기다리게 했고 Vue 쪽은 별도 모듈에서 같은 방식으로 공유했습니다.\n\n쿠키 비교는 기존 Axios 경로와 달랐고, 탭 사이의 갱신 잠금을 둔 방식은 아니었습니다. 쿠키는 접속 호스트 단위로 나누고(경로 /) 기존 상위 도메인 쿠키를 옮겨 만료시켰습니다.',
								highlights: ['요청에 실린 토큰', '그 Promise를 같이 기다리게'],
							},
							{
								title:
									'웰로·웰로비즈 어드민 둘 다에 적용해 두 어드민을 함께 열어도 로그아웃되지 않게 됐고, 이후 같은 로그아웃 제보는 다시 없었습니다.',
								highlights: ['두 어드민을 함께 열어도 로그아웃되지 않게', '같은 로그아웃 제보는 다시 없었습니다'],
							},
						],
					},
					{
						title: '관리자 페이지 ISMS-P 인증 심사 결함 조치',
						date: '2025.12 ~ 2026.01',
						details: [
							{
								title:
									'관리자 페이지에서 개인정보 목록이 처음부터 전부 보였습니다. 개인정보 열람 사유를 선택·확인하는 절차도 필요했습니다.',
								highlights: ['개인정보 목록이 처음부터 전부 보였습니다', '열람 사유를 선택·확인'],
							},
							{
								title:
									'개인정보 목록이 처음부터 전부 보이지 않고 검색할 때만 조회되도록 바꿨습니다.\n\n열람 사유를 선택·확인하는 절차를 추가했습니다.',
								highlights: ['검색할 때만 조회되도록 바꿨습니다', '열람 사유를 선택·확인하는 절차를 추가'],
							},
							{
								title:
									'관리자 페이지 개인정보 목록을 검색할 때만 조회하도록 바꾸고, 열람 사유를 선택·확인하는 절차를 추가해 ISMS-P 인증 심사 결함을 조치했습니다.',
								highlights: ['ISMS-P 인증 심사 결함을 조치'],
							},
						],
					},
				],
			},
			{
				service: 'Wello-biz',
				serviceUrl: 'https://www.wellobiz.com/',
				serviceDescription: 'B2B SaaS 비즈니스 플랫폼',
				projects: [
					{
						title: 'Wello-biz 레거시 UI 스택 정리 (Chakra UI·yup 제거)',
						date: '2026.01',
						details: [
							{
								title:
									'Wello-biz는 Chakra UI 기반 공통 컴포넌트와 yup, Swiper 같은 별도 라이브러리를 썼습니다. 같은 저장소의 다른 앱은 공통 디자인 시스템과 Zod를 써서, 같은 역할의 UI·검증 코드를 두 방식으로 유지했습니다.',
								highlights: ['Chakra UI 기반 공통 컴포넌트', '같은 역할의 UI·검증 코드를 두 방식으로 유지'],
							},
							{
								title:
									'Chakra에 의존하던 대화창·알림·표는 공통 디자인 시스템으로 바꾸고, 카드 슬라이드는 Embla Carousel로 옮겨 화면 안의 비율로 너비를 정했습니다. 패널 크기 조절은 react-swipeable 대신 Pointer Events의 포인터 캡처로 직접 구현해 빠르게 끌어도 커서를 놓치지 않게 했습니다.\n\nyup을 Zod로 옮길 때 기업 기본정보 폼은 서버 응답 전체 중 일부만 스키마에 선언돼 있어, 제출에 필요한 로고·주소 부가값을 looseObject로 보존했습니다. 직접 만든 resolver는 값을 추가로 보존하는 대신 스키마의 파싱 결과를 React Hook Form에 전달하고, 배열·객체 안의 오류 위치를 입력 칸에 연결했습니다.',
								highlights: ['카드 슬라이드는 Embla Carousel', '빠르게 끌어도 커서를 놓치지 않게'],
							},
							{
								title:
									'Wello-biz에서 Chakra UI·yup·Swiper·react-swipeable·react-feather 직접 의존성 5개를 제거하고, 공통 UI는 디자인 시스템과 Tailwind로, 폼 검증은 Zod로 통일했습니다.',
								highlights: ['직접 의존성 5개를 제거', '폼 검증은 Zod로 통일'],
							},
						],
					},
				],
			},
		],
	},
	{
		organization: ORGANIZATIONS.SALIN,
		position: '프론트엔드 개발자 | ILab',
		startDate: '2023.08',
		endDate: '2025.08',
		description:
			'AI 챗봇 플랫폼, WebGL 아바타 서비스, 스타트업 업무 지원 서비스의 사용자 화면과 관리자 CMS 프론트엔드 개발을 담당했습니다.',
		techStack: [
			'React',
			'TypeScript',
			'Next.js 15',
			'NestJS',
			'TanStack Query',
			'Emotion',
			'Zustand',
			'Webpack',
			'Vite',
		],
		serviceGroups: [
			{
				service: 'AI Talker',
				serviceDescription: 'AI 챗봇 플랫폼',
				projects: [
					{
						title: 'AI 챗봇 사용자 서비스·운영 CMS 구축',
						date: '2025.01 ~ 2025.08',
						details: [
							{
								title:
									'답변이 만들어지는 동안 빈 화면으로 기다리지 않게 하고, 이전 대화를 불러와도 읽던 위치를 유지해야 했습니다. React CSR에서는 고객사별 정보를 검색 엔진과 링크 미리보기에 전달하기 어려워 SSR이 필요했습니다. 고객사별 메타데이터를 코드에 직접 작성하면 신규 고객사나 값 변경 때마다 코드를 고쳐야 했습니다.',
								highlights: ['읽던 위치를 유지', '고객사별 메타데이터'],
							},
							{
								title:
									'AI 설문 MVP의 스트림 처리 패턴을 가져와 OpenAI Assistants의 글자를 빈 말풍선에 이어 붙이고, 조각으로 받지 않는 설정은 폴링으로 나눴습니다. 타이머로 위치를 되돌리는 방식은 시간을 정할 근거가 없어, 이전 대화를 목록 위에 붙이기 전후의 높이 차이만큼 스크롤 위치를 보정하는 방식으로 정했습니다.\n\nNext.js 15 App Router로 옮겨진 서비스의 라우트를 고객사 코드 아래로 재구성하고, generateMetadata와 메타 조회 함수가 고객사 코드로 설정을 조회해 서버에서 메타데이터·Open Graph를 만들며 메인 페이지는 요청 헤더의 도메인으로 한국어·일본어 메타데이터를 고르게 했습니다. CMS에는 지식 파일·벡터 스토어 관리 화면과, zod로 검증하고 이미지를 presigned URL로 올리며 저장 전 링크 미리보기를 보여 주는 OG 편집 화면을 만들었습니다.',
								highlights: ['스크롤 위치를 보정', '고객사 코드로 설정을 조회'],
								links: [
									{
										title: '관련글',
										url: REVERSE_INFINITE_SCROLL_POST_URL,
									},
								],
							},
							{
								title:
									'챗봇 사용자 서비스와 CMS를 실제로 운영했으며, 운영자는 지식 파일을 등록·삭제하고 방문자·대화 통계를 확인할 수 있습니다. CMS에서 운영자가 OG 값을 바꾸면 프론트엔드 재배포 없이 반영되고, 신규 고객사도 같은 방식으로 메타데이터가 생성됩니다.',
								highlights: ['사용자 서비스와 CMS를 실제로 운영', '프론트엔드 재배포 없이 반영'],
							},
						],
					},
				],
			},
			{
				service: 'Swing',
				serviceDescription: 'WebGL 가상 오피스 기반 스타트업 업무 지원 플랫폼',
				projects: [
					{
						title: SWING_PROJECT_TITLE,
						date: '2024.01 ~ 2024.07',
						details: [
							{
								title:
									'Swing은 업무 지원 기능과 Unity WebGL 가상 오피스를 함께 제공하는 신규 서비스였습니다. 사용자 웹 프론트엔드를 단독으로 구축하고 관리자 CMS 프론트엔드도 개발하며, 웹 인증을 가상 오피스 진입에 연결해야 했습니다. 계약서를 다루는 화면에서는 수정할 때 기존 첨부파일이 사라지는 문제도 풀어야 했고, Unity WebGL 개발은 담당하지 않았습니다.',
								highlights: ['사용자 웹 프론트엔드를 단독으로 구축', '관리자 CMS 프론트엔드도 개발'],
							},
							{
								title:
									'서비스 개발에 앞서 사용자 웹용 Webpack 5와 CMS용 Vite 보일러플레이트, 두 앱이 함께 쓰는 CMS UI 패키지를 구축하고, 이를 적용해 사용자 웹과 관리자 CMS의 화면을 구현했습니다. 계약을 수정할 때는 기존 첨부파일과 새로 올린 파일의 링크를 합쳐 요청했고, 계약 관리번호가 중복이면 그 입력 항목에 오류를 표시했습니다.\n\n가상 오피스 진입 시 게스트는 토큰 없이 허용했고, 로그인 사용자는 쿠키의 토큰으로 인증했으며, 게스트가 아닌데 토큰이 없으면 로그인 화면으로 보냈습니다. 가상 오피스 실행에 쓰는 Unity 파일을 S3 경로에서 받아 웹 배포용 빌드에 포함하는 부분도 맡았습니다.',
								highlights: ['두 앱이 함께 쓰는 CMS UI 패키지', '기존 첨부파일과 새로 올린 파일의 링크를 합쳐 요청'],
							},
							{
								title:
									'사용자 웹은 단독 개발하고 관리자 CMS 프론트엔드도 개발해, 인증부터 가상 오피스 진입까지 연결했습니다.',
								highlights: ['사용자 웹은 단독 개발', '관리자 CMS 프론트엔드도 개발'],
							},
						],
					},
				],
			},
			{
				service: 'Localo',
				serviceDescription: 'WebGL 아바타 서비스',
				projects: [
					{
						title: '아바타 스튜디오 성능 개선',
						date: '2023.10 ~ 2023.12',
						details: [
							{
								title:
									'외주 업체에서 인수한 WebGL 아바타 서비스는 3D 렌더링과 대용량 파일이 초기 진입을 막아 3초 이상 빈 화면이 노출됐습니다. 3D·편집 로직이 큰 컴포넌트에 섞여 있어 작은 기능 변경도 기존 동작에 영향을 주기 쉬웠습니다.',
								highlights: ['3초 이상 빈 화면', '작은 기능 변경도 기존 동작에 영향을 주기 쉬웠습니다'],
							},
							{
								title:
									'무거운 3D 뷰를 lazy 로딩과 Suspense 경계로 분리해 첫 화면이 3D 로딩을 기다리지 않게 했고, 아바타 파츠·JSON 에셋은 S3·CDN 경로에서 불러오도록 옮기며 경로를 환경 변수 상수로 모았습니다.\n\n편집 화면은 어떤 메시에 어떤 텍스처를 입힐지만 계산하고, 3D 뷰는 받은 값을 적용만 하게 나눴습니다. 그래서 업로드 이미지 같은 기능을 넣을 때 렌더링 코드를 같이 고치지 않아도 되는 구조가 됐습니다. 저장 화면은 별도 썸네일 뷰로 제출 가능 상태를 정했고, 업로드 이미지는 16MB와 정사각형 비율을 검사했습니다.',
								highlights: ['lazy 로딩과 Suspense 경계로 분리', 'S3·CDN 경로에서 불러오도록'],
							},
							{
								title:
									'FCP가 3초 이상에서 400~600ms로 줄었습니다(Lighthouse 측정). 첫 콘텐츠 표시 지표이며, 3D 모델·텍스처 로딩 완료 시간과는 다릅니다.',
								highlights: ['400~600ms로 줄었습니다'],
							},
						],
					},
				],
			},
		],
	},
];
