// @vitest-environment jsdom

import { render, screen, within } from '@testing-library/react';

import { getCareerDescriptionCareers } from '@/components/career-description/data';
import { INTRO_PARAGRAPH, WORK_PRINCIPLE_TITLE, WORK_PRINCIPLES } from '@/components/resume/Introduce';
import { CAREER_DESCRIPTION_PATH, PORTFOLIO_PATH, RESUME_PATH } from '@/constant';

import CareerPage from '../career/page';
import ArchiveResumePage from './archive/page';
import CareerDescriptionPage, { metadata as careerDescriptionMetadata } from './career/page';
import LatestResumePage from './latest/page';
import ResumePage, { metadata as resumeMetadata } from './page';

it('/resume 은 최신 이력서를 렌더하고 포트폴리오·경력기술서로 연결한다', () => {
	const { container } = render(<ResumePage />);

	// 자기소개는 제목 없이 시작하고, 경력·기술 스택·학력·대외활동은 섹션 제목을 둔다. 프로젝트는 경력 안에 회사별로 붙어 따로 섹션이 없다.
	expect(screen.queryByRole('heading', { name: '자기소개' })).toBeNull();
	expect(screen.getByRole('heading', { name: '기술 스택' })).toBeInTheDocument();
	expect(screen.getByRole('heading', { name: /^경력/ })).toBeInTheDocument();
	expect(screen.queryByRole('heading', { name: '프로젝트' })).toBeNull();
	expect(screen.getByRole('heading', { name: '학력' })).toBeInTheDocument();
	expect(screen.getByRole('heading', { name: '대외활동' })).toBeInTheDocument();
	expect(container.querySelector(`a[href="${PORTFOLIO_PATH}"]`)).not.toBeNull();
	expect(screen.getByRole('link', { name: '경력기술서' })).toHaveAttribute('href', CAREER_DESCRIPTION_PATH);
});

it('/resume 은 환경과 관계없이 통합 레이아웃(경력 → 기술 스택)으로 렌더한다', () => {
	render(<ResumePage />);

	const headings = screen.getAllByRole('heading').map(heading => heading.textContent ?? '');
	const careerIndex = headings.findIndex(text => text.startsWith('경력'));
	const skillIndex = headings.indexOf('기술 스택');
	expect(careerIndex).toBeGreaterThan(-1);
	expect(careerIndex).toBeLessThan(skillIndex);
});

it('/resume 자기소개는 소개 문단 뒤에 일하는 방식을 행동 제목과 설명으로 보여 준다', () => {
	render(<ResumePage />);

	expect(screen.getByTestId('intro-paragraph')).toHaveTextContent(INTRO_PARAGRAPH);
	const section = screen.getByRole('region', { name: WORK_PRINCIPLE_TITLE });
	const items = within(section).getAllByTestId('work-principle');
	expect(items).toHaveLength(WORK_PRINCIPLES.length);
	items.forEach((item, index) => {
		expect(item).toHaveTextContent(WORK_PRINCIPLES[index].heading);
		expect(item).toHaveTextContent(WORK_PRINCIPLES[index].text);
	});
});

it('/resume/career 는 10월 경력기술서 원문의 회사 프로젝트를 문제·기여·결과로 렌더한다', () => {
	const { container } = render(<CareerDescriptionPage />);

	expect(screen.getByTestId('document-label')).toHaveTextContent('경력기술서');
	expect(screen.getByTestId('section-aside')).toHaveTextContent(/^총 \d+년( \d+개월)?$/);
	for (const career of getCareerDescriptionCareers()) {
		const article = screen.getByRole('heading', { level: 4, name: career.organization }).closest('article')!;
		expect(within(article).getByTestId('exit-reason')).toBeInTheDocument();
		for (const group of career.serviceGroups) {
			for (const project of group.projects) {
				const projectArticle = within(article)
					.getByRole('heading', { level: 6, name: project.title })
					.closest('article');
				expect(Array.from(projectArticle?.querySelectorAll('dt') ?? [], label => label.textContent)).toEqual([
					'문제',
					'기여',
					'결과',
				]);
			}
		}
	}
	// 경력기술서는 회사 경력만 싣고, 이력서에 있는 대외활동은 넣지 않는다.
	expect(screen.queryByRole('heading', { name: '대외활동' })).toBeNull();
	// 원문의 빈 줄은 문단으로 나뉘어 그대로 노출되지 않는다.
	expect(container.textContent).not.toContain('\n\n');
	expect(screen.getByRole('link', { name: '이력서' })).toHaveAttribute('href', RESUME_PATH);
	expect(screen.getByRole('link', { name: '포트폴리오' })).toHaveAttribute('href', PORTFOLIO_PATH);
});

it('옛 10월 이력서 주소는 경력기술서로 넘긴다', () => {
	expect(ArchiveResumePage).toThrow(
		expect.objectContaining({ digest: `NEXT_REDIRECT;replace;${CAREER_DESCRIPTION_PATH};307;` }),
	);
});

it('옛 최신 이력서 주소는 /resume 으로 넘긴다', () => {
	expect(LatestResumePage).toThrow(expect.objectContaining({ digest: 'NEXT_REDIRECT;replace;/resume;307;' }));
});

it('프로덕션에서 /career를 이력서로 연결한다', () => {
	vi.stubEnv('NODE_ENV', 'production');

	expect(CareerPage).toThrow(expect.objectContaining({ digest: 'NEXT_REDIRECT;replace;/resume;307;' }));
	vi.unstubAllEnvs();
});

it('이력서와 경력기술서의 noindex 설정을 유지한다', () => {
	for (const metadata of [resumeMetadata, careerDescriptionMetadata]) {
		expect(metadata.robots).toMatchObject({ index: false, follow: false });
	}
});
