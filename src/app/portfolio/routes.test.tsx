// @vitest-environment jsdom

import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { SPACECRAFT_ARCHITECTURE_TITLE, SPACECRAFT_FLOW_TITLE } from '@/components/portfolio/SpacecraftDiagrams';
import { PORTFOLIO_CASES } from '@/portfolio/cases';
import { SPACECRAFT_CASE } from '@/portfolio/spacecraft';

import robots from '../robots';
import sitemap from '../sitemap';
import CasePage, { dynamicParams, generateMetadata, generateStaticParams } from './[slug]/page';
import PortfolioLayout from './layout';
import PortfolioPage, { metadata } from './page';
import SpacecraftCasePage, { metadata as spacecraftMetadata } from './spacecraft/page';

const jsonLdOf = (container: HTMLElement) =>
	Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map(node =>
		JSON.parse(node.textContent ?? ''),
	);

describe('/portfolio', () => {
	it('색인 가능하고 canonical 과 OG 이미지를 가진다', () => {
		expect(metadata.robots).toMatchObject({ index: true });
		expect(metadata.alternates?.canonical).toBe('/portfolio');
		expect(metadata.openGraph?.images).toBeDefined();
	});

	it('ProfilePage 와 BreadcrumbList JSON-LD 를 낸다', () => {
		const { container } = render(<PortfolioPage />);
		const types = jsonLdOf(container).map(data => data['@type']);

		expect(types).toEqual(['ProfilePage', 'BreadcrumbList']);
	});

	it('광고 슬롯이 없다', () => {
		const { container } = render(<PortfolioPage />);

		expect(container.querySelector('ins.adsbygoogle')).toBeNull();
	});
});

describe('/portfolio/[slug]', () => {
	it('모든 사례를 정적 경로로 만들고 그 밖의 slug 는 생성하지 않는다', () => {
		expect(generateStaticParams()).toEqual(PORTFOLIO_CASES.map(item => ({ slug: item.slug })));
		expect(dynamicParams).toBe(false);
		expect(generateStaticParams()).toHaveLength(9);
		expect(generateStaticParams()).not.toContainEqual({ slug: 'ai-chatbot-ssr' });
	});

	it('기존 아바타 사례 URL 도 [slug] 가 같은 canonical 로 맡고 별도 route 를 두지 않는다', async () => {
		const meta = await generateMetadata({ params: Promise.resolve({ slug: 'avatar-studio-performance' }) });

		expect(meta.alternates?.canonical).toBe('/portfolio/avatar-studio-performance');
		expect(meta.robots).toMatchObject({ index: true });
		expect(existsSync(resolve(__dirname, 'avatar-studio-performance'))).toBe(false);

		const ui = await CasePage({ params: Promise.resolve({ slug: 'avatar-studio-performance' }) });
		const { container } = render(ui);
		expect(jsonLdOf(container).map(data => data['@type'])).toEqual(['CreativeWork', 'BreadcrumbList']);
		expect(screen.getByRole('heading', { level: 1, name: '아바타 스튜디오 성능 개선' })).toBeInTheDocument();
		expect(container.querySelector('canvas')).toBeNull();
	});

	it('사례마다 색인 가능한 메타데이터와 고유 canonical 을 낸다', async () => {
		for (const item of PORTFOLIO_CASES) {
			const meta = await generateMetadata({ params: Promise.resolve({ slug: item.slug }) });

			expect(meta.title).toBe(item.title);
			expect(meta.description).toBe(item.summary);
			expect(meta.robots).toMatchObject({ index: true });
			expect(meta.alternates?.canonical).toBe(`/portfolio/${item.slug}`);
		}
	});

	it('없는 slug 의 메타데이터는 비워 500 대신 404 로 가게 한다', async () => {
		expect(await generateMetadata({ params: Promise.resolve({ slug: 'missing' }) })).toEqual({});
	});

	it('없는 slug 는 notFound 를 던진다', async () => {
		await expect(CasePage({ params: Promise.resolve({ slug: 'missing' }) })).rejects.toThrow();
	});

	it('사례 페이지가 CreativeWork 와 BreadcrumbList JSON-LD 를 낸다', async () => {
		const ui = await CasePage({ params: Promise.resolve({ slug: PORTFOLIO_CASES[0].slug }) });
		const { container } = render(ui);

		expect(jsonLdOf(container).map(data => data['@type'])).toEqual(['CreativeWork', 'BreadcrumbList']);
		expect(container.querySelector('ins.adsbygoogle')).toBeNull();
	});
});

