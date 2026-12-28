import type { Exhibit, ServiceScreen } from './exhibits';

const AITALKER_HOME_PC: ServiceScreen = {
	src: '/portfolio/aitalker-home-pc-20261012.jpg',
	width: 1440,
	height: 900,
	alt: 'AI Talker(143AI) 공개 소개 페이지. 검색 대신 대화하세요 문구와 데모 신청, 소개자료 버튼이 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: 'AI Talker(143AI) 공개 소개 페이지. 고객사 챗봇·CMS 화면이 아니며 작업 당시 화면과 다를 수 있습니다.',
};

const WELLO_DONATION_GIFT_PC: ServiceScreen = {
	src: '/portfolio/wello-donation-gift-pc-20261208.jpg',
	width: 1440,
	height: 900,
	alt: '현재 공개된 웰로 고향사랑기부 답례품 상세 화면. 1등급 한우 등심 400g을 세액공제로 0원, 무료배송, 기부금액 100,000원과 기부하기 버튼이 보입니다.',
	device: 'desktop',
	kind: 'public-live',
	caption: '고향사랑기부 답례품 상세. 기부금액과 기부하기 버튼까지 로그인 없이 열립니다.',
};

const WELLO_DONATION_GIFT_PRINT: ServiceScreen = {
	src: '/portfolio/print/wello-donation-pay.jpg',
	width: 1210,
	height: 560,
	alt: '고향사랑기부 답례품 상세의 배송 정보와 수량, 기부금액 100,000원, 기부하기 버튼 부분.',
	device: 'desktop',
	kind: 'public-live',
	caption: '기부금액 100,000원과 기부하기. 납부는 외부 화면에서.',
};

/**
 * 이력서의 나머지 프로젝트 전시. 문장은 이력서 본문에 있는 사실만 옮기고, 수치를 새로 만들지 않는다.
 */
