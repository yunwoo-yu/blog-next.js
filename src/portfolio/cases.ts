import type { ResumeLinkProps } from '@/components/resume/ResumeLink';
import { ORGANIZATIONS } from '@/constant/organizations';
import { SWING_PROJECT_TITLE, WELLO_MARKET_PROJECT_TITLE } from '@/constant/resume';
import { CAREER_DETAIL, getCareerProjects, type Project } from './career-detail';
import { buildCasePath } from './links';

/** 이력서 프로젝트 문단 순서(문제·기여·결과)와 같은 라벨. */
export const CASE_STAGE_LABELS = ['문제', '기여', '결과'] as const;

export type CaseStageLabel = (typeof CASE_STAGE_LABELS)[number];

export interface CaseStage {
	id: 'problem' | 'contribution' | 'result';
	label: CaseStageLabel;
	heading?: string;
	text: string;
	highlights: string[];
	links: ResumeLinkProps[];
}

/** 이력서 프로젝트를 가리키는 키. 사실(기간·문제·기여·결과)은 이 키로 이력서에서 가져온다. */
interface ResumeRef {
	organization: string;
	service: string;
	project: string;
}

/** 손으로 작성하는 부분. 큐레이션 문구만 두고 사실 자료는 resume.ts 에서 파생한다. */
interface PortfolioCaseSource {
	slug: string;
	title: string;
	/** 목록 카드와 메타 설명에 쓰는 한두 문장. 이력서 본문에 있는 사실만 요약한다. */
	summary: string;
	/** 각 키워드는 해당 프로젝트 이력서 본문에 그대로 들어 있어야 한다(테스트로 보장). */
	keywords: string[];
	resumeRef: ResumeRef;
}

/** 화면과 인쇄가 함께 쓰는 사례의 공통 모양. 이력서에서 파생한 사례와 개인 프로젝트 사례가 같은 모양을 쓴다. */
export interface PortfolioCase {
	slug: string;
	title: string;
	/** 목록 카드와 메타 설명에 쓰는 한두 문장. */
	summary: string;
	/** 메타·검색에 쓰는 키워드. */
	keywords: string[];
	organization: string;
	position: string;
	service: string;
	serviceUrl?: string;
	serviceDescription?: string;
	period?: string;
	stages: CaseStage[];
}

/** 이력서 원문에서 파생한 사례. 이력서 프로젝트를 가리키는 키(resumeRef)를 함께 가진다. */
export interface ResumePortfolioCase extends PortfolioCase {
	resumeRef: ResumeRef;
}

const STAGE_IDS: CaseStage['id'][] = ['problem', 'contribution', 'result'];

