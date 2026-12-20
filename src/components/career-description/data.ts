import RESUME, { type Activity, formatMonths, getCareerMonths } from '@/constant/resume';
import type { DetailCareer } from '@/portfolio/career-detail';

import { CAREER_DESCRIPTION_ACTIVITIES, CAREER_DESCRIPTION_CAREERS } from './career-content';

/**
 * 경력기술서의 경력. 본문은 10월 이력서의 간결한 문제·기여·결과 원문(career-content.ts)을 쓰고,
 * 퇴사 사유만 이력서(RESUME.careers)에서 가져온다. 포트폴리오 상세 원문(CAREER_DETAIL)은 쓰지 않는다.
 */
export const getCareerDescriptionCareers = (): DetailCareer[] =>
	CAREER_DESCRIPTION_CAREERS.map(career => ({
		...career,
		exitReason: RESUME.careers.find(item => item.organization === career.organization)?.exitReason,
	}));

/** 모든 경력의 개월 수를 더한 총 경력. 경력 사이의 공백은 세지 않는다. */
export const getTotalCareer = () =>
	formatMonths(RESUME.careers.reduce((sum, career) => sum + getCareerMonths(career), 0));

/** 대외활동은 10월 이력서의 활동 내용을 그대로 싣는다. */
export const getCareerDescriptionActivities = (): Activity[] => CAREER_DESCRIPTION_ACTIVITIES;
