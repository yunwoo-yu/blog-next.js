// @vitest-environment jsdom

import { render, screen } from '@testing-library/react';

import { renderRichText } from './highlight';

describe('renderRichText', () => {
	it('강조 문구를 굵게 보여 준다', () => {
		const { container } = render(<p>{renderRichText('결과 70% 감소 확인', ['70% 감소'])}</p>);

		expect(container.querySelector('strong')?.textContent).toBe('70% 감소');
	});

	it('문장 안에 링크 제목이 있으면 그 문구에 링크를 건다', () => {
		const { container } = render(
			<p>
				{renderRichText(
					'읽던 위치 유지(역방향 무한스크롤) 구현',
					[],
					[{ title: '역방향 무한스크롤', url: 'https://example.test/post' }],
				)}
			</p>,
		);

		expect(screen.getByRole('link', { name: '역방향 무한스크롤' })).toHaveAttribute(
			'href',
			'https://example.test/post',
		);
		expect(container.textContent).toBe('읽던 위치 유지(역방향 무한스크롤) 구현');
	});

	it('문장에 링크 제목이 없으면 끝에 (제목) 꼴로 붙이고 대괄호를 쓰지 않는다', () => {
		const { container } = render(
			<p>
				{renderRichText(
					'PR 3개를 머지했습니다.',
					[],
					[
						{ title: '#1', url: 'https://example.test/1' },
						{ title: '#2', url: 'https://example.test/2' },
					],
				)}
			</p>,
		);

		expect(container.textContent).toBe('PR 3개를 머지했습니다. (#1, #2)');
		expect(screen.getAllByRole('link')).toHaveLength(2);
		expect(container.textContent).not.toMatch(/[[\]]/);
		// 괄호와 쉼표가 줄 맨 앞으로 떨어지지 않게 링크 표시와 함께 묶는다.
		expect(Array.from(container.querySelectorAll('.whitespace-nowrap'), node => node.textContent)).toEqual([
			'(#1,',
			'#2)',
		]);
	});

	it('강조와 링크를 함께 쓸 수 있다', () => {
		const { container } = render(
			<p>
				{renderRichText(
					'A 구축, 효과 20% 증가(자세히)',
					['20% 증가'],
					[{ title: '자세히', url: 'https://example.test' }],
				)}
			</p>,
		);

		expect(container.querySelector('strong')?.textContent).toBe('20% 증가');
		expect(screen.getByRole('link', { name: '자세히' })).toBeInTheDocument();
	});

	describe('줄바꿈 묶음', () => {
		const nowrapTexts = (container: HTMLElement) =>
			Array.from(container.querySelectorAll('.whitespace-nowrap'), node => node.textContent);

		it('짧은 괄호 설명은 중간에서 줄이 바뀌지 않게 묶는다', () => {
			const { container } = render(<p>{renderRichText('3D 오피스를 연동했습니다(Unity 개발은 담당하지 않음).')}</p>);

			expect(nowrapTexts(container)).toEqual(['(Unity 개발은 담당하지 않음)']);
			expect(container.textContent).toBe('3D 오피스를 연동했습니다(Unity 개발은 담당하지 않음).');
		});

		it('가운뎃점으로 이은 짧은 묶음은 가운뎃점이 줄 맨 앞에 오지 않게 묶는다', () => {
			const { container } = render(<p>{renderRichText('3D 모델·텍스처 로딩 완료 시간')}</p>);

			expect(nowrapTexts(container)).toEqual(['모델·텍스처']);
		});

		it('긴 괄호와 긴 가운뎃점 묶음은 좁은 화면에서 넘치지 않게 묶지 않는다', () => {
			const { container } = render(
				<p>
					{renderRichText(
						'정책·정책정보·동네소식·답례품·기부사업·웰마켙 콘텐츠(개편 전체 기준으로 GA4 전후 2주를 단순 비교한 값)',
					)}
				</p>,
			);

			expect(nowrapTexts(container)).toEqual([]);
		});

		it('따로 떨어지면 읽기 어려운 구절(공식 codemod)은 한 줄에 두고, 가운뎃점 묶음과 섞지 않는다', () => {
			const { container } = render(<p>{renderRichText('공식 codemod로 상태·codemod 결과를 정리했습니다.')}</p>);

			expect(nowrapTexts(container)).toEqual(['공식 codemod', '상태·codemod']);
			expect(container.textContent).toBe('공식 codemod로 상태·codemod 결과를 정리했습니다.');
		});

		it('도구 이름(git worktree)도 한 줄에 둔다', () => {
			const { container } = render(<p>{renderRichText('git worktree마다 에이전트를 띄웁니다.')}</p>);

			expect(nowrapTexts(container)).toEqual(['git worktree']);
		});

		it('강조 문구 안에서도 묶음을 적용한다', () => {
			const { container } = render(<p>{renderRichText('배송조회·취소·반품까지 출시', ['배송조회·취소·반품'])}</p>);

			expect(container.querySelector('strong .whitespace-nowrap')?.textContent).toBe('배송조회·취소·반품');
		});
	});
});
