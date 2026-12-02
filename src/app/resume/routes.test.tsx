// @vitest-environment jsdom

import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';

import { PORTFOLIO_PATH, RESUME_LATEST_PATH, RESUME_PATH } from '@/constant';

import CareerPage from '../career/page';
import LatestResumePage, { metadata as latestMetadata } from './latest/page';
import ResumePage, { metadata as resumeMetadata } from './page';

vi.mock('node:fs/promises', () => {
	const readFile = vi.fn();
	return { default: { readFile }, readFile };
});

const october = {
	introduction: ['이전 이력서의 편집된 내용'],
	careers: [
		{
			organization: '회사 이름',
			position: '개발자',
			description: '담당한 업무',
			techStack: ['TypeScript'],
			serviceGroups: [
				{
					service: '서비스 이름',
					serviceDescription: '서비스 설명',
					projects: [
						{
							title: '프로젝트 이름',
							date: '2026.01',
							details: [
								{ title: '문제 설명', highlights: [] },
								{ title: '기여 설명', highlights: ['기여'] },
								{ title: '결과 설명', highlights: [] },
							],
						},
					],
				},
			],
		},
	],
	activities: [],
};

beforeEach(() => {
	vi.stubEnv('BLOG_NEXT_LOCAL_RESUME', '1');
	vi.mocked(readFile).mockResolvedValue(JSON.stringify(october));
});

afterEach(() => {
	vi.unstubAllEnvs();
	vi.resetAllMocks();
});

it('/resume 은 저장소의 10월 이력서 JSON을 회사·서비스·프로젝트 상세 순서로 렌더한다', async () => {
	vi.stubEnv('NODE_ENV', 'production');
	const { container } = render(await ResumePage());

	expect(readFile).toHaveBeenCalledWith(join(process.cwd(), 'data', 'resume-2026-10-15.json'), 'utf8');
	expect(screen.getByText('이전 이력서의 편집된 내용')).toBeInTheDocument();
	expect(screen.getByRole('heading', { name: '자기소개' })).toHaveClass('after:bg-violet-200');
	expect(screen.getByRole('heading', { level: 4, name: '회사 이름' }).closest('article')).toHaveClass('border-l');
	expect(screen.getByRole('heading', { level: 5, name: '서비스 이름' })).toBeInTheDocument();
	const project = screen.getByRole('heading', { level: 6, name: '프로젝트 이름' }).closest('article');
	expect(Array.from(project?.querySelectorAll('dt') ?? [], label => label.textContent)).toEqual([
		'문제',
		'기여',
		'결과',
	]);
	expect(project?.querySelector('strong')).toHaveTextContent('기여');
	expect(container.querySelector(`a[href="${RESUME_LATEST_PATH}"]`)).toBeNull();
	expect(container.querySelector(`a[href="${PORTFOLIO_PATH}"]`)).toBeNull();
});

it('공개 빌드에서는 최신 이력서를 404 로 막는다', () => {
	vi.stubEnv('NODE_ENV', 'production');

	expect(() => LatestResumePage()).toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
});

it('로컬 실행 옵션이 꺼져 있으면 개발 환경에서도 최신 이력서와 링크를 숨긴다', async () => {
	vi.stubEnv('NODE_ENV', 'development');
	vi.stubEnv('BLOG_NEXT_LOCAL_RESUME', undefined);

	expect(() => LatestResumePage()).toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
	render(await ResumePage());
	expect(screen.queryByRole('link', { name: '최신 이력서(로컬)' })).not.toBeInTheDocument();
});

it('로컬 미리보기에서 /resume 은 최신 이력서·포트폴리오 링크를, 최신 이력서는 공개 이력서 링크를 보여 준다', async () => {
	vi.stubEnv('NODE_ENV', 'development');

	render(await ResumePage());
	expect(screen.getByRole('link', { name: '최신 이력서(로컬)' })).toHaveAttribute('href', RESUME_LATEST_PATH);
	expect(screen.getByRole('link', { name: '포트폴리오(로컬)' })).toHaveAttribute('href', PORTFOLIO_PATH);

	const { container } = render(LatestResumePage());
	expect(container.textContent).not.toContain('모바일 환경은 지원하지 않습니다');
	expect(screen.getAllByRole('heading', { name: '경력' }).length).toBeGreaterThan(0);
	expect(screen.getByRole('link', { name: '공개 이력서(2026년 10월 15일 버전)' })).toHaveAttribute('href', RESUME_PATH);
});

it('프로덕션에서 /career를 공개 이력서로 연결한다', () => {
	vi.stubEnv('NODE_ENV', 'production');

	expect(CareerPage).toThrow(expect.objectContaining({ digest: 'NEXT_REDIRECT;replace;/resume;307;' }));
});

it('두 이력서의 noindex 설정을 유지한다', () => {
	for (const metadata of [resumeMetadata, latestMetadata]) {
		expect(metadata.robots).toMatchObject({ index: false, follow: false });
	}
});

it('이력서 파일이 없으면 404를 반환한다', async () => {
	vi.mocked(readFile).mockRejectedValue(Object.assign(new Error('missing'), { code: 'ENOENT' }));

	await expect(ResumePage()).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
});
