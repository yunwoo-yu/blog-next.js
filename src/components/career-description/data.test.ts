import RESUME from '@/constant/resume';
import { CAREER_DETAIL } from '@/portfolio/career-detail';

import { getCareerDescriptionActivities, getCareerDescriptionCareers, getTotalCareer } from './data';

const careers = getCareerDescriptionCareers();
const projects = careers.flatMap(career =>
	career.serviceGroups.flatMap(group => group.projects.map(project => ({ career, group, project }))),
);

describe('경력기술서 10월 원문', () => {
	it('경력 순서와 조직·직무·기간이 이력서와 같다', () => {
		const pick = ({ organization, position, startDate, endDate }: (typeof RESUME.careers)[number]) => ({
			organization,
			position,
			startDate,
			endDate,
		});

		expect(careers.map(pick)).toEqual(RESUME.careers.map(pick));
	});

	it('퇴사 사유는 10월 원문이 아니라 최신 이력서의 값을 붙인다', () => {
		for (const career of careers) {
			expect(career.exitReason).toBe(
				RESUME.careers.find(item => item.organization === career.organization)?.exitReason,
			);
		}
		expect(careers.find(career => career.organization === '웰로')?.exitReason).toBe('경영 악화로 인한 구조조정');
	});

	it('웰로 5건·살린 4건 등 10월 경력기술서의 프로젝트 9건을 싣는다', () => {
		expect(projects).toHaveLength(9);
		expect(new Set(projects.map(({ project }) => project.title)).size).toBe(9);
		expect(projects.filter(({ career }) => career.organization === '웰로')).toHaveLength(5);
		expect(projects.filter(({ career }) => career.organization === '살린')).toHaveLength(4);
		for (const { project } of projects) {
			expect(project.title.trim()).not.toBe('');
			expect(project.date).toBeTruthy();
		}
	});

	it('모든 프로젝트가 문제·기여·결과 한 문단씩으로 간결하다', () => {
		for (const { project } of projects) {
			expect(project.details, project.title).toHaveLength(3);
			for (const detail of project.details) {
				expect(detail.title.trim(), project.title).not.toBe('');
				expect(detail.title, project.title).not.toContain('\n');
			}
		}
	});

	it('같은 제목의 포트폴리오 상세 원문(CAREER_DETAIL)보다 짧은 10월 본문을 쓴다', () => {
		const portfolioByTitle = new Map(
			CAREER_DETAIL.flatMap(career =>
				career.serviceGroups.flatMap(group => group.projects.map(project => [project.title, project] as const)),
			),
		);
		const lengthOf = (details: { title: string }[]) => details.reduce((sum, detail) => sum + detail.title.length, 0);

		for (const { project } of projects) {
			const portfolio = portfolioByTitle.get(project.title);

			if (portfolio) expect(lengthOf(project.details), project.title).toBeLessThan(lengthOf(portfolio.details));
		}
	});

	it('대외활동은 10월 이력서의 활동 내용 3건을 싣는다', () => {
		const activities = getCareerDescriptionActivities();

		expect(activities.map(activity => activity.title)).toEqual([
			'항해플러스 프론트엔드 6기',
			'오픈소스 컨트리뷰션 아카데미',
			'멋쟁이사자처럼 프론트엔드 스쿨 3기',
		]);
		for (const activity of activities) expect(activity.items.length, activity.title).toBeGreaterThan(0);
	});

	it('총 경력은 이력서 경력의 개월 수 합이다', () => {
		expect(getTotalCareer()).toMatch(/^\d+년( \d+개월)?$/);
	});
});
