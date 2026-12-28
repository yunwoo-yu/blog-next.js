// @vitest-environment jsdom

import { render, screen, within } from '@testing-library/react';

import { GITHUB_URL } from '@/constant';
import RESUME from '@/constant/resume';
import { buildCasePath, PORTFOLIO_CASES } from '@/portfolio/cases';
import { EXAMPLE_NOTICE, getExampleScreen } from '@/portfolio/examples';
import { getExhibit, SERVICE_SCREEN_NOTICE } from '@/portfolio/exhibits';
import { WORK_METHOD, WORK_METHOD_TITLE } from '@/portfolio/method';
import { PORTFOLIO_KEY_RESULTS } from '@/portfolio/overview';
import { SPACECRAFT_CASE, SPACECRAFT_SCREEN, SPACECRAFT_STORY } from '@/portfolio/spacecraft';
import { STORIES } from '@/portfolio/stories';

import CaseStudy from './CaseStudy';
import PortfolioOverview from './PortfolioOverview';
import PortfolioTopBar from './PortfolioTopBar';

/** 이력서에만 있어야 하는 퇴사 사유 전체. 포트폴리오 어디에도 나오면 안 된다. */
const EXIT_REASONS = RESUME.careers.flatMap(career => career.exitReason ?? []);

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

afterEach(() => {
	vi.unstubAllEnvs();
});

describe('PortfolioTopBar', () => {
	it('이름과 블로그·GitHub 링크를 보여 준다', () => {
		render(<PortfolioTopBar />);

		const nav = screen.getByRole('navigation', { name: '포트폴리오 내비게이션' });

		expect(within(nav).getByRole('link', { name: '유윤우' })).toHaveAttribute('href', '/portfolio');
		expect(within(nav).queryByRole('link', { name: '이력서' })).not.toBeInTheDocument();
		expect(within(nav).getByRole('link', { name: '블로그' })).toHaveAttribute('href', '/blog/posts');

		const github = within(nav).getByRole('link', { name: /GitHub/ });
		expect(github).toHaveAttribute('href', GITHUB_URL);
		expect(github).toHaveAttribute('target', '_blank');
		expect(github.getAttribute('rel')).toContain('noopener');
	});
});

