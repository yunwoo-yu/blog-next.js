import { describe, expect, it } from 'vitest';

import type { ServiceGroup } from '@/portfolio/career-detail';

import { sortServiceGroups } from './sort';

const group = (service: string, dates: (string | undefined)[]): ServiceGroup => ({
	service,
	serviceDescription: '',
	projects: dates.map((date, index) => ({ title: `${service}-${index}`, date, details: [] })),
});

describe('경력기술서 정렬', () => {
	it('서비스 안의 프로젝트를 종료일 → 시작일 순으로 최신부터 정렬한다', () => {
		const [sorted] = sortServiceGroups([group('A', ['2025.12 ~ 2026.01', '2026.04', '2026.02 ~ 2026.05', undefined])]);

		expect(sorted.projects.map(project => project.date)).toEqual([
			'2026.02 ~ 2026.05',
			'2026.04',
			'2025.12 ~ 2026.01',
			undefined,
		]);
	});

	it('서비스는 가장 최신 프로젝트 기준으로 정렬하고, 같으면 작성 순서를 지킨다', () => {
		const sorted = sortServiceGroups([
			group('old', ['2026.01']),
			group('new', ['2025.12 ~ 2026.01', '2026.03']),
			group('same', ['2026.01']),
		]);

		expect(sorted.map(item => item.service)).toEqual(['new', 'old', 'same']);
	});
});