const CASE_SOURCES: PortfolioCaseSource[] = [
	{
		slug: 'wellomarket-checkout',
		title: WELLO_MARKET_PROJECT_TITLE,
		summary:
			'결제·배송 고객 흐름과 운영 어드민의 입점업체 관리·반품 화면을 구축했습니다. 개발 환경에서 주문 상태를 바꿔 고객 화면을 반복 검증했습니다.',
		keywords: ['결제', '웰포인트', '배송조회', '주문 상태'],
		resumeRef: {
			organization: ORGANIZATIONS.WELLO,
			service: 'Wello',
			project: WELLO_MARKET_PROJECT_TITLE,
		},
	},
	{
		slug: 'wello-responsive-search',
		title: 'Wello PC 웹 개편: 6개 분야 통합검색 구축',
		summary:
			'여러 메뉴에 흩어진 콘텐츠를 6개 분야 통합검색으로 모으고, PC 검색 화면은 600px 본문 양옆에 필터와 보조 영역을 배치했습니다. 검색 조건을 URL에 담아 링크를 공유하거나 새로고침해도 같은 조건으로 볼 수 있게 했습니다.',
		keywords: ['6개 분야', '통합검색', 'URL', 'GA4'],
		resumeRef: {
			organization: ORGANIZATIONS.WELLO,
			service: 'Wello',
			project: 'Wello PC 웹 개편: 6개 분야 통합검색 구축',
		},
	},
	{
		slug: 'donation-duplicate-guard',
		title: '고향사랑기부 외부 납부 확인 및 중복 기부 재확인',
		summary:
			'외부 납부에서 돌아오면 완료 여부를 조회하고, 재기부 전에는 미완료 기부의 처리 요청이 끝난 뒤 최신 완료 이력을 조회해 계속할지 고르게 했고, 중복 기부 관련 CS 재문의는 약 70% 줄었습니다.',
		keywords: ['확인 버튼', '납부 번호', '웹뷰', 'CS 재문의'],
		resumeRef: {
			organization: ORGANIZATIONS.WELLO,
			service: 'Wello',
			project: '고향사랑기부 외부 납부 확인 및 중복 기부 재확인',
		},
	},
	{
		slug: 'mydata-integration',
		title: '의료·통신 마이데이터 연동 및 연결 관리 구축',
		summary:
			'의료·통신 기관마다 달랐던 절차를 본인인증부터 동의·전송·철회·이력 확인까지 이어지는 화면으로 만들고, 외부 인증을 다녀와도 진행 단계를 이어가게 했습니다.',
		keywords: ['본인인증 SDK', '세션 스토리지', '일괄 철회', '전송 이력'],
		resumeRef: {
			organization: ORGANIZATIONS.WELLO,
			service: 'Wello',
			project: '의료·통신 마이데이터 연동 및 연결 관리 구축',
		},
	},
	{
		slug: 'wellobiz-chakra-zod',
		title: 'Wello-biz 레거시 UI 스택 정리 (Chakra UI·yup 제거)',
		summary:
			'앱마다 달랐던 화면 구성·입력값 검증 도구를 공통 기준으로 바꿨습니다. 빠르게 끌면 놓치던 패널 크기 조절과 입력 칸의 오류 표시, 제출할 때 값이 빠지는 문제도 고쳤습니다.',
		keywords: ['Chakra UI', 'yup', 'Embla Carousel', 'Zod'],
		resumeRef: {
			organization: ORGANIZATIONS.WELLO,
			service: 'Wello-biz',
			project: 'Wello-biz 레거시 UI 스택 정리 (Chakra UI·yup 제거)',
		},
	},
	{
		slug: 'admin-session-refresh',
		title: 'Next.js·Vue 통합 어드민 토큰 자동 갱신',
		summary:
			'웰로·웰로비즈 어드민을 함께 열면 한쪽이 로그아웃되던 문제를 고쳤습니다. 401이 오면 토큰을 갱신해 다시 요청하고 같은 탭의 동시 요청은 진행 중인 갱신을 함께 기다리게 했으며, 쿠키는 접속 도메인별로 분리했습니다.',
		keywords: ['401', '갱신', '쿠키', '접속 호스트 단위'],
		resumeRef: {
			organization: ORGANIZATIONS.WELLO,
			service: 'Wello 통합 어드민',
			project: 'Next.js·Vue 통합 어드민 토큰 자동 갱신',
		},
	},
	{
		slug: 'ai-chatbot-cms',
		title: 'AI 챗봇 사용자 서비스·운영 CMS 구축',
		summary:
			'AI 챗봇 대화 기능과 프롬프트·모델 설정 및 참조 문서를 관리하는 RAG 운영 CMS에 사용량·비용 통계 조회와 광고 노출을 연동했습니다. Next.js 전환과 고객사별 메타데이터·Open Graph·사이트맵을 구현하고 CMS의 OG 변경은 재배포 없이 반영되게 했습니다.',
		keywords: ['OpenAI Assistants', '스크롤 위치', 'CMS', '벡터 스토어'],
		resumeRef: {
			organization: ORGANIZATIONS.SALIN,
			service: 'AI Talker',
			project: 'AI 챗봇 사용자 서비스·운영 CMS 구축',
		},
	},
	{
		slug: 'swing-frontend',
		title: `Swing ${SWING_PROJECT_TITLE}`,
		summary:
			'사용자 웹과 관리자 CMS 프론트엔드를 단독 개발했습니다. 계약 수정 때 첨부파일이 사라지던 문제를 고치고, 웹 로그인을 3D 가상 오피스 진입에 연결했습니다. Unity 개발은 담당하지 않았습니다.',
		keywords: ['Webpack 5', 'Vite', 'S3'],
		resumeRef: {
			organization: ORGANIZATIONS.SALIN,
			service: 'Swing',
			project: SWING_PROJECT_TITLE,
		},
	},
	{
		slug: 'avatar-studio-performance',
		title: '아바타 스튜디오 성능 개선',
		summary:
			'인수한 3D 아바타 서비스의 무거운 3D 뷰를 lazy 로딩과 Suspense 경계로 분리하고 에셋을 S3·CDN에서 불러오게 해, FCP를 3초 이상에서 400~600ms로 단축했습니다(Lighthouse 측정).',
		keywords: ['WebGL', 'lazy', 'Suspense', 'CDN', 'Lighthouse', 'FCP'],
		resumeRef: { organization: ORGANIZATIONS.SALIN, service: 'Localo', project: '아바타 스튜디오 성능 개선' },
	},
];