describe('PortfolioOverview', () => {
	it('히어로는 이름과 프로젝트 보기 버튼을 보여 준다', () => {
		render(<PortfolioOverview />);

		expect(screen.getByRole('heading', { level: 1, name: '유윤우' })).toBeInTheDocument();
		expect(document.body.textContent).not.toContain('만들어 온');
		expect(screen.getByRole('link', { name: '프로젝트 보기' })).toHaveAttribute('href', '#projects');
		expect(screen.queryByRole('link', { name: '이력서 보기' })).not.toBeInTheDocument();
		expect(document.getElementById('projects')).not.toBeNull();
	});

	it('대표 결과가 해당 사례로 연결된다', () => {
		render(<PortfolioOverview />);

		expect(PORTFOLIO_KEY_RESULTS).toHaveLength(3);
		for (const result of PORTFOLIO_KEY_RESULTS) {
			const link = screen.getByRole('link', {
				name: new RegExp(`${escapeRegExp(result.value)}.*${escapeRegExp(result.label)}`),
			});

			expect(link).toHaveAttribute('href', buildCasePath(result.slug));
		}
	});

	it('모든 사례가 회사별 목록에서 한 줄씩 사례 페이지로 연결된다', () => {
		render(<PortfolioOverview />);

		const projects = document.getElementById('projects')!;

		for (const organization of ['웰로', '살린']) {
			const count = PORTFOLIO_CASES.filter(item => item.organization === organization).length;
			const header = within(projects).getByRole('heading', { level: 3, name: new RegExp(`^${organization}`) });

			expect(header.textContent).toContain(String(count));
		}
		for (const item of PORTFOLIO_CASES) {
			const link = within(projects).getByRole('link', { name: new RegExp(escapeRegExp(item.title)) });

			expect(link).toHaveAttribute('href', buildCasePath(item.slug));
			expect(link.textContent).toContain(item.service);
		}
	});

	it('개인 프로젝트 목록은 회사 목록과 나눠 SpaceCraft 사례를 연결한다', () => {
		render(<PortfolioOverview />);

		const projects = document.getElementById('projects')!;
		const header = within(projects).getByRole('heading', { level: 3, name: /^개인 프로젝트/ });
		const link = within(projects).getByRole('link', { name: new RegExp(escapeRegExp(SPACECRAFT_CASE.title)) });

		expect(header.textContent).toContain('1');
		expect(header.id).toBe('projects-personal');
		expect(link).toHaveAttribute('href', buildCasePath(SPACECRAFT_CASE.slug));
		expect(link.textContent).toContain(SPACECRAFT_CASE.service);
	});

	it('경력과 활동(수상)을 목록으로 보여 준다', () => {
		render(<PortfolioOverview />);

		const experience = document.getElementById('experience')!;
		const activities = document.getElementById('activities')!;

		expect(experience.textContent).toContain('웰로');
		expect(experience.textContent).toContain('살린');
		expect(activities.textContent).toContain('과학기술정보통신부 장관상 대상 수상');
		expect(activities.textContent).toContain('BP(Best Practice) 선정');
	});

	it('일하는 방식을 세 줄로 보여 준다', () => {
		render(<PortfolioOverview />);

		const method = document.getElementById('method')!;

		expect(within(method).getByRole('heading', { level: 2, name: WORK_METHOD_TITLE })).toBeInTheDocument();
		for (const item of WORK_METHOD) {
			expect(method.textContent, item.heading).toContain(item.heading);
			expect(method.textContent, item.heading).toContain(item.body);
		}
	});

	it('3D 캔버스·영문 장식 라벨·필터 버튼이 없다', () => {
		const { container } = render(<PortfolioOverview />);

		expect(container.querySelector('canvas')).toBeNull();
		expect(container.querySelector('button, [aria-pressed]')).toBeNull();
		expect(container.querySelector('.font-mono, .uppercase')).toBeNull();
		expect(container.textContent).not.toMatch(/Front-End Developer|Portfolio/);
	});

	it('퇴사 사유와 광고 슬롯, 이메일을 렌더하지 않는다', () => {
		const { container } = render(<PortfolioOverview />);

		expect(EXIT_REASONS.length).toBeGreaterThan(0);
		for (const reason of EXIT_REASONS) expect(container.textContent).not.toContain(reason);
		expect(container.querySelector('ins.adsbygoogle')).toBeNull();
		expect(container.querySelector('a[href^="mailto:"]')).toBeNull();
	});
});

