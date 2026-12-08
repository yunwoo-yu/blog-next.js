// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';

import Address from './Address';

describe('연락처', () => {
	it('이메일·깃허브·블로그와 웹 포트폴리오 주소를 보여 준다', () => {
		render(<Address />);

		expect(screen.getAllByRole('link').map(link => link.textContent)).toEqual([
			'skypnal12@gmail.com',
			'https://github.com/yunwoo-yu',
			'https://www.ycow-dev.com',
			'https://www.ycow-dev.com/portfolio',
		]);
		expect(screen.getByRole('link', { name: 'https://www.ycow-dev.com/portfolio' })).toHaveAttribute(
			'href',
			'https://www.ycow-dev.com/portfolio',
		);
	});
});