describe('/portfolio/spacecraft', () => {
	it('개인 프로젝트 사례는 별도 정적 route 이고 이력서 파생 사례 목록에는 넣지 않는다', async () => {
		expect(generateStaticParams()).not.toContainEqual({ slug: SPACECRAFT_CASE.slug });
		expect(spacecraftMetadata.title).toBe(SPACECRAFT_CASE.title);
		expect(spacecraftMetadata.description).toBe(SPACECRAFT_CASE.summary);
		expect(spacecraftMetadata.alternates?.canonical).toBe('/portfolio/spacecraft');
		expect(spacecraftMetadata.robots).toMatchObject({ index: true });
	});

	it('사례 페이지가 메타데이터, 배치·견적 요청 화면, 시스템 구조를 보여 준다', () => {
		const { container } = render(<SpacecraftCasePage />);

		expect(jsonLdOf(container).map(data => data['@type'])).toEqual(['CreativeWork', 'BreadcrumbList']);
		expect(screen.getByRole('heading', { level: 1, name: SPACECRAFT_CASE.title })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: '개발 배경' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: '구현 내용' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: SPACECRAFT_FLOW_TITLE })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: SPACECRAFT_ARCHITECTURE_TITLE })).toBeInTheDocument();
		expect(container.querySelectorAll('figure[data-service-screen]')).toHaveLength(2);
		expect(screen.queryByRole('heading', { name: '이용 현황' })).toBeNull();
		expect(container.textContent).toContain('활성 사용자 83명');
		expect(container.textContent).toContain('가입 회원은 테스트 계정을 포함해 7명');
		expect(container.textContent).toContain('P75 기준 1.03초');
		expect(container.textContent).not.toMatch(/1,112|582페이지뷰|기능별 사용 횟수/);
		expect(
			within(screen.getByRole('heading', { level: 1, name: SPACECRAFT_CASE.title })).getByRole('link'),
		).toHaveAttribute('href', 'https://baronote.net/spaces/new');
		expect(container.querySelector('ins.adsbygoogle')).toBeNull();
	});
});

describe('공개 범위', () => {
	afterEach(() => vi.unstubAllEnvs());

	it('공개 빌드에서도 포트폴리오 레이아웃을 열고 사이트맵에 넣는다', async () => {
		vi.stubEnv('NODE_ENV', 'production');
		vi.stubEnv('BLOG_NEXT_LOCAL_RESUME', undefined);

		expect(() => PortfolioLayout({ children: null })).not.toThrow();
		const urls = (await sitemap()).map(entry => entry.url);
		expect(urls).toContain('https://ycow-dev.com/portfolio');
	});
});

describe('sitemap / robots', () => {
	it('포트폴리오와 모든 사례를 사이트맵에 넣고 /resume 과 print 는 넣지 않는다', async () => {
		const urls = (await sitemap()).map(entry => entry.url);

		expect(urls).toContain('https://ycow-dev.com/portfolio');
		for (const item of PORTFOLIO_CASES) expect(urls).toContain(`https://ycow-dev.com/portfolio/${item.slug}`);
		expect(urls).toContain(`https://ycow-dev.com/portfolio/${SPACECRAFT_CASE.slug}`);
		expect(urls.some(url => url.includes('/resume'))).toBe(false);
		expect(urls).not.toContain('https://ycow-dev.com/portfolio/ai-chatbot-ssr');
		expect(urls).not.toContain('https://ycow-dev.com/portfolio/print');
		expect(urls.filter(url => url.startsWith('https://ycow-dev.com/portfolio/'))).toHaveLength(
			PORTFOLIO_CASES.length + 1,
		);
	});

	it('공개 포트폴리오의 크롤링을 허용한다', () => {
		const rules = robots().rules as { disallow: string[] };

		expect(rules.disallow.some(path => '/portfolio'.startsWith(path))).toBe(false);
	});
});
