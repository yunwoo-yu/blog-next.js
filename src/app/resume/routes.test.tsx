// @vitest-environment jsdom

import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';

import { PORTFOLIO_PATH, RESUME_ARCHIVE_PATH, RESUME_PATH } from '@/constant';

import CareerPage from '../career/page';
import ArchiveResumePage, { metadata as archiveMetadata } from './archive/page';
import LatestResumePage from './latest/page';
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

const archiveFile = join(process.cwd(), 'data', 'resume-2026-10-15.json');

beforeEach(() => {
	vi.stubEnv('BLOG_NEXT_LOCAL_RESUME', '1');
	vi.mocked(readFile).mockResolvedValue(JSON.stringify(october));
});

afterEach(() => {
	vi.unstubAllEnvs();
	vi.resetAllMocks();
});

it('/resume 은 공개 빌드에서 최신 이력서를 렌더한다', () => {
	vi.stubEnv('NODE_ENV', 'production');

	const { container } = render(<ResumePage />);

	expect(readFile).not.toHaveBeenCalled();
	// 자기소개·기술 스택은 제목 없이 이어지고, 경력·프로젝트·학력·대외활동은 제목을 둔다.
	expect(screen.queryByRole('heading', { name: '자기소개' })).toBeNull();
	expect(screen.queryByRole('heading', { name: '기술 스택' })).toBeNull();
	expect(screen.getByRole('heading', { name: '경력' })).toBeInTheDocument();
	expect(screen.getByRole('heading', { name: '프로젝트' })).toBeInTheDocument();
	expect(screen.getByRole('heading', { name: '학력' })).toBeInTheDocument();
	expect(screen.getByRole('heading', { name: '대외활동' })).toBeInTheDocument();
	expect(container.querySelector(`a[href="${PORTFOLIO_PATH}"]`)).not.toBeNull();
	expect(container.querySelector(`a[href="${RESUME_ARCHIVE_PATH}"]`)).toBeNull();
});

it('/resume/archive 는 공개 빌드에서 404 로 막는다', async () => {
	vi.stubEnv('NODE_ENV', 'production');

	await expect(ArchiveResumePage()).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
	expect(readFile).not.toHaveBeenCalled();
});

it('로컬 실행 옵션이 꺼져 있으면 개발 환경에서도 10월 이력서와 링크를 숨긴다', async () => {
	vi.stubEnv('NODE_ENV', 'development');
	vi.stubEnv('BLOG_NEXT_LOCAL_RESUME', undefined);

	await expect(ArchiveResumePage()).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
	render(<ResumePage />);
	expect(screen.queryByRole('link', { name: '2026년 10월 15일 이력서(로컬)' })).not.toBeInTheDocument();
});

it('로컬 미리보기에서만 10월 이력서를 저장소의 JSON으로 렌더한다', async () => {
	vi.stubEnv('NODE_ENV', 'development');

	render(await ArchiveResumePage());

	expect(readFile).toHaveBeenCalledWith(archiveFile, 'utf8');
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
	expect(screen.getByRole('link', { name: '최신 이력서' })).toHaveAttribute('href', RESUME_PATH);
	expect(screen.getByRole('link', { name: '포트폴리오' })).toHaveAttribute('href', PORTFOLIO_PATH);
});

it('로컬 미리보기에서 /resume 은 10월 이력서 링크를 함께 보여 준다', () => {
	vi.stubEnv('NODE_ENV', 'development');

	render(<ResumePage />);

	expect(screen.getByRole('link', { name: '포트폴리오' })).toHaveAttribute('href', PORTFOLIO_PATH);
	expect(screen.getByRole('link', { name: '2026년 10월 15일 이력서(로컬)' })).toHaveAttribute(
		'href',
		RESUME_ARCHIVE_PATH,
	);
});

it('옛 최신 이력서 주소는 /resume 으로 넘긴다', () => {
	expect(LatestResumePage).toThrow(expect.objectContaining({ digest: 'NEXT_REDIRECT;replace;/resume;307;' }));
});

it('프로덕션에서 /career를 이력서로 연결한다', () => {
	vi.stubEnv('NODE_ENV', 'production');

	expect(CareerPage).toThrow(expect.objectContaining({ digest: 'NEXT_REDIRECT;replace;/resume;307;' }));
});

it('두 이력서의 noindex 설정을 유지한다', () => {
	for (const metadata of [resumeMetadata, archiveMetadata]) {
		expect(metadata.robots).toMatchObject({ index: false, follow: false });
	}
});

it('이력서 파일이 없으면 404를 반환한다', async () => {
	vi.stubEnv('NODE_ENV', 'development');
	vi.mocked(readFile).mockRejectedValue(Object.assign(new Error('missing'), { code: 'ENOENT' }));

	await expect(ArchiveResumePage()).rejects.toThrow('NEXT_HTTP_ERROR_FALLBACK;404');
});