export const MORE_EXHIBITS: Exhibit[] = [
	{
		slug: 'donation-duplicate-guard',
		shortTitle: '중복 기부 재확인',
		headline: '확인 버튼 없이 돌아와도 완료를 확인하고, 재기부 전에 다시 묻는다',
		ownedParts: [
			'페이지 진입 시 미완료 기부의 완료 처리 요청(진행 중인 요청을 보관)',
			'결제 시점에 완료 처리를 기다린 뒤 최신 완료 이력 재조회, 지자체·금액·일시를 보여 주는 모달에서 사용자가 선택',
			'외부 이동 직전의 납부 번호 저장과 복귀 시 서버 조회',
			'Wello 앱·KB·토스 웹뷰와 일반 웹의 이동·복귀 흐름',
		],
		callouts: {
			role: 'CS 담당자와의 대화에서 중복 기부 문제를 발견하고 개선을 제안해 외부 납부 복귀 흐름과 재기부 확인 로직을 구현했습니다.',
			problem:
				'외부 납부 뒤 확인 버튼을 누르지 않고 나가면 완료가 바로 반영되지 않았고, 기부됐는지 모른 채 다시 기부하는 일이 생겨 중복 기부 관련 CS가 반복됐습니다.',
			decision:
				'이동 직전 저장한 납부 번호로 복귀 시 서버에 완료 여부를 조회하고, 재기부 시에는 직전 납부가 반영되도록 미완료 기부의 완료 처리를 기다린 뒤 최신 이력을 조회했습니다.',
			outcome: '중복 기부 관련 CS 재문의가 약 70% 줄었습니다.',
		},
		screens: {},
		detailScreen: WELLO_DONATION_GIFT_PC,
		printScreen: WELLO_DONATION_GIFT_PRINT,
	},
	{
		slug: 'mydata-integration',
		shortTitle: '마이데이터',
		headline: '의료·통신 마이데이터 연동과 연결 관리 화면',
		ownedParts: [
			'본인인증 SDK 로딩·콜백·정리를 감싼 훅',
			'기관별 인증·동의·전송요구·전자서명 화면(KHIS 4단계, KOSCOM 3단계)',
			'URL 단계 값과 세션 스토리지 기반 단계 저장·정리',
			'연결 관리: 재동의·개별·일괄 철회·무한스크롤 전송 이력',
		],
		callouts: {
			role: '본인인증부터 연동, 연결 상태 확인, 재동의, 철회, 전송 이력까지 화면과 상태 처리를 구현했습니다.',
			problem:
				'의료·통신 기관의 서로 다른 절차를 하나의 흐름으로 연결해야 했고, 외부 인증이나 새로고침 뒤에도 진행 중이던 단계가 이어져야 했습니다.',
			decision:
				'SDK 로딩·콜백 순서를 훅으로 감싸고 현재 단계는 주소에, 입력값은 세션 스토리지에 저장·정리했습니다. 일괄 철회는 병렬로 처리하고 실패한 항목만 안내했습니다.',
			outcome:
				'외부 인증이나 새로고침 뒤에도 이전 단계와 입력값을 복원해 연동을 이어갈 수 있게 했고, 일괄 철회 중 일부가 실패해도 성공한 철회는 유지하고 실패한 항목만 안내하도록 QA까지 마쳤습니다.',
		},
		screens: {},
	},
	{
		slug: 'admin-session-refresh',
		shortTitle: '어드민 세션',
		headline: '같은 탭의 동시 요청은 갱신 결과를 함께 기다린다',
		ownedParts: [
			'Next.js·Vue 어드민의 401 복구(갱신 후 재시도)',
			'같은 탭 안의 갱신 Promise 공유(Next.js 쪽과 Vue 쪽 각각)',
			'쿠키 토큰 비교(Next.js)와 갱신 실패 뒤 쿠키 재확인',
			'갱신 요청의 인터셉터 우회와 로그아웃 요청의 복구 제외',
			'웰로·웰로비즈 도메인별 쿠키 분리(기존 상위 도메인 쿠키는 옮기고 삭제)',
		],
		callouts: {
			role: 'Next.js 어드민과 Vue 어드민의 토큰 만료 대응과 로그인 쿠키 분리를 구현했습니다.',
			problem:
				'웰로·웰로비즈 어드민을 함께 열고 작업하면 한쪽이 로그아웃된다는 제보가 있었습니다. 토큰 자동 갱신이 없었고, Next.js 어드민은 탭마다 토큰을 따로 들고 있어 다른 탭이 옛 토큰으로 요청했으며, 두 어드민의 같은 이름 쿠키가 서로 덮어써졌습니다.',
			decision:
				'같은 탭의 동시 요청은 갱신 결과를 함께 기다리고, Next.js의 다른 탭 갱신은 쿠키 토큰을 비교해 확인하며, 쿠키는 접속 도메인별로 분리했습니다.',
			outcome:
				'웰로·웰로비즈 어드민 둘 다에 적용해 두 어드민을 함께 열어도 로그아웃되지 않게 됐고, 이후 같은 로그아웃 제보는 다시 없었습니다.',
		},
		screens: {},
	},
	{
		slug: 'ai-chatbot-cms',
		shortTitle: 'AI 챗봇·CMS',
		headline: '스트림 대화와 CMS 편집값의 서버 메타데이터 반영',
		ownedParts: [
			'OpenAI Assistants 답변의 스트림 렌더링과 스트림 OFF 폴링 분기',
			'역방향 무한스크롤의 스크롤 위치 보정(전송 중과 이력 로드 분기)',
			'이력 날짜별 병합·중복 제거, 응답 스트림용 서버 엔드포인트 추가',
			'CMS: 프롬프트·모델 설정, 참조 문서·벡터 스토어와 File Search, 방문·대화·사용량·비용 통계 조회',
			'무료 플랜의 응답 횟수 기반 광고 노출 연동과 CMS OG 편집·미리보기',
			'React CSR 서비스의 Next.js 전환과 고객사별 서버 메타데이터·사이트맵 구현',
			'메인 페이지의 도메인 헤더 기반 한국어·일본어 메타데이터',
		],
		callouts: {
			role: 'AI 챗봇 대화 기능과 RAG 운영 CMS, 사용량·비용 통계 및 광고 연동, Next.js 마이그레이션과 고객사별 메타데이터·사이트맵을 구현했습니다.',
			problem:
				'답변 생성 중 빈 화면을 피하고 이전 대화의 읽던 위치를 유지하며, 고객사별 정보를 검색 엔진과 링크 미리보기에 전달해야 했습니다.',
			decision:
				'답변을 순차 반영하고 대화 추가 시 스크롤 위치를 보정하며, 고객사 코드로 조회한 설정은 서버에서 메타데이터·Open Graph로 만들었습니다.',
			outcome:
				'사업자가 CMS에서 챗봇 설정·참조 문서와 이용 현황을 직접 관리하고, OG 편집값은 프론트엔드 재배포 없이 반영됩니다.',
		},
		screens: {},
		identity: AITALKER_HOME_PC,
	},
	{
		slug: 'swing-frontend',
		shortTitle: 'Swing',
		headline: '서비스 웹과 관리자 CMS 프론트엔드를 단독 구축',
		ownedParts: [
			'사용자 웹(Webpack 5)·CMS(Vite) 보일러플레이트',
			'CMS UI 패키지',
			'사용자 웹의 인증·서류·계약·업무요청 화면, CMS의 조직·사용자·통계·사업지원 관리 화면',
			'계약 수정의 첨부파일 합치기와 관리번호 중복 오류 표시',
			'Unity 자산 S3 경로 연동과 웹 토큰 연결(Unity 개발은 제외)',
		],
		callouts: {
			role: '사용자 웹과 관리자 CMS 프론트엔드를 단독 개발했으며, 웹 인증을 가상 오피스 진입에 연결했습니다. Unity WebGL 개발은 담당하지 않았습니다.',
			problem:
				'업무 지원 기능과 Unity WebGL 가상 오피스를 함께 제공하는 신규 서비스에서, 웹 프론트엔드를 처음부터 만들어야 했습니다. 계약 수정 때 기존 첨부파일이 새 파일 목록으로 대체되는 문제도 있었습니다.',
			decision:
				'서비스 개발에 앞서 공통 보일러플레이트와 CMS UI 패키지를 먼저 만들고, 두 앱에 같은 방식으로 적용했습니다. 계약 수정은 기존 첨부파일과 새 파일을 합쳐 요청하게 바꿨습니다.',
			outcome: '사용자 웹과 관리자 CMS 프론트엔드를 단독 개발해, 인증부터 가상 오피스 진입까지 연결했습니다.',
		},
		screens: {},
	},
];