describe('CaseStudy', () => {
	const item = PORTFOLIO_CASES[1];

	it('제목과 회사 라벨·서비스·기간 메타를 보여 준다', () => {
		render(<CaseStudy item={item} />);

		expect(screen.getByRole('link', { name: '포트폴리오' })).toHaveAttribute('href', '/portfolio');
		expect(screen.getByRole('heading', { level: 1, name: item.title })).toBeInTheDocument();
		expect(screen.getByText(item.organization)).toBeInTheDocument();
		expect(screen.getByText([item.service, item.period].filter(Boolean).join(' · '))).toBeInTheDocument();
	});

	it('맨 위 한눈에 블록에 요약이 있고 "내가 맡은 것"은 없다', () => {
		for (const each of PORTFOLIO_CASES) {
			const { container, unmount } = render(<CaseStudy item={each} />);
			const glance = screen.getByRole('region', { name: '한눈에 보기' });

			expect(glance.textContent, each.slug).toContain(each.summary);
			expect(within(glance).queryByRole('list'), each.slug).toBeNull();
			expect(container.textContent, each.slug).not.toContain('내가 맡은 것');
			unmount();
		}
	});

	it('대표 결과가 있는 사례에만 결과 영역을 표시한다', () => {
		for (const each of PORTFOLIO_CASES) {
			const keyResult = PORTFOLIO_KEY_RESULTS.find(result => result.slug === each.slug);
			const { unmount } = render(<CaseStudy item={each} />);
			const glance = screen.getByRole('region', { name: '한눈에 보기' });
			const number = within(glance).queryByTestId('case-number');

			if (keyResult) {
				expect(number, each.slug).not.toBeNull();
				expect(number!.textContent).toContain(keyResult.value);
				expect(number!.textContent).toContain(keyResult.label);
			} else {
				expect(number, each.slug).toBeNull();
			}
			unmount();
		}
		expect(PORTFOLIO_CASES.some(each => !PORTFOLIO_KEY_RESULTS.some(r => r.slug === each.slug))).toBe(true);
	});

	it('이력서 원문(문제·기여·결과)을 접지 않고 순서대로 싣고 예전 앵커를 유지한다', () => {
		for (const each of PORTFOLIO_CASES) {
			const { container, unmount } = render(<CaseStudy item={each} />);
			const outcome = getExhibit(each.slug)!.callouts.outcome.trim();
			const sameAsOutcome = each.stages.find(stage => stage.id === 'result')!.text.trim() === outcome;
			const headings = ['문제', '해결', '결과'].map(name => screen.getByRole('heading', { level: 2, name }));

			for (let i = 1; i < headings.length; i += 1) {
				expect(
					headings[i - 1].compareDocumentPosition(headings[i]) & Node.DOCUMENT_POSITION_FOLLOWING,
					each.slug,
				).toBeTruthy();
			}
			// 세 앵커(#problem·#contribution·#result)는 항상 있고 본문은 접히지 않는다.
			for (const stage of each.stages) {
				const anchor = container.querySelector(`#${stage.id}`)!;

				expect(anchor, `${each.slug} #${stage.id}`).not.toBeNull();
				expect(anchor.closest('details')).toBeNull();
				// 빈 줄로 나눈 문단은 각각 렌더되므로 문단마다 본문에 있어야 한다(내용을 빼지 않는다).
				for (const paragraph of stage.text.split(/\n{2,}/)) {
					expect(anchor.textContent, `${each.slug} #${stage.id}`).toContain(paragraph.trim());
				}
			}
			// 결과 요약은 결과 섹션에 있고, 본문과 같은 문장이면 한 번만 나온다.
			expect(container.querySelector('#result')!.textContent).toContain(outcome);
			if (sameAsOutcome) expect(container.textContent!.split(outcome).length - 1, each.slug).toBe(1);
			expect(container.textContent).not.toContain('이력서 원문');
			unmount();
		}
	});

	it('사례 상세에는 도식과 겹치는 별도 타임라인 섹션이 없다', () => {
		for (const each of PORTFOLIO_CASES) {
			const { container, unmount } = render(<CaseStudy item={each} />);

			expect(container.querySelector('[data-testid="flow-steps-after"]'), each.slug).toBeNull();
			expect(container.textContent, each.slug).not.toContain('어떻게 동작하나');
			for (const heading of container.querySelectorAll('h2,h3,h4')) {
				expect(heading.textContent, each.slug).not.toMatch(/어떻게|왜\s|무엇을|[?？]|(?:했나|쓰나|할까|것인가)$/);
			}
			unmount();
		}
	});

	it('설계 선택은 비교 목록으로, 문제는 제목과 해결 순서로 보여 준다', () => {
		const withStory = STORIES.find(story => story.decisions.length > 0 && story.troubles.length > 0)!;
		const each = PORTFOLIO_CASES.find(c => c.slug === withStory.slug)!;

		render(<CaseStudy item={each} />);

		const decisions = document.getElementById('decisions')!;
		const troubles = document.getElementById('troubles')!;
		const items = troubles.querySelectorAll('[data-testid="trouble"]');

		expect(within(decisions).getAllByTestId('decision-chosen').length).toBeGreaterThan(0);
		expect(within(decisions).getByRole('heading', { name: '설계 선택' })).toBeInTheDocument();
		for (const decision of withStory.decisions) {
			for (const option of decision.options) {
				const card = within(decisions).getByText(option.name).closest('[data-testid]')!;

				expect(card.textContent).toContain(option.label);
			}
		}
		expect(decisions.textContent).not.toMatch(/선택한 방법|검토했지만 고르지 않은 방법/);
		expect(within(troubles).getByRole('heading', { name: '구현 포인트' })).toBeInTheDocument();
		expect(troubles.textContent).not.toContain('구현 중 풀었던 문제');
		expect(items.length).toBe(withStory.troubles.length);
		withStory.troubles.forEach((trouble, index) => {
			expect(items[index].querySelector('h4')!.textContent).toContain(trouble.problem);
			expect(items[index].textContent).toContain(trouble.fix.split(/\n{2,}/)[0]);
		});
	});

	it('대안이 있는 판단이 없는 사례는 "설계 선택" 섹션을 그리지 않는다', () => {
		const without = STORIES.filter(story => story.decisions.length === 0);

		expect(without.length).toBeGreaterThan(0);
		for (const story of without) {
			const each = PORTFOLIO_CASES.find(c => c.slug === story.slug)!;
			const { container, unmount } = render(<CaseStudy item={each} />);

			expect(container.querySelector('#decisions'), story.slug).toBeNull();
			expect(container.textContent, story.slug).not.toContain('설계 선택');
			unmount();
		}
	});

	it('별도 "공개 화면" 섹션 없이 해결 본문 아래에 실제 서비스 화면을 둔다', () => {
		for (const each of PORTFOLIO_CASES) {
			const screen = getExhibit(each.slug)!.detailScreen;
			const { container, unmount } = render(<CaseStudy item={each} />);

			expect(container.querySelector('#screens'), each.slug).toBeNull();
			expect(container.textContent, each.slug).not.toContain('공개 화면');

			const figures = container.querySelectorAll('figure[data-service-screen]');

			expect(figures, each.slug).toHaveLength(screen ? 1 : 0);
			if (screen) {
				// 다른 프로젝트 목록의 56px 썸네일과 구분해, 본문 안의 그림만 센다.
				const contribution = container.querySelector('#contribution') as HTMLElement;
				const picture = within(contribution).getByRole('img', { name: screen.alt });
				const figure = picture.closest('figure')!;
				const caption = figure.querySelector('figcaption')!;

				expect(figure.parentElement, each.slug).toBe(contribution);
				expect(caption.textContent, each.slug).toContain(SERVICE_SCREEN_NOTICE);
				expect(caption.textContent, each.slug).toContain(screen.caption);
			}
			unmount();
		}
		expect(PORTFOLIO_CASES.filter(each => getExhibit(each.slug)!.detailScreen).length).toBeGreaterThan(0);
	});

	it('해결 본문 바로 아래(설계 선택 앞)에 가상의 예시 화면 figure 가 하나 있다', () => {
		for (const each of PORTFOLIO_CASES) {
			const example = getExampleScreen(each.slug)!;
			const { container, unmount } = render(<CaseStudy item={each} />);
			const figures = container.querySelectorAll('figure[data-example-screen]');
			const contribution = container.querySelector('#contribution')!;
			const picture = within(contribution as HTMLElement).getByRole('img', { name: example.alt });
			const figure = picture.closest('figure')!;
			const decisions = container.querySelector('#decisions');

			expect(figures, each.slug).toHaveLength(1);
			expect(figure.parentElement, each.slug).toBe(contribution);
			expect(figure.querySelector('figcaption')?.textContent, each.slug).toContain(EXAMPLE_NOTICE);
			// 해결 본문 문단 뒤, 판단(설계 선택) 앞.
			const body = contribution.querySelector(':scope > div')!;
			expect(body.compareDocumentPosition(figure) & Node.DOCUMENT_POSITION_FOLLOWING, each.slug).toBeTruthy();
			if (decisions)
				expect(figure.compareDocumentPosition(decisions) & Node.DOCUMENT_POSITION_FOLLOWING, each.slug).toBeTruthy();
			unmount();
		}
	});

	it('본문을 빈 줄로 나누면 문단 여러 개로 그리고 강조는 문단마다 적용한다', () => {
		const base = PORTFOLIO_CASES[1];
		const stage = base.stages.find(each => each.id === 'contribution')!;
		const highlight = stage.highlights?.[0];
		const text = `첫째 문단 ${highlight ?? ''}\n\n둘째 문단 ${highlight ?? ''}\n\n셋째 문단`;
		const patched = {
			...base,
			stages: base.stages.map(each => (each.id === 'contribution' ? { ...each, text } : each)),
		};

		render(<CaseStudy item={patched} />);

		const paragraphs = document.querySelectorAll('#contribution > div > p');

		expect(paragraphs).toHaveLength(3);
		expect(paragraphs[1].textContent).toContain('둘째 문단');
		if (highlight) {
			expect(paragraphs[0].querySelector('strong')).not.toBeNull();
			expect(paragraphs[1].querySelector('strong')).not.toBeNull();
		}
	});

	it('이웃 사례로 이동하는 목록을 준다', () => {
		render(<CaseStudy item={item} />);

		const other = screen.getByRole('navigation', { name: '다른 프로젝트' });

		expect(
			within(other).getByRole('link', { name: new RegExp(escapeRegExp(PORTFOLIO_CASES[0].title)) }),
		).toHaveAttribute('href', buildCasePath(PORTFOLIO_CASES[0].slug));
		expect(
			within(other).getByRole('link', { name: new RegExp(escapeRegExp(PORTFOLIO_CASES[2].title)) }),
		).toHaveAttribute('href', buildCasePath(PORTFOLIO_CASES[2].slug));
	});

	it('운영 빌드에서는 초안 판단·문제를 렌더하지 않는다', () => {
		vi.stubEnv('NODE_ENV', 'production');

		for (const story of STORIES) {
			const each = PORTFOLIO_CASES.find(c => c.slug === story.slug)!;
			const drafts = [
				...story.decisions.flatMap(decision => decision.options.filter(o => o.basis === 'draft').map(o => o.reason)),
				...story.troubles.filter(trouble => trouble.basis === 'draft').map(trouble => trouble.problem),
			];
			const { container, unmount } = render(<CaseStudy item={each} />);

			expect(container.textContent).not.toContain('초안');
			for (const draft of drafts) expect(container.textContent, `${story.slug}: ${draft}`).not.toContain(draft);
			unmount();
		}
	});

	it('SpaceCraft는 확인된 화면·구현 포인트를 보여 주고 추정 대안은 싣지 않는다', () => {
		const { container } = render(
			<CaseStudy item={SPACECRAFT_CASE} screen={SPACECRAFT_SCREEN} story={SPACECRAFT_STORY} />,
		);

		const contribution = container.querySelector('#contribution') as HTMLElement;
		expect(within(contribution).getByRole('img', { name: SPACECRAFT_SCREEN.alt })).toBeInTheDocument();
		expect(container.querySelector('#decisions')).toBeNull();
		expect(within(container.querySelector('#troubles') as HTMLElement).getAllByTestId('trouble')).toHaveLength(
			SPACECRAFT_STORY.troubles.length,
		);
		// 이력서 파생 사례가 아니므로 “다른 프로젝트” 이동 목록을 그리지 않는다.
		expect(container.querySelector('nav[aria-labelledby="other-cases-title"]')).toBeNull();
	});

	it('퇴사 사유와 광고 슬롯을 렌더하지 않는다', () => {
		for (const each of PORTFOLIO_CASES) {
			const { container, unmount } = render(<CaseStudy item={each} />);

			for (const reason of EXIT_REASONS) expect(container.textContent).not.toContain(reason);
			expect(container.querySelector('ins.adsbygoogle')).toBeNull();
			unmount();
		}
	});
});
