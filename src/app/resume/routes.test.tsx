// @vitest-environment jsdom

import { readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';

import { RESUME_ARCHIVE_PATH } from '@/constant';

import CareerPage from '../career/page';
import ResumeArchivePage, { metadata as archiveMetadata } from './archive/2026-10-15/page';
import ResumePage, { metadata as resumeMetadata } from './page';

vi.mock('node:fs/promises', () => {
	const readFile = vi.fn();
	return { default: { readFile }, readFile };
});
beforeEach(() => {
	vi.stubEnv('BLOG_NEXT_LOCAL_RESUME', '1');
});

afterEach(() => {
	vi.unstubAllEnvs();
	vi.resetAllMocks();
});

it('프로덕션에 최신 이력서를 렌더하고 아카이브 접근과 링크를 차단한다', async () => {
	vi.stubEnv('NODE_ENV', 'production');

	render(<ResumePage />);

	expect(screen.getByRole('heading', { name: '경력' })).toBeInTheDocument();
	expect(screen.queryByRole('link', { name: '2026년 10월 15일 버전' })).not.toBeInTheDocument();
	await expect(ResumeArchivePage()).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
	expect(readFile).not.toHaveBeenCalled();
});

it('프로덕션에서 /career를 최신 이력서로 연결한다', () => {
	vi.stubEnv('NODE_ENV', 'production');

	expect(CareerPage).toThrow(expect.objectContaining({ digest: 'NEXT_REDIRECT;replace;/resume;307;' }));
});

it('두 이력서의 noindex 설정을 유지한다', () => {
	for (const metadata of [resumeMetadata, archiveMetadata]) {
		expect(metadata.robots).toMatchObject({ index: false, follow: false });
	}
});

it('로컬 실행 옵션이 꺼져 있으면 개발 환경에서도 아카이브를 열지 않는다', async () => {
	vi.stubEnv('NODE_ENV', 'development');
	vi.stubEnv('BLOG_NEXT_LOCAL_RESUME', undefined);

	render(<ResumePage />);

	expect(screen.getByRole('heading', { name: '경력' })).toBeInTheDocument();
	expect(screen.queryByRole('link', { name: '2026년 10월 15일 버전' })).not.toBeInTheDocument();
	await expect(ResumeArchivePage()).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
	expect(readFile).not.toHaveBeenCalled();
});

it('개발 환경에서 최신 이력서 본문과 아카이브 링크를 렌더한다', () => {
	vi.stubEnv('NODE_ENV', 'development');
	const { container } = render(<ResumePage />);

	expect(container.textContent).not.toContain('모바일 환경은 지원하지 않습니다');
	expect(container.querySelector('.hidden.md\\:block')).toBeNull();
	expect(screen.getByRole('heading', { name: '경력' })).toBeInTheDocument();
	expect(screen.getByRole('link', { name: '2026년 10월 15일 버전' })).toHaveAttribute('href', RESUME_ARCHIVE_PATH);
});

it('개발 환경에서 로컬 이력서를 회사·서비스·프로젝트 상세 순서로 렌더한다', async () => {
	vi.stubEnv('NODE_ENV', 'development');
	vi.mocked(readFile).mockResolvedValue(
		JSON.stringify({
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
		}),
	);
	const { container } = render(await ResumeArchivePage());

	expect(readFile).toHaveBeenCalledWith(
		join(homedir(), '.local', 'share', 'blog-next', 'resume-2026-10-15.json'),
		'utf8',
	);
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
	expect(screen.getByRole('link', { name: '최신 이력서' })).toHaveAttribute('href', '/resume');
	expect(container.querySelector('section a[href="/resume"]')).toBeNull();
});

it('개발 환경에서 아카이브 파일이 없으면 404를 반환한다', async () => {
	vi.stubEnv('NODE_ENV', 'development');
	vi.mocked(readFile).mockRejectedValue(Object.assign(new Error('missing'), { code: 'ENOENT' }));

	await expect(ResumeArchivePage()).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
});
