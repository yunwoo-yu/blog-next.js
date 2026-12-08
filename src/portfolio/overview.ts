import type { ResumeLinkProps } from '@/components/resume/ResumeLink';
import { META_AUTHOR_NAME } from '@/constant';
import RESUME, { getCareerPeriod } from '@/constant/resume';

import { PORTFOLIO_CASES } from './cases';

export { PORTFOLIO_LINKS, type PortfolioLink } from './links';

export const PORTFOLIO_TITLE = `${META_AUTHOR_NAME} 포트폴리오`;
export const PORTFOLIO_DESCRIPTION = `프론트엔드 개발자 ${META_AUTHOR_NAME}의 포트폴리오. 결제·통합검색·마이데이터·폼 검증 전환·어드민 토큰 갱신·AI 챗봇·WebGL 성능 개선 등 웰로와 살린의 ${RESUME.projects.length}개 서비스에서 풀어 온 ${PORTFOLIO_CASES.length}가지 문제를 문제, 해결, 결과 순서로 정리했습니다.`;

export interface PortfolioKeyResult {
	/** 크게 보이는 결과. 해당 사례의 이력서 원문(career-detail.ts)에 그대로 있어야 한다. */
	value: string;
	/** 수치 아래 회색 설명. 원문에 있는 사실만 줄여 쓴다. */
	label: string;
	/** 수치가 나온 사례 */
	slug: string;
	/** 카드 위 짧은 분류 */
	tag: string;
}

/** 첫 화면에서 강조하는 사례별 결과. */
export const PORTFOLIO_KEY_RESULTS: PortfolioKeyResult[] = [
	{
		value: '약 20%',
		label: '데스크톱 평균 참여 시간 증가 · GA4, PC 웹 개편 전후 2주 비교',
		slug: 'wello-responsive-search',
		tag: '통합검색',
	},
	{
		value: '400~600ms',
		label: '아바타 FCP, 기존 3초 이상 (Lighthouse)',
		slug: 'avatar-studio-performance',
		tag: '성능',
	},
	{
		value: '약 70%',
		label: '중복 기부 관련 CS 재문의 감소 · CS 담당자 확인',
		slug: 'donation-duplicate-guard',
		tag: '기부',
	},
];

/** 경력 요약. exitReason 은 공개 포트폴리오에 싣지 않으므로 가져오지 않는다. */
export const getPortfolioExperience = () =>
	RESUME.careers.map(career => {
		const { text, duration } = getCareerPeriod(career);

		return {
			organization: career.organization,
			position: career.position,
			period: duration ? `${text} (${duration})` : text,
			description: career.description,
			techStack: career.techStack,
		};
	});

const toActivityItem = (item: string | { text: string; links?: ResumeLinkProps[] }) =>
	typeof item === 'string' ? { text: item, links: [] } : { text: item.text, links: item.links ?? [] };

/** 활동·교육. 이력서에서 파생한다. awards 는 이력서에 싣는 수상·선정 항목이다. */
export const getPortfolioActivities = () =>
	RESUME.activities.map(activity => ({
		title: activity.title,
		organization: activity.organization,
		period: activity.period,
		awards: activity.items.map(toActivityItem),
		items: (activity.detail ?? activity.items).map(item =>
			typeof item === 'string' ? { text: item, links: [] } : { text: item.text, links: item.links ?? [] },
		),
	}));
