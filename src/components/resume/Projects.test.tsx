// @vitest-environment jsdom

import { render, screen, within } from '@testing-library/react';

import RESUME from '@/constant/resume';

import Projects from './Projects';

type Project = (typeof RESUME.projects)[number];

const getSection = (project: Project) =>
	within(screen.getByRole('region', { name: project.organization }))
		.getByRole('heading', { level: 5, name: project.service })
		.closest('section')!;

describe('프로젝트', () => {
	it('회사명을 소제목으로 한 번씩 표시하고 소속 서비스를 그 아래에 묶는다', () => {
		render(<Projects />);

		const companies = screen.getAllByRole('heading', { level: 4 });
		expect(companies.map(heading => heading.textContent)).toEqual(RESUME.careers.map(career => career.organization));
		for (const career of RESUME.careers) {
			const group = screen.getByRole('region', { name: career.organization });
			const services = RESUME.projects.filter(project => project.organization === career.organization);
			expect(
				within(group)
					.getAllByRole('heading', { level: 5 })
					.map(heading => heading.textContent),
			).toEqual(services.map(project => project.service));
		}
		expect(screen.queryAllByTestId('project-company')).toHaveLength(0);
	});

	it('회사 순서대로 서비스 이름을 제목으로 나열한다', () => {
		render(<Projects />);

		const titles = screen.getAllByRole('heading', { level: 5 }).map(heading => heading.textContent);
		const expected = RESUME.careers.flatMap(career =>
			RESUME.projects.filter(project => project.organization === career.organization).map(project => project.service),
		);

		expect(titles).toEqual(expected);
	});

	it('각 서비스 제목 아래에 그 서비스에서 한 일을 따로 모은다', () => {
		render(<Projects />);

		for (const project of RESUME.projects) {
			const rows = within(getSection(project)).getAllByTestId('work-item');

			expect(rows, project.service).toHaveLength(project.items.length);
			project.items.forEach((item, index) => {
				expect(rows[index].textContent).toContain(item.summary);
				expect(rows[index].textContent).not.toContain(item.date);
			});
		}
	});

	it('각 항목 맨 앞에 굵은 소제목을 두고 요약은 그대로 읽힌다', () => {
		render(<Projects />);

		for (const project of RESUME.projects) {
			const rows = within(getSection(project)).getAllByTestId('work-item');

			project.items.forEach((item, index) => {
				const first = rows[index].firstElementChild;

				expect(first?.tagName, item.title).toBe('STRONG');
				expect(first?.textContent, item.title).toBe(item.heading);
				expect(first, item.title).toHaveClass('font-bold');
			});
		}
	});

	it('서비스 설명을 보여 주고 별도의 기술 목록은 표시하지 않는다', () => {
		render(<Projects />);

		for (const project of RESUME.projects) {
			const section = getSection(project);

			if (project.serviceDescription) expect(section.textContent).toContain(project.serviceDescription);
			expect(section.textContent).not.toContain(project.techStack.join(', '));
		}
	});

	it('항목에 포트폴리오 상세 링크와 화살표를 달지 않는다', () => {
		render(<Projects />);

		expect(screen.queryAllByRole('link', { name: /포트폴리오 상세/ })).toHaveLength(0);
		expect(document.body.textContent).not.toMatch(/상세 →|→/);
	});

	it('항목의 외부 링크를 함께 보여 준다', () => {
		render(<Projects />);

		const links = RESUME.projects.flatMap(project => project.items.flatMap(item => item.links ?? []));

		expect(links.length).toBeGreaterThan(0);
		for (const link of links) {
			expect(screen.getByRole('link', { name: link.title })).toHaveAttribute('href', link.url);
		}
		expect(document.body.textContent).not.toMatch(/\[[^\]]+\]/);
	});
});
