import type { Activity } from '@/constant/resume';
import type { DetailCareer } from '@/portfolio/career-detail';

/**
 * 경력기술서(/resume/career)의 경력·대외활동 원문.
 * 커밋 1423997 이전 10월 이력서(data/resume-2026-10-15.json)의 간결한 문제·기여·결과 구조를 그대로 옮겼다.
 * 포트폴리오가 쓰는 CAREER_DETAIL(src/portfolio/career-detail.ts)은 두 문단짜리 상세 원문이라 여기서는 쓰지 않는다.
 * 퇴사 사유는 이력서(RESUME.careers)에서 붙인다(data.ts).
 */
export const CAREER_DESCRIPTION_CAREERS: DetailCareer[] = [
	{
		organization: '웰로',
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
						title: '웰마켙 결제·배송 흐름 신규 구축',
						date: '2026.02 ~ 2026.05',
						details: [
							{
								title:
									'입점업체가 10곳 이상인 웰마켙에서 상품별 쿠폰, 업체별 배송비·배송비 쿠폰, 웰포인트를 한 결제 흐름에 반영해야 했습니다. 실제 배송을 기다리면 주문 상태별 고객 화면을 반복 검증하기 어려웠습니다.',
								highlights: ['상품별 쿠폰, 업체별 배송비·배송비 쿠폰, 웰포인트', '반복 검증하기 어려웠습니다'],
							},
							{
								title:
									'장바구니에서 사전 주문서를 생성해 서버 확정 금액으로 NICEPAY 결제를 요청하고, 주문 만료·재고 부족·인증 실패를 처리했습니다. 백엔드와 협업해 입점업체별 주문 상태를 바꾸는 개발 환경 전용 어드민 화면을 구현했습니다.',
								highlights: ['장바구니에서 사전 주문서를 생성', '개발 환경 전용 어드민 화면'],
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
									'PC에서도 600px 고정폭 화면이 표시됐고, 정책·동네소식·답례품 등 콘텐츠가 여러 메뉴에 흩어져 원하는 정보를 찾기 어려웠습니다.',
								highlights: ['600px 고정폭 화면', '여러 메뉴에 흩어져'],
							},
							{
								title:
									'6개 분야 검색 API를 연동해 통합검색을 구축했습니다. 검색 결과를 분야별로 모아 보여주고 분야마다 맞는 필터를 두었으며, 검색 조건을 URL에 담아 새로고침 뒤에도 유지했습니다.',
								highlights: ['6개 분야 검색 API를 연동해 통합검색을 구축'],
							},
							{
								title:
									'개편 전체 기준으로 GA4 전후 2주를 단순 비교했을 때 데스크톱 평균 참여 시간이 약 20% 증가했습니다.',
								highlights: ['데스크톱 평균 참여 시간이 약 20% 증가'],
							},
						],
					},
					{
						title: '고향사랑기부 외부 납부 확인 및 중복 기부 재확인',
						date: '2025.12 ~ 2026.01',
						details: [
							{
								title:
									'외부 납부 후 확인 버튼을 누르지 않고 나가면 완료가 바로 반영되지 않았습니다. 기부됐는지 모른 채 다시 기부하는 일이 생겨, 중복 기부 관련 CS가 반복됐습니다.',
								highlights: ['완료가 바로 반영되지 않았습니다', '중복 기부 관련 CS가 반복'],
							},
							{
								title:
									'이동 전 저장한 납부 번호로 복귀 시 완료 여부를 조회했습니다. 재기부 시에는 미완료 기부의 처리 요청이 끝난 뒤 최신 완료 이력을 조회해, 지자체·금액·일시를 보여 주며 계속할지 고르게 했습니다.',
								highlights: ['복귀 시 완료 여부를 조회', '미완료 기부의 처리 요청이 끝난 뒤 최신 완료 이력을 조회'],
							},
							{
								title: '중복 기부 관련 CS 재문의가 약 70% 줄었습니다(CS 담당자 전언).',
								highlights: ['CS 재문의가 약 70% 줄었습니다'],
							},
						],
					},
				],
			},
			{
				service: 'Wello·Wello-biz Admin',
				serviceDescription: '통합 운영 어드민',
				projects: [
					{
						title: 'Next.js·Vue 통합 어드민 토큰 자동 갱신',
						date: '2026.03',
						details: [
							{
								title:
									'웰로·웰로비즈 어드민을 함께 열고 작업하면 한쪽이 로그아웃된다는 제보가 있었습니다. 토큰 자동 갱신이 없었고, 탭마다 토큰을 따로 들었으며, 두 어드민의 같은 이름 쿠키가 서로 덮어써지는 문제가 겹쳐 있었습니다.',
								highlights: ['자동 갱신이 없었고', '서로 덮어써지는 문제가 겹쳐'],
							},
							{
								title:
									'401 시 토큰을 갱신해 재요청하되, 갱신 토큰은 일회용이라 같은 탭의 동시 요청은 진행 중인 갱신 Promise를 공유해 한 번의 갱신을 기다리게 했습니다. 다른 탭이 먼저 갱신했으면 Next.js는 쿠키 토큰과 비교해 새 토큰으로 재시도했고, 쿠키는 도메인별로 분리했습니다.',
								highlights: [
									'같은 탭의 동시 요청은 진행 중인 갱신 Promise를 공유',
									'쿠키 토큰과 비교해 새 토큰으로 재시도',
								],
							},
							{
								title: '두 어드민을 함께 열어도 로그아웃되지 않게 됐고, 이후 같은 로그아웃 제보는 다시 없었습니다.',
								highlights: ['두 어드민을 함께 열어도 로그아웃되지 않게', '같은 로그아웃 제보는 다시 없었습니다'],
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
									'Wello-biz는 Chakra UI·yup·Swiper 등 별도 라이브러리를 써서, 공통 디자인 시스템과 Zod를 쓰는 모노레포의 다른 앱과 같은 역할의 UI·검증 코드를 두 방식으로 유지했습니다.',
								highlights: ['같은 역할의 UI·검증 코드를 두 방식으로 유지'],
							},
							{
								title:
									'Chakra 컴포넌트는 공통 디자인 시스템으로, Swiper는 Embla로 바꾸고, react-swipeable은 Pointer Events로 직접 구현해 빠른 드래그 시 커서 유실을 고쳤습니다. yup→Zod 전환 중 미선언 필드가 제출 데이터에서 지워지는 문제는 느슨한 객체 스키마로 해결했습니다.',
								highlights: [
									'Pointer Events로 직접 구현해 빠른 드래그 시 커서 유실',
									'미선언 필드가 제출 데이터에서 지워지는 문제',
								],
							},
							{
								title:
									'Wello-biz에서 직접 의존성 5개를 제거하고, 공통 UI는 디자인 시스템으로, 폼 검증은 Zod로 통일했습니다.',
								highlights: ['직접 의존성 5개를 제거', '폼 검증은 Zod로 통일'],
							},
						],
					},
				],
			},
		],
	},
	{
		organization: '살린',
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
									'고객사 콘텐츠를 근거로 답변하는 AI 챗봇과, 운영자가 프롬프트·모델·지식 베이스·사용량을 직접 관리하는 CMS가 함께 필요했습니다. 답변 생성 시간을 빈 화면으로 기다리지 않게 하고, 긴 대화 이력을 불러와도 읽던 위치를 유지해야 했습니다.',
								highlights: ['운영자가 프롬프트·모델·지식 베이스·사용량을 직접 관리', '읽던 위치를 유지'],
							},
							{
								title:
									'AI 설문 MVP에서 검증한 스트림 처리·응답 상태 관리 패턴을 적용해 OpenAI Assistants의 답변을 대화 화면에 순차 반영했습니다. 이전 대화를 불러올 때는 추가된 높이만큼 스크롤 위치를 보정해 사용자가 읽던 지점을 유지했습니다. CMS에는 파일·벡터 스토어, 프롬프트·모델 설정, 콘텐츠 생성, 방문·대화·비용 통계를 구현했습니다.',
								highlights: ['OpenAI Assistants의 답변을 대화 화면에 순차 반영', '사용자가 읽던 지점을 유지'],
								links: [
									{
										title: '관련글',
										url: 'https://www.ycow-dev.com/blog/posts/next/reverse_infinite_scroll',
									},
								],
							},
							{
								title:
									'챗봇 응답과 운영 설정을 하나의 제품으로 배포해 고객사가 지식 파일과 응답 설정을 직접 관리하게 했습니다. 사용자 서비스와 CMS를 실제 운영했고, 무료 플랜에는 응답 횟수를 기준으로 광고를 노출하는 정책을 연결했습니다.',
								highlights: ['고객사가 지식 파일과 응답 설정을 직접 관리', '사용자 서비스와 CMS를 실제 운영'],
							},
						],
					},
					{
						title: 'React CSR 서비스의 Next.js 15 SSR 전환',
						date: '2025.01 ~ 2025.08',
						details: [
							{
								title:
									'고객사마다 브랜드와 언어가 다른 챗봇을 제공했지만, 기존 React CSR 구조에서는 검색 엔진과 링크 미리보기에 고객사별 정보를 안정적으로 전달하기 어려웠습니다. 신규 고객사가 추가될 때마다 메타데이터와 검색 노출 경로를 코드에 직접 반영하는 방식도 확장에 불리했습니다.',
								highlights: ['고객사별 정보를 안정적으로 전달하기 어려웠습니다', '코드에 직접 반영하는 방식'],
							},
							{
								title:
									'사용자 서비스를 Next.js 15 App Router로 전환하고, 고객사 코드로 조회한 설정을 서버에서 메타데이터·Open Graph에 반영했습니다. 사이트맵도 고객사 코드 목록 API를 기준으로 생성해 새 고객사의 검색 경로가 자동으로 포함되게 했습니다.',
								highlights: [
									'고객사 코드로 조회한 설정을 서버에서 메타데이터·Open Graph에 반영',
									'고객사 코드 목록 API를 기준으로 생성',
								],
							},
							{
								title:
									'고객사별 제목·설명·다국어 Open Graph와 사이트맵을 운영 데이터로 관리하게 해, 프론트엔드 배포 없이 검색 노출 정보를 변경하거나 신규 고객사를 추가할 수 있는 구조로 전환했습니다.',
								highlights: ['프론트엔드 배포 없이 검색 노출 정보를 변경', '신규 고객사를 추가할 수 있는 구조'],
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
						title: '서비스 웹 + 관리자 CMS 프론트엔드 단독 개발',
						date: '2024.01 ~ 2024.07',
						details: [
							{
								title:
									'Swing은 업무 지원 기능과 Unity WebGL 가상 오피스를 함께 제공하는 신규 서비스였습니다. 백엔드 개발자 1명과 2인 팀에서 사용자 웹, 관리자 CMS, WebGL 진입·인증 연결까지 프론트엔드 전 영역을 구축해야 했습니다.',
								highlights: ['백엔드 개발자 1명과 2인 팀', '프론트엔드 전 영역을 구축'],
							},
							{
								title:
									'서비스 개발에 앞서 사용자 웹용 Webpack 5·CMS용 Vite 보일러플레이트와 CMS UI 패키지를 구축하고, 이를 적용해 인증·대시보드·사업지원 관리 화면을 구현했습니다. Unity 자산을 환경별 S3 경로에서 받아 빌드에 포함하고, 웹 토큰을 가상 오피스 진입 과정에 연결했습니다.',
								highlights: ['보일러플레이트와 CMS UI 패키지를 구축', '웹 토큰을 가상 오피스 진입 과정에 연결'],
							},
							{
								title:
									'인증부터 업무 지원 관리와 가상 오피스 진입까지 하나의 서비스 흐름으로 완성했습니다. 공통 개발 기반을 Swing 사용자 웹과 CMS에 적용해 화면별 설정과 반복 UI를 같은 방식으로 유지했습니다.',
								highlights: ['하나의 서비스 흐름으로 완성', '화면별 설정과 반복 UI를 같은 방식으로 유지'],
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
									'외주 업체에서 인수한 WebGL 아바타 서비스는 3D 렌더링과 대용량 정적 자산이 초기 진입을 막아 3초 이상 빈 화면이 노출됐습니다. 3D·편집 로직이 큰 컴포넌트에 섞여 있어 작은 기능 변경도 기존 동작에 영향을 주기 쉬웠습니다.',
								highlights: ['3초 이상 빈 화면', '작은 기능 변경도 기존 동작에 영향을 주기 쉬웠습니다'],
							},
							{
								title:
									'앱 진입점을 lazy loading과 Suspense 경계로 분리하고, 아바타 파츠·JSON 자산은 S3·CDN 경로에서 불러오도록 이전했습니다. 3D 뷰와 편집 상태는 역할별 컴포넌트·훅으로 나눠 신규 기능이 기존 렌더링 로직에 직접 의존하지 않게 했습니다.',
								highlights: ['lazy loading과 Suspense 경계로 분리', 'S3·CDN 경로에서 불러오도록 이전'],
							},
							{
								title:
									'3초 이상 걸리던 첫 화면 표시를 Lighthouse FCP 기준 400~600ms로 단축했습니다. 3D 렌더링과 화면 기능의 변경 경계를 나눠, 기존 동작을 전부 수정하지 않고도 아바타 편집 기능을 확장할 수 있게 했습니다.',
								highlights: ['Lighthouse FCP 기준 400~600ms로 단축', '기존 동작을 전부 수정하지 않고도'],
							},
						],
					},
				],
			},
		],
	},
];

