// @vitest-environment jsdom

import { render, screen, within } from '@testing-library/react';

import RESUME from '@/constant/resume';

import Activities from './Activities';

describe('대외활동', () => {
	it('활동명과 기간을 보여 준다', () => {
		render(<Activities />);

		for (const activity of RESUME.activities) {
			const article = screen.getByRole('heading', { level: 4, name: activity.title }).closest('article')!;

			expect(article.textContent).toContain(activity.period);
		}
	});

	it('활동마다 학습·구현 경험과 수상·기여·역할을 짧은 불릿으로 적는다', () => {
		render(<Activities />);

		expect(screen.queryAllByRole('listitem').map(item => item.textContent)).toEqual([
			'Virtual DOM·React 훅을 직접 구현하며 내부 동작을 학습하고 TDD·성능 최적화를 실습',
			'최종 주차 성능 최적화 과제 BP(Best Practice) 선정',
			'과학기술정보통신부 장관상 대상 수상',
			'Argo Workflows UI 개선 3건에 기여',
			'프론트엔드 개발 교육 과정 수료, 회고조 팀장으로 매주 학습 회고 진행',
			'Dawn With Me 4인 팀장, 게시판 CRUD·프로필·인증 라우팅 구현',
		]);
	});

	it('항해플러스 BP와 오픈소스 기여는 각각 실제 PR 링크로 걸고 PDF에서도 링크로 보인다', () => {
		render(<Activities />);

		const link = screen.getByRole('link', { name: 'Argo Workflows UI 개선 3건' });

		expect(link).toHaveAttribute('href', expect.stringContaining('is%3Amerged+involves%3Ayunwoo-yu'));
		expect(link.className).toContain('underline');
		expect(link.className).toContain('print:!underline');

		const bpLink = screen.getByRole('link', { name: 'BP(Best Practice)' });

		expect(bpLink).toHaveAttribute('href', 'https://github.com/hanghae-plus/front_6th_chapter4-2/pull/24');

		for (const anchor of screen.getAllByRole('link')) {
			expect(anchor.className).toContain('underline');
			expect(anchor.className).toContain('print:!underline');
		}

		expect(screen.getAllByRole('link')).toHaveLength(2);
	});

	it('멋쟁이사자처럼은 교육 과정과 회고 운영 및 프로젝트 역할을 보여 준다', () => {
		render(<Activities />);

		const article = screen
			.getByRole('heading', { level: 4, name: /멋쟁이사자처럼 프론트엔드 스쿨/ })
			.closest('article')!;

		expect(
			within(article)
				.getAllByRole('listitem')
				.map(item => item.textContent),
		).toEqual([
			'프론트엔드 개발 교육 과정 수료, 회고조 팀장으로 매주 학습 회고 진행',
			'Dawn With Me 4인 팀장, 게시판 CRUD·프로필·인증 라우팅 구현',
		]);
	});
});
