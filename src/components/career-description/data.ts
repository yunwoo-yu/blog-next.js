import RESUME, { type Activity, formatMonths, getCareerMonths } from '@/constant/resume';
import { CAREER_DETAIL, type DetailCareer } from '@/portfolio/career-detail';

/**
 * 경력기술서의 경력. 본문은 포트폴리오 원문(CAREER_DETAIL)을 그대로 쓰고,
 * 포트폴리오에 싣지 않는 퇴사 사유만 이력서(RESUME.careers)에서 가져온다.
 */
export const getCareerDescriptionCareers = (): DetailCareer[] =>
	CAREER_DETAIL.map(career => ({
		...career,
		exitReason: RESUME.careers.find(item => item.organization === career.organization)?.exitReason,
	}));

/** 모든 경력의 개월 수를 더한 총 경력. 경력 사이의 공백은 세지 않는다. */
export const getTotalCareer = () =>
	formatMonths(RESUME.careers.reduce((sum, career) => sum + getCareerMonths(career), 0));

/** 대외활동은 이력서의 수상 요약 대신 활동 내용(detail)을 싣는다. detail 이 없으면 이력서 항목을 쓴다. */
export const getCareerDescriptionActivities = (): Activity[] =>
	RESUME.activities.map(activity => ({ ...activity, items: activity.detail ?? activity.items }));
