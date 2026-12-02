// @vitest-environment jsdom

import { render, screen, within } from '@testing-library/react';

import { WEB_PATH } from '@/constant';

import Header from './Header';

const pathname = vi.hoisted(() => ({ current: '/' }));

vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }));
vi.mock('@/hooks/useScrollDirection', () => ({ default: () => true }));
vi.mock('./ModeToggle', () => ({ ModeToggle: () => null }));

describe('Header', () => {
	it('공개 메뉴에는 이력서만 보이고 포트폴리오는 숨긴다', () => {
		pathname.current = '/blog/posts';
		render(<Header />);

		expect(screen.getByRole('link', { name: 'Posts' })).toHaveAttribute('href', WEB_PATH.POSTS.path());
		expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/resume');
		expect(screen.queryByRole('link', { name: 'Portfolio' })).not.toBeInTheDocument();
	});

	it('로컬 미리보기에서는 포트폴리오 메뉴도 보여 준다', () => {
		pathname.current = '/blog/posts';
		render(<Header showPortfolio />);

		for (const item of Object.values(WEB_PATH)) {
			expect(screen.getByRole('link', { name: item.label })).toHaveAttribute('href', item.path());
		}
	});

	it('360px 미만에서 GitHub 아이콘을 숨겨 메뉴와 테마 버튼의 폭을 확보한다', () => {
		render(<Header />);

		expect(screen.getByRole('link', { name: 'GitHub 프로필 열기' }).closest('li')).toHaveClass(
			'hidden',
			'min-[360px]:block',
		);
		expect(screen.getByRole('link', { name: 'LinkedIn 프로필 열기' }).closest('li')).toHaveClass('hidden', 'sm:block');
	});

	it('현재 경로의 메뉴만 현재 페이지로 표시한다', () => {
		pathname.current = '/portfolio';
		render(<Header showPortfolio />);

		const nav = screen.getAllByRole('navigation')[0];

		expect(within(nav).getByRole('link', { name: 'Portfolio' })).toHaveAttribute('aria-current', 'page');
		expect(within(nav).getByRole('link', { name: 'Posts' })).not.toHaveAttribute('aria-current');
	});
});
