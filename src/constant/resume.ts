import type { ResumeLinkProps } from '@/components/resume/ResumeLink';
import { ARGO_WORKFLOWS_PR_URL, HANGHAE_BP_PR_URL, REVERSE_INFINITE_SCROLL_POST_URL } from '@/constant';
import { ORGANIZATIONS } from '@/constant/organizations';

/** Swing 프로젝트 제목. 사용자 확인에 따라 서비스 웹과 CMS 프론트엔드 모두 단독 개발로 적는다. */
export const SWING_PROJECT_TITLE = '서비스 웹과 관리자 CMS 프론트엔드 단독 개발';
export const WELLO_MARKET_PROJECT_TITLE = '웰마켙 결제·배송 흐름 신규 구축';

export type Careers = {
	organization: string;
	/** 회사명에 거는 사이트 주소. 회사 사이트를 확인하지 못하면 대표 서비스 사이트를 쓴다(웰로 → Wello, 2026-12-21 사용자 확인). */
	url?: string;
	position: string;
	startDate?: string;
	endDate?: string;
	period?: string;
	/** 퇴사 사유. 이력서에만 한 줄로 싣고 포트폴리오에는 가져가지 않는다. */
	exitReason?: string;
	description: string;
	techStack: string[];
};

/** 이력서의 프로젝트 한 건. 한 줄~한 줄 반 요약만 싣고, 문제·판단·결과 상세는 포트폴리오(career-detail.ts)에 있다. */
export type ProjectItem = {
	/** 포트폴리오 상세 원문의 프로젝트 제목과 같아야 한다(테스트가 검사). */
	title: string;
	/** 같은 프로젝트의 포트폴리오 사례 slug. 사례가 있는 항목만 가진다(테스트가 존재와 제목 일치를 검사). 없으면 이력서에만 싣는 항목이다. */
	caseSlug?: string;
	/** 'YYYY.MM ~ YYYY.MM' 또는 'YYYY.MM'. */
	date: string;
	/**
	 * 불릿 맨 앞에 굵게 서는 짧은 소제목(명사구). 프로젝트 제목은 이력서에 나오지 않으므로,
	 * 요약을 읽지 않고 훑어도 무슨 일이었는지 드러나야 한다. 대괄호·화살표는 쓰지 않는다(테스트가 검사).
	 */
	heading: string;
	/** 한 일과 그로 인한 결과를 이어 쓴 한 문장(예: ~전환해 ~개선). 개수·줄 수 같은 작업량 수치는 넣지 않는다. */
	summary: string;
	highlights: string[];
	links?: ResumeLinkProps[];
};

/** 서비스(제품) 단위 프로젝트. 항목은 최신순. */
export type ServiceProject = {
	organization: string;
	service: string;
	serviceUrl?: string;
	serviceDescription?: string;
	/** 이 서비스에서 맡은 역할. 1~2줄. */
	role: string[];
	techStack: string[];
	items: ProjectItem[];
};

/** 'YYYY.MM ~ YYYY.MM' 또는 'YYYY.MM' 에서 [시작, 종료]를 뽑는다. 날짜가 없으면 빈 문자열. */
export const getProjectRange = (date?: string): [start: string, end: string] => {
	const [start = '', end = start] = (date ?? '').split(' ~ ');
	return [start, end];
};

/** 종료일 → 시작일 순으로 최신이 앞에 오는 비교 함수. 날짜가 없으면 맨 뒤. */
export const compareRecent = (a: [start: string, end: string], b: [start: string, end: string]) => {
	if (!a[1] !== !b[1]) return a[1] ? -1 : 1;
	return b[1].localeCompare(a[1]) || b[0].localeCompare(a[0]);
};

/** 서비스 프로젝트의 전체 기간. 항목 중 가장 이른 시작 ~ 가장 늦은 종료. */
export const getServicePeriod = (project: Pick<ServiceProject, 'items'>) => {
	const ranges = project.items.map(item => getProjectRange(item.date));
	const start = ranges.map(([from]) => from).sort()[0] ?? '';
	const end =
		ranges
			.map(([, to]) => to)
			.sort()
			.at(-1) ?? '';

	return start === end ? start : `${start} ~ ${end}`;
};