/** 10월 이력서의 대외활동 항목. 활동 내용과 링크를 그대로 싣는다. */
export const CAREER_DESCRIPTION_ACTIVITIES: Activity[] = [
	{
		title: '항해플러스 프론트엔드 6기',
		organization: '',
		period: '2025.07 ~ 2025.09',
		items: [
			'바닐라 JS로 Virtual DOM(JSX 파싱·diff)과 React 훅·메모이제이션을 직접 구현하고, Express 기반 SSR/SSG를 구현하며 프레임워크 내부 동작을 학습했습니다.',
			'TDD 기반 단위·통합 테스트(Vitest + RTL + MSW)와 성능 프로파일링을 반복해 훈련했고, 최종 주차 성능 최적화 과제에서 BP(Best Practice)로 선정됐습니다.',
		],
	},
	{
		title: '오픈소스 컨트리뷰션 아카데미',
		organization: '과학기술정보통신부',
		period: '2023.07 ~ 2024.01',
		items: [
			{
				text: '드롭다운 컴포넌트 함수형 전환, 워크플로우 목록 툴바 UI 개선, Cron Workflow 실행 이력 노출 등 3개 PR을 머지했습니다.',
				links: [
					{
						title: '#11901',
						url: 'https://github.com/argoproj/argo-workflows/pull/11901',
					},
					{
						title: '#11444',
						url: 'https://github.com/argoproj/argo-workflows/pull/11444',
					},
					{
						title: '#11811',
						url: 'https://github.com/argoproj/argo-workflows/pull/11811',
					},
				],
			},
			'멘티 활동 결과로 과학기술정보통신부 장관상 대상을 수상했습니다.',
		],
	},
	{
		title: '멋쟁이사자처럼 프론트엔드 스쿨 3기',
		organization: '멋쟁이사자처럼',
		period: '2022.08 ~ 2023.01',
		items: [
			'Dawn With Me 4인 팀을 이끌며 프로젝트 구조를 설계하고 게시판 CRUD·프로필·인증 라우팅을 구현했습니다. 별도 회고조의 조장을 맡아 매주 회고 모임을 운영했습니다.',
		],
	},
];