/** 포트폴리오 상세 원문(career-detail.ts)에서 참조한 프로젝트를 찾는다. 이름이 바뀌어 못 찾으면 조용히 비우지 않고 던진다. */
export const findResumeProject = ({ organization, service, project }: ResumeRef) => {
	const career = CAREER_DETAIL.find(item => item.organization === organization);
	const group = career?.serviceGroups.find(item => item.service === service);
	const found: Project | undefined = group?.projects.find(item => item.title === project);

	if (!career || !group || !found) {
		throw new Error(
			`포트폴리오가 참조한 이력서 프로젝트를 찾을 수 없습니다: ${organization} / ${service} / ${project}`,
		);
	}

	return { career, group, project: found };
};

const resolveCase = (source: PortfolioCaseSource): ResumePortfolioCase => {
	const { career, group, project } = findResumeProject(source.resumeRef);

	return {
		...source,
		// exitReason 같은 민감 항목은 의도적으로 가져오지 않는다.
		organization: career.organization,
		position: career.position,
		service: group.service,
		serviceUrl: group.serviceUrl,
		serviceDescription: group.serviceDescription,
		period: project.date,
		stages: project.details.map((detail, index) => ({
			id: STAGE_IDS[index] ?? 'result',
			label: CASE_STAGE_LABELS[index] ?? '결과',
			text: detail.title,
			highlights: detail.highlights,
			links: detail.links ?? [],
		})),
	};
};

/** 대표로 앞세우는 사례. 목록·이전/다음 순서에서 이 둘이 경력 순서보다 먼저 온다. */
export const CASE_PRIORITY = ['admin-session-refresh', 'donation-duplicate-guard'] as const;

const getPriorityRank = ({ slug }: PortfolioCaseSource) => {
	const index = CASE_PRIORITY.indexOf(slug as (typeof CASE_PRIORITY)[number]);

	return index === -1 ? CASE_PRIORITY.length : index;
};

/** 경력 순서(CAREER_DETAIL) → 경력 안에서는 프로젝트 최신순. 앞세우는 사례(CASE_PRIORITY)가 먼저 오고, 사례 배열의 순서가 곧 목록·이전/다음 순서다. */
const getCaseOrder = ({ resumeRef: { organization, service, project } }: PortfolioCaseSource) => {
	const careerIndex = CAREER_DETAIL.findIndex(career => career.organization === organization);
	const projectIndex = getCareerProjects(CAREER_DETAIL[careerIndex]).findIndex(
		item => item.service === service && item.project.title === project,
	);

	return careerIndex * 1000 + projectIndex;
};

export const PORTFOLIO_CASES: ResumePortfolioCase[] = [...CASE_SOURCES]
	.sort((a, b) => getPriorityRank(a) - getPriorityRank(b) || getCaseOrder(a) - getCaseOrder(b))
	.map(resolveCase);

export const getPortfolioCase = (slug: string) => PORTFOLIO_CASES.find(item => item.slug === slug);

export { buildCasePath };

export const getAdjacentCases = (slug: string) => {
	const index = PORTFOLIO_CASES.findIndex(item => item.slug === slug);

	if (index === -1) return { prev: undefined, next: undefined };

	return { prev: PORTFOLIO_CASES[index - 1], next: PORTFOLIO_CASES[index + 1] };
};