export type OrganizationItem = { service: string; item: ProjectItem };

/** 한 회사의 프로젝트 항목을 서비스 구분 없이 종료일 → 시작일 순으로 최신부터 펼친다. 같으면 작성 순서. */
export const getOrganizationItems = (projects: ServiceProject[], organization: string): OrganizationItem[] =>
	projects
		.filter(project => project.organization === organization)
		.flatMap(project => project.items.map(item => ({ service: project.service, item })))
		.map((entry, index) => ({ entry, index, range: getProjectRange(entry.item.date) }))
		.sort((a, b) => compareRecent(a.range, b.range) || a.index - b.index)
		.map(({ entry }) => entry);

type CareerPeriodTarget = Pick<Careers, 'startDate' | 'endDate' | 'period'>;

const toCareerDate = (date: string) => {
	const [year, month, day = '01'] = date.split('.');
	return new Date(Number(year), Number(month) - 1, Number(day));
};

export const formatMonths = (months: number) => {
	const years = Math.floor(months / 12);
	const remainingMonths = months % 12;

	if (years > 0 && remainingMonths > 0) return `${years}년 ${remainingMonths}개월`;
	if (years > 0) return `${years}년`;

	return `${months}개월`;
};

/** 시작~종료(없으면 오늘)의 개월 수. 기간 정보가 없으면 0. */
export const getCareerMonths = (career: CareerPeriodTarget) => {
	if (career.period || !career.startDate) return 0;

	const start = toCareerDate(career.startDate);
	const end = career.endDate ? toCareerDate(career.endDate) : new Date();

	return (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
};

/** 모든 경력의 개월 수를 더한 총 경력. 경력 사이의 공백은 세지 않는다. 기본값은 이력서 경력이다. */
export const getTotalCareerMonths = (careers: CareerPeriodTarget[] = RESUME.careers) =>
	careers.reduce((sum, career) => sum + getCareerMonths(career), 0);

/** 모든 경력의 기간을 합친 총 경력 기간. 예: "2년 7개월". 기본값은 이력서 경력이다. */
export const getTotalCareerDuration = (careers: CareerPeriodTarget[] = RESUME.careers) =>
	formatMonths(getTotalCareerMonths(careers));

/** 한 회사의 프로젝트(서비스) 수, 업무(프로젝트 안의 항목) 수, 서비스별 업무 수. 서비스는 projects 배열 순서(최신순)를 따른다. */
export const getOrganizationSummary = (projects: ServiceProject[], organization: string) => {
	const services = projects
		.filter(project => project.organization === organization)
		.map(project => ({ service: project.service, count: project.items.length }));

	return {
		projects: services.length,
		total: services.reduce((sum, { count }) => sum + count, 0),
		services,
	};
};

export function getCareerPeriod(career: CareerPeriodTarget) {
	if (career.period) return { text: career.period, duration: '', isOngoing: false };
	if (!career.startDate) return { text: '', duration: '', isOngoing: false };

	const isOngoing = !career.endDate;
	const duration = formatMonths(getCareerMonths(career));

	const startStr = career.startDate;
	const endStr = isOngoing ? '재직 중' : career.endDate!;

	return { text: `${startStr} ~ ${endStr}`, duration, isOngoing };
}

/** 기술 이름에서 버전(숫자·v숫자)을 떼어 같은 기술을 하나로 센다. 예: "React 19" → "React". */
const stripVersion = (tech: string) => tech.replace(/\s+v?\d+(\.\d+)*$/i, '').trim();

/** 모든 경력의 기술 스택을 버전 없이 중복 없이 모은다. 먼저 나온 순서(최근 경력 우선)를 따른다. */
export const getSkills = (careers: Pick<Careers, 'techStack'>[]) => {
	const seen = new Set<string>();

	return careers
		.flatMap(career => career.techStack)
		.map(stripVersion)
		.filter(tech => {
			const key = tech.toLowerCase();

			if (seen.has(key)) return false;
			seen.add(key);

			return true;
		});
};

export type SkillGroup = {
	/** 분야 이름. */
	label: string;
	/** 버전 없는 기술 이름. 경력의 모든 기술(getSkills(RESUME.careers))을 빠짐없이, 한 번씩만 담고, AI·도구처럼 경력 외 도구를 더할 수 있다(Skills.test.tsx 가 검사). */
	skills: string[];
};

/** 기술 스택: 나열 대신 분야별로 묶는다. 실무 경력 기술에 더해 사용자가 쓸 줄 안다고 확인한 폼·테스트·인프라·AI 도구를 함께 싣는다. */
export const SKILL_GROUPS: SkillGroup[] = [
	{
		label: '언어',
		skills: ['JavaScript', 'TypeScript'],
	},
	{
		label: '웹 개발',
		skills: ['React', 'Next.js', 'NestJS', 'React Hook Form', 'Zod'],
	},
	{
		label: '데이터·상태',
		skills: ['TanStack Query', 'Axios', 'OpenAPI', 'Zustand', 'Recoil', 'Jotai'],
	},
	{
		label: 'UI·스타일',
		skills: ['Tailwind CSS', 'Emotion', 'styled-components', 'Storybook'],
	},
	{
		label: '테스트',
		skills: ['Vitest', 'React Testing Library', 'MSW', 'Cypress'],
	},
	{
		label: '빌드·배포',
		skills: ['Vite', 'Webpack', 'GitHub Actions', 'Vercel', 'AWS S3', 'CloudFront'],
	},
	{
		label: 'AI',
		skills: ['Claude Code', 'Codex'],
	},
];

export type Education = {
	title: string;
	period: string;
};

export type ActivityItem = {
	text: string;
	links?: ResumeLinkProps[];
};

export type Activity = {
	title: string;
	organization: string;
	period: string;
	/** 이력서에 싣는 항목. 학습·구현 내용과 수상·기여를 간결하게 적는다. */
	items: (string | ActivityItem)[];
	/** 포트폴리오에서만 싣는 활동 내용. 링크는 문장 안 문구나 "(제목)" 꼴로 건다. */
	detail?: (string | ActivityItem)[];
};

export type Resume = {
	careers: Careers[];
	projects: ServiceProject[];
	education: Education[];
	activities: Activity[];
};

const CAREERS: Careers[] = [
	{
		organization: ORGANIZATIONS.WELLO,
		url: 'https://www.welfarehello.com/',
		position: '프론트엔드 개발자 | 제품실 개발팀',
		startDate: '2025.11',
		endDate: '2026.06',
		exitReason: '경영 악화로 인한 구조조정',
		description:
			'누적 이용자 500만 규모의 정책 추천·기부 플랫폼 Wello와 B2B SaaS Wello-biz의 커머스·마이데이터·통합 어드민 프론트엔드 개발을 담당했습니다.',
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
	},
	{
		organization: ORGANIZATIONS.SALIN,
		url: 'https://143ai.ai',
		position: '프론트엔드 개발자 | ILab',
		startDate: '2023.08',
		endDate: '2025.08',
		exitReason: '경영 악화로 인한 권고사직',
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
	},
];

/** 서비스는 최신 작업 순, 항목도 최신순. 순서는 resume.test.ts 가 지킨다. */
const PROJECTS: ServiceProject[] = [
	{
		organization: ORGANIZATIONS.WELLO,
		service: 'Wello',
		serviceUrl: 'https://www.welfarehello.com/',
		serviceDescription: 'AI 기반 개인 맞춤형 정책 추천 B2C 플랫폼',
		role: [
			'웰마켙·통합검색·마이데이터·기부 흐름 프론트엔드 개발',
			'결제·외부 납부처럼 서버 상태가 기준인 사용자 흐름 설계',
		],
		techStack: [
			'React 19',
			'Next.js 16',
			'TypeScript',
			'TanStack Query v5',
			'Zustand',
			'Tailwind CSS',
			'Zod',
			'OpenAPI',
		],
		items: [
			{
				title: WELLO_MARKET_PROJECT_TITLE,
				caseSlug: 'wellomarket-checkout',
				date: '2026.02 ~ 2026.05',
				heading: '웰마켙 결제·배송 전 과정 구축',
				summary:
					'장바구니에서 사전 주문서를 생성해 결제로 연결하고 배송조회·취소·반품·구매확정까지 구현했습니다. 백엔드와 협업해 주문 상태를 바꾸는 개발 환경 전용 어드민 화면을 만들어 상태별 고객 화면을 반복 검증할 수 있게 했습니다.',
				highlights: ['배송조회·취소·반품·구매확정까지 구현', '상태별 고객 화면을 반복 검증'],
			},
			{
				title: 'Wello PC 웹 개편: 6개 분야 통합검색 구축',
				caseSlug: 'wello-responsive-search',
				date: '2026.04',
				heading: '6개 분야 통합검색 구현',
				summary:
					'여러 메뉴에 흩어진 6개 분야 콘텐츠를 한 번에 찾는 통합검색을 만들고 PC에서는 넓은 화면을 살려 본문 양옆에 필터를 두었습니다. 개편 후 데스크톱 평균 참여 시간이 약 20% 증가했습니다(GA4, PC 웹 개편 전후 2주 비교).',
				highlights: ['참여 시간이 약 20% 증가'],
			},
			{
				title: '고향사랑기부 외부 납부 확인 및 중복 기부 재확인',
				caseSlug: 'donation-duplicate-guard',
				date: '2025.12 ~ 2026.01',
				heading: '중복 기부 문제 발굴 및 개선',
				summary:
					'CS 담당자와의 대화에서 잦은 중복 기부 문의를 듣고 원인을 찾았습니다. 외부 납부 후 완료 반영이 늦어 사용자가 실패로 알고 다시 기부하는 문제였습니다. 개선을 제안해 복귀 시 납부 결과를 조회하고 재기부 전 미완료 건 처리 요청 후 최신 완료 이력을 확인하게 했습니다. CS 재문의가 약 70% 줄었습니다.',
				highlights: ['잦은 중복 기부 문의를 듣고 원인을 찾았습니다', 'CS 재문의가 약 70% 줄었습니다'],
			},
			{
				title: '의료·통신 마이데이터 연동 및 연결 관리 구축',
				caseSlug: 'mydata-integration',
				date: '2025.12 ~ 2026.01',
				heading: '마이데이터 연동 구현',
				summary:
					'의료·통신 마이데이터 연동과 연결 관리 화면을 구축했습니다. 외부 본인인증 SDK 실행 순서를 커스텀 훅으로 추상화했습니다. 진행 단계와 입력값을 유지해 인증 중 이탈하거나 새로고침해도 이어서 진행되게 했습니다.',
				highlights: ['본인인증 SDK 실행 순서를 커스텀 훅으로 추상화', '새로고침해도 이어서 진행'],
			},
			{
				title: 'React 19·Next.js 16 메이저 업그레이드',
				date: '2025.12 ~ 2026.01',
				heading: '프레임워크 메이저 업그레이드',
				summary:
					'멀티앱 모노레포의 React 19·Next.js 16 메이저 업그레이드를 분담해 진행했습니다. 공식 codemod로 비동기 params 등 변경 사항을 일괄 전환하고 담당 앱의 호환성 이슈를 정리했습니다.',
				highlights: ['React 19·Next.js 16 메이저 업그레이드', '담당 앱의 호환성 이슈를 정리'],
			},
			{
				title: '번들 크기 줄이기: 라이브러리 교체와 tree shaking 정리',
				date: '2025.12 ~ 2026.01',
				heading: '라이브러리 경량화 및 로딩 최적화',
				summary:
					'화면 캡처 기능을 경량 라이브러리로 교체해 캡처 라이브러리의 번들 크기를 약 211KB에서 24KB로 줄이고 필요할 때만 로딩하도록 개선했습니다. 애니메이션은 SVG 렌더러만 포함해 불필요한 코드를 줄였습니다. 공용 패키지의 sideEffects 설정을 정리해 사용하지 않는 컴포넌트와 의존성이 번들에 포함되는 것을 줄였습니다.',
				highlights: ['캡처 라이브러리의 번들 크기를 약 211KB에서 24KB로 줄이고', '필요할 때만 로딩하도록 개선'],
			},
			{
				title: 'SSR 환경의 로그인 세션·개인화 데이터 오류 수정',
				date: '2025.12 ~ 2026.01',
				heading: 'SSR 세션 및 캐시 오류 수정',
				summary:
					'로그인 후 SSR에 이전 인증 상태가 남아 페이지를 새로 불러와 서버가 새 쿠키를 읽도록 수정했습니다. 지역 소식은 조회 조건에 지역 코드가 빠져 캐시가 잘못 재사용됨을 확인했습니다. 요청과 쿼리키에 지역 코드를 반영해 지역별 캐시를 구분하고 다른 지역 소식이 표시되지 않도록 했습니다.',
				highlights: ['페이지를 새로 불러와 서버가 새 쿠키를 읽도록 수정', '요청과 쿼리키에 지역 코드를 반영'],
			},
		],
	},
	{
		organization: ORGANIZATIONS.WELLO,
		service: 'Wello 통합 어드민',
		serviceDescription: 'B2C·B2B 서비스 공통 운영 도구',
		role: ['Next.js·Vue 통합 운영 어드민의 인증·세션 개선'],
		techStack: ['Next.js', 'Vue'],
		items: [
			{
				title: 'Next.js·Vue 통합 어드민 토큰 자동 갱신',
				caseSlug: 'admin-session-refresh',
				date: '2026.03',
				heading: '어드민 토큰 자동 갱신 구현',
				summary:
					'Wello·Wello-biz 어드민 동시 접속 시 로그아웃 문제를 해결했습니다. 401이면 토큰을 갱신해 재요청하고 같은 탭 동시 요청은 진행 중인 갱신 Promise를 공유했습니다. 다른 탭 갱신은 쿠키 비교로 감지하고 쿠키를 도메인별로 분리했습니다.',
				highlights: ['어드민 동시 접속 시 로그아웃 문제를 해결', '동시 요청은 진행 중인 갱신 Promise를 공유'],
			},
			{
				title: '관리자 페이지 ISMS-P 인증 심사 결함 조치',
				date: '2025.12 ~ 2026.01',
				heading: 'ISMS-P 결함 조치',
				summary:
					'관리자 페이지 개인정보 목록을 검색할 때만 조회하게 바꾸고 열람 사유 확인 절차를 추가해 ISMS-P 인증 심사 결함을 조치했습니다.',
				highlights: ['개인정보 목록을 검색할 때만 조회', '열람 사유 확인 절차를 추가'],
			},
		],
	},
	{
		organization: ORGANIZATIONS.WELLO,
		service: 'Wello-biz',
		serviceUrl: 'https://www.wellobiz.com/',
		serviceDescription: 'B2B SaaS 비즈니스 플랫폼',
		role: ['레거시 UI 스택 정리와 공통 디자인 시스템 전환'],
		techStack: ['Tailwind CSS', 'Zod', 'Embla Carousel', 'Pointer Events'],
		items: [
			{
				title: 'Wello-biz 레거시 UI 스택 정리 (Chakra UI·yup 제거)',
				caseSlug: 'wellobiz-chakra-zod',
				date: '2026.01',
				heading: '공통 디자인 시스템 전환',
				summary:
					'다른 앱과 UI·폼 검증 스택이 달랐던 Wello-biz를 공통 디자인 시스템·Embla·Zod로 통합했습니다. 드래그 인터랙션은 Pointer Events로 직접 구현하고 커스텀 Zod resolver를 작성해 레거시 의존성 5개를 제거했습니다.',
				highlights: ['커스텀 Zod resolver를 작성', '레거시 의존성 5개를 제거'],
			},
		],
	},
	{
		organization: ORGANIZATIONS.SALIN,
		service: 'AI Talker',
		serviceDescription: 'AI 챗봇 플랫폼',
		role: ['사용자 챗봇과 운영 CMS 프론트엔드 개발', 'Next.js 마이그레이션과 고객사별 서버 메타데이터·사이트맵 구현'],
		techStack: ['React', 'Next.js 15', 'TypeScript', 'TanStack Query', 'Zustand', 'Emotion', 'OpenAI Assistants'],
		items: [
			{
				title: 'AI 챗봇 사용자 서비스·운영 CMS 구축',
				caseSlug: 'ai-chatbot-cms',
				date: '2025.01 ~ 2025.08',
				heading: 'AI 챗봇 대화 기능 개발',
				summary:
					'OpenAI Assistants API와 NestJS를 연동해 대화 생성·메시지 전송·스트리밍 응답부터 대화 화면과 텍스트 애니메이션까지 구현했습니다. 역방향 무한스크롤과 스크롤 보정으로 이전 대화를 불러와도 읽던 위치를 유지했습니다.',
				highlights: [
					'대화 생성·메시지 전송·스트리밍 응답부터 대화 화면과 텍스트 애니메이션까지 구현',
					'이전 대화를 불러와도 읽던 위치를 유지',
				],
				links: [
					{
						title: '역방향 무한스크롤',
						url: REVERSE_INFINITE_SCROLL_POST_URL,
					},
				],
			},
			{
				title: 'AI 챗봇 운영 CMS 기능 구현',
				date: '2025.01 ~ 2025.08',
				heading: 'RAG 챗봇 운영 CMS 개발',
				summary:
					'프롬프트·모델 설정과 참조 문서를 관리하는 사업자용 CMS를 개발했습니다. 벡터 스토어·File Search와 방문·대화·사용량·비용 통계 조회 및 무료 플랜의 응답 횟수 기반 광고 노출을 연동했습니다.',
				highlights: [
					'프롬프트·모델 설정과 참조 문서를 관리하는 사업자용 CMS를 개발',
					'사용량·비용 통계 조회 및 무료 플랜의 응답 횟수 기반 광고 노출을 연동',
				],
			},
			{
				title: '고객사별 메타데이터·Open Graph 서버 렌더링',
				date: '2025.01 ~ 2025.08',
				heading: 'Next.js 기반 SSR 전환',
				summary:
					'React CSR 서비스를 Next.js 15 App Router로 전환했습니다. 고객사 코드 기반 라우트와 사이트맵을 구현하고 서버에서 메타데이터·Open Graph를 생성해 CMS 변경을 프론트엔드 재배포 없이 반영했습니다.',
				highlights: ['React CSR 서비스를 Next.js 15 App Router로 전환', '프론트엔드 재배포 없이 반영'],
			},
		],
	},
	{
		organization: ORGANIZATIONS.SALIN,
		service: 'Swing',
		serviceDescription: 'WebGL 가상 오피스 기반 스타트업 업무 지원 플랫폼',
		role: ['서비스 웹과 관리자 CMS 프론트엔드 단독 개발', '공통 보일러플레이트와 CMS UI 패키지 구축'],
		techStack: ['React', 'TypeScript', 'Webpack 5', 'Vite', 'AWS S3'],
		items: [
			{
				title: SWING_PROJECT_TITLE,
				caseSlug: 'swing-frontend',
				date: '2024.01 ~ 2024.07',
				heading: '서비스 웹과 CMS 단독 개발',
				summary:
					'가상 오피스 서비스 Swing의 사용자 웹과 관리자 CMS 프론트엔드를 단독 개발했습니다. 별도 Unity 개발자가 만든 3D 가상 오피스에도 웹 로그인 정보를 쿠키로 공유해 인증되도록 연동했습니다.',
				highlights: ['사용자 웹과 관리자 CMS 프론트엔드를 단독 개발', '웹 로그인 정보를 쿠키로 공유해 인증되도록 연동'],
			},
			{
				title: 'Swing 공통 보일러플레이트·CMS UI 패키지 구축',
				date: '2024.01 ~ 2024.07',
				heading: '보일러플레이트·UI 패키지 구축',
				summary:
					'사용자 웹용 Webpack 5·CMS용 Vite 보일러플레이트와 CMS UI 패키지를 먼저 구축해 사용자 웹과 CMS의 반복 설정과 UI를 같은 기준으로 유지했습니다.',
				highlights: [
					'Webpack 5·CMS용 Vite 보일러플레이트와 CMS UI 패키지를 먼저 구축',
					'반복 설정과 UI를 같은 기준으로 유지',
				],
			},
		],
	},
	{
		organization: ORGANIZATIONS.SALIN,
		service: 'Localo',
		serviceDescription: 'WebGL 아바타 서비스',
		role: ['인수한 WebGL 서비스의 초기 로딩 성능 개선', '3D 뷰와 편집 상태를 역할별 컴포넌트·훅으로 분리'],
		techStack: ['React', 'WebGL', 'Suspense', 'CDN', 'Lighthouse'],
		items: [
			{
				title: '아바타 스튜디오 성능 개선',
				caseSlug: 'avatar-studio-performance',
				date: '2023.10 ~ 2023.12',
				heading: '아바타 초기 로딩 개선',
				summary:
					'인수한 3D 아바타 서비스의 초기 로딩 성능을 개선했습니다. 무거운 3D 뷰를 lazy 로딩과 Suspense 경계로 분리하고 에셋 CDN 경로를 정리해 FCP를 3초 이상에서 400~600ms로 단축했습니다(Lighthouse 측정).',
				highlights: ['3D 뷰를 lazy 로딩과 Suspense 경계로 분리', 'FCP를 3초 이상에서 400~600ms로 단축'],
			},
		],
	},
];

const EDUCATION: Education[] = [{ title: '한국방송통신대학교 컴퓨터학과', period: '2026.03 ~ 재학 중' }];

/** 대외활동: 배운 내용·구현 경험과 수상·기여를 간결하게 싣는다. 링크는 항목 제목 자체에 건다. */
const ACTIVITIES: Activity[] = [
	{
		title: '항해플러스 프론트엔드 6기',
		organization: '',
		period: '2025.07 ~ 2025.09',
		items: [
			'Virtual DOM·React 훅을 직접 구현하며 내부 동작을 학습하고 TDD·성능 최적화를 실습',
			{
				text: '최종 주차 성능 최적화 과제 BP(Best Practice) 선정',
				links: [{ title: 'BP(Best Practice)', url: HANGHAE_BP_PR_URL }],
			},
		],
		detail: [
			'바닐라 JS로 Virtual DOM(JSX 파싱·diff)과 React 훅·메모이제이션을 직접 구현하고, Express 기반 SSR/SSG를 구현하며 프레임워크 내부 동작을 학습했습니다.',
			'TDD 기반 단위·통합 테스트(Vitest + RTL + MSW)와 성능 프로파일링을 반복해 훈련했고, 최종 주차 성능 최적화 과제에서 BP(Best Practice)로 선정됐습니다.',
		],
	},
	{
		title: '오픈소스 컨트리뷰션 아카데미',
		organization: '과학기술정보통신부',
		period: '2023.07 ~ 2024.01',
		items: [
			'과학기술정보통신부 장관상 대상 수상',
			{
				text: 'Argo Workflows UI 개선 3건에 기여',
				links: [
					{
						title: 'Argo Workflows UI 개선 3건',
						url: ARGO_WORKFLOWS_PR_URL,
					},
				],
			},
		],
	},
	{
		title: '멋쟁이사자처럼 프론트엔드 스쿨 3기',
		organization: '멋쟁이사자처럼',
		period: '2022.08 ~ 2023.01',
		items: [
			'프론트엔드 개발 교육 과정 수료, 회고조 팀장으로 매주 학습 회고 진행',
			'Dawn With Me 4인 팀장, 게시판 CRUD·프로필·인증 라우팅 구현',
		],
		detail: [
			'Dawn With Me 4인 팀을 이끌며 프로젝트 구조를 설계하고 게시판 CRUD·프로필·인증 라우팅을 구현했습니다. 별도 회고조의 조장을 맡아 매주 회고 모임을 운영했습니다.',
		],
	},
];

const RESUME: Resume = {
	careers: CAREERS,
	projects: PROJECTS,
	education: EDUCATION,
	activities: ACTIVITIES,
};

export default RESUME;
