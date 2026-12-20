// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';

import RESUME from '@/constant/resume';

import ResumeDocument from './ResumeDocument';

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const headingOrder = () =>
	screen
		.getAllByRole('heading', { level: 3 })
		// 제목 옆 보조 정보(총 경력 등)는 빼고 제목 글자만 비교한다.
		.map(heading => (heading.querySelector('span') ?? heading).textContent?.trim() ?? '');

describe('이력서 문서 (경력·프로젝트 통합)', () => {
	it('경력을 기술 스택보다 먼저 보여 줘 첫 쪽에서 회사와 성과가 읽히게 한다', () => {
		render(<ResumeDocument integrated />);

		const order = headingOrder();
		expect(order.indexOf('경력')).toBeGreaterThan(-1);
		expect(order.indexOf('경력')).toBeLessThan(order.indexOf('기술 스택'));
	});

	it('항목 소제목을 본문과 다른 줄에 세우고 가운뎃점으로 잇지 않는다', () => {
		render(<ResumeDocument integrated />);

		const items = screen.getAllByTestId('work-item');
		expect(items.length).toBeGreaterThan(0);
		items.forEach(item => {
			const heading = item.querySelector('strong');
			expect(heading).not.toBeNull();
			expect(heading?.className).toContain('block');
			expect(item.textContent).not.toContain('\u00a0· ');
		});
	});

	it('서비스 제목은 무슨 서비스인지 설명을 먼저, 서비스 이름을 뒤에 적는다', () => {
		render(<ResumeDocument integrated />);

		for (const project of RESUME.projects) {
			const title = screen.getByRole('heading', { level: 5, name: new RegExp(`${escapeRegExp(project.service)}$`) });
			if (project.serviceDescription) {
				expect(title.textContent?.startsWith(project.serviceDescription)).toBe(true);
			}
			expect(title.textContent).not.toContain(`${project.organization} · `);
		}
	});

	it('사이트가 있는 서비스는 서비스 이름을 사이트 링크로 건다', () => {
		render(<ResumeDocument integrated />);

		for (const project of RESUME.projects.filter(project => project.serviceUrl)) {
			expect(screen.getByRole('link', { name: project.service })).toHaveAttribute('href', project.serviceUrl);
		}
	});

	it('경력 머리줄의 회사명을 밑줄 친 링크로 회사 사이트에 연결한다', () => {
		render(<ResumeDocument integrated />);

		const companies = [
			['웰로', 'https://www.welfarehello.com/'],
			['살린', 'https://143ai.ai'],
		];
		for (const [name, href] of companies) {
			const link = screen.getByRole('link', { name });
			expect(link).toHaveAttribute('href', href);
			expect(link.className).toContain('underline');
			expect(link.closest('h4')).not.toBeNull();
		}
	});

	it('회사 로고는 축소본이 아닌 원본 이미지를 써 인쇄에서 깨지지 않는다', () => {
		const { container } = render(<ResumeDocument integrated />);

		const logos = container.querySelectorAll('article h4 img');
		expect(logos.length).toBe(2);
		for (const logo of logos) {
			expect(logo.getAttribute('src')).not.toContain('/_next/image');
			expect(logo.getAttribute('srcset')).toBeNull();
		}
	});

	it('통합하지 않은 이력서는 기존 순서(기술 스택 → 경력 → 프로젝트)를 지킨다', () => {
		render(<ResumeDocument />);

		const order = headingOrder();
		expect(order.indexOf('기술 스택')).toBeLessThan(order.indexOf('경력'));
		expect(order.indexOf('경력')).toBeLessThan(order.indexOf('프로젝트'));
	});
});
