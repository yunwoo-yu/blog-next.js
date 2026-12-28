import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { PORTFOLIO_CASES } from './cases';
import { PRINT_LIMITS, splitSentences } from './print';
import {
	SPACECRAFT_CASE,
	SPACECRAFT_METRICS,
	SPACECRAFT_ONE_LINE,
	SPACECRAFT_PROPOSALS_SCREEN,
	SPACECRAFT_SCREEN,
	SPACECRAFT_STACK,
	SPACECRAFT_STORY,
	SPACECRAFT_TROUBLES,
	SPACECRAFT_USAGE,
} from './spacecraft';

/** 출처만 적은 괄호 조각은 문장으로 세지 않는다. */
const countSentences = (text: string) =>
	text
		.split(/[.?!。](?=\s|$)/)
		.map(part => part.trim())
		.filter(part => part.length > 0 && !/^\([^()]*\)$/.test(part)).length;

/** 사례 화면에 나가는 문구 전부(검사 전용 확인 문구 checks 는 뺀다). */
const spacecraftTexts = () => [
	SPACECRAFT_CASE.title,
	SPACECRAFT_CASE.summary,
	SPACECRAFT_CASE.service,
	...SPACECRAFT_CASE.keywords,
	...SPACECRAFT_CASE.stages.map(stage => stage.text),
	SPACECRAFT_ONE_LINE,
	...SPACECRAFT_STORY.decisions.flatMap(decision => [
		decision.question,
		...decision.options.flatMap(option => [option.label, option.name, option.reason]),
	]),
	...SPACECRAFT_TROUBLES.flatMap(trouble => [
		trouble.problem,
		trouble.fix,
		...(trouble.diagram?.steps.map(step => step.label) ?? []),
	]),
	...SPACECRAFT_METRICS.flatMap(metric => [metric.label, metric.value, metric.note]),
	...SPACECRAFT_STACK,
];

describe('개인 프로젝트 SpaceCraft 사례', () => {
	it('이력서에서 파생한 사례 목록(PORTFOLIO_CASES)에 섞이지 않는다', () => {
		expect(PORTFOLIO_CASES.map(item => item.slug)).not.toContain(SPACECRAFT_CASE.slug);
		for (const item of PORTFOLIO_CASES) expect(item.slug).not.toBe(SPACECRAFT_CASE.slug);
	});

	it('이력서·경력기술서 원문에는 넣지 않는다', () => {
		for (const file of ['src/constant/resume.ts', 'src/components/career-description/career-content.ts']) {
			expect(readFileSync(join(process.cwd(), file), 'utf8'), file).not.toMatch(/SpaceCraft|baronote/);
		}
	});

	it('세 단계가 있고 문제 3문장·기여 4문장(문단 2개)·결과 2문장 상한을 지킨다', () => {
		const [problem, contribution, result] = SPACECRAFT_CASE.stages;

		expect(SPACECRAFT_CASE.stages.map(stage => stage.id)).toEqual(['problem', 'contribution', 'result']);
		expect(countSentences(problem.text)).toBeLessThanOrEqual(3);
		expect(countSentences(contribution.text)).toBeLessThanOrEqual(4);
		expect(contribution.text.split('\n\n')).toHaveLength(2);
		expect(countSentences(result.text)).toBeLessThanOrEqual(2);
		for (const paragraph of contribution.text.split('\n\n')) {
			expect(paragraph.trim().length).toBeGreaterThan(0);
			expect(countSentences(paragraph)).toBeLessThanOrEqual(3);
		}
	});

	it('강조 문구는 같은 단계 본문 안에 그대로 들어 있다', () => {
		for (const stage of SPACECRAFT_CASE.stages) {
			for (const highlight of stage.highlights) {
				expect(stage.text.includes(highlight), `[${stage.id}] 본문에 없는 강조 문구: ${highlight}`).toBe(true);
			}
		}
	});

	it('한 줄 요약은 80자·2문장 이하이고 제목·요약·키워드가 비어 있지 않다', () => {
		expect(SPACECRAFT_CASE.title.trim().length).toBeGreaterThan(0);
		expect(SPACECRAFT_CASE.summary.trim().length).toBeGreaterThan(0);
		expect(SPACECRAFT_CASE.keywords.length).toBeGreaterThan(0);
		expect(SPACECRAFT_ONE_LINE.trim().length).toBeGreaterThan(0);
		expect(SPACECRAFT_ONE_LINE.length).toBeLessThanOrEqual(PRINT_LIMITS.oneLine);
		expect(splitSentences(SPACECRAFT_ONE_LINE).length).toBeLessThanOrEqual(2);
	});

	it('장식적 줄표(—)·화살표(→)·과장 수식어·방어적 해명 문장을 쓰지 않는다', () => {
		for (const text of spacecraftTexts()) {
			expect(text, text).not.toContain('—');
			expect(text, text).not.toContain('→');
			expect(text, text).not.toMatch(/안정적으로|효율적으로|견고한/);
			expect(text, text).not.toMatch(/확인하지 못|확인 못|단정할 수 없|완전한 보장|효과 미확인|측정하지 않았/);
		}
	});

	it('한 사례 안에서 같은 문장이 두 번 나오지 않는다', () => {
		// content-rules.test.ts 와 같은 범위: 본문·구현 포인트·판단 이유·요약·한 줄 요약.
		const texts = [
			SPACECRAFT_CASE.summary,
			SPACECRAFT_ONE_LINE,
			...SPACECRAFT_CASE.stages.map(stage => stage.text),
			...SPACECRAFT_TROUBLES.flatMap(trouble => [trouble.problem, trouble.fix]),
			...SPACECRAFT_STORY.decisions.flatMap(decision => decision.options.map(option => option.reason)),
		];
		const sentences = texts.flatMap(text => text.split(/\n{2,}/).flatMap(splitSentences));
		const seen = new Set<string>();

		for (const sentence of sentences) {
			expect(seen.has(sentence), sentence).toBe(false);
			seen.add(sentence);
		}
	});

	it('구현 포인트는 2개 이하이고 도식은 1개·4~6단계·참여자 2~4명이다', () => {
		expect(SPACECRAFT_TROUBLES.length).toBeLessThanOrEqual(2);
		const diagrams = SPACECRAFT_TROUBLES.flatMap(trouble => (trouble.diagram ? [trouble.diagram] : []));

		expect(diagrams).toHaveLength(1);
		for (const diagram of diagrams) {
			expect(diagram.actors.length).toBeGreaterThanOrEqual(2);
			expect(diagram.actors.length).toBeLessThanOrEqual(4);
			expect(diagram.steps.length).toBeGreaterThanOrEqual(4);
			expect(diagram.steps.length).toBeLessThanOrEqual(6);
			for (const step of diagram.steps) {
				expect(step.label.trim().length).toBeGreaterThan(0);
				for (const index of [step.from, step.to]) {
					expect(Number.isInteger(index)).toBe(true);
					expect(index).toBeGreaterThanOrEqual(0);
					expect(index).toBeLessThan(diagram.actors.length);
				}
			}
		}
		for (const trouble of SPACECRAFT_TROUBLES) {
			expect(countSentences(trouble.problem)).toBeLessThanOrEqual(2);
			expect(countSentences(trouble.fix)).toBeLessThanOrEqual(2);
		}
	});

	it('판단은 고른 안과 버린 이유가 있고, 라벨은 12자 이하·이유는 1문장이다', () => {
		expect(SPACECRAFT_STORY.slug).toBe(SPACECRAFT_CASE.slug);
		expect(SPACECRAFT_STORY.decisions.length).toBeLessThanOrEqual(2);
		for (const decision of SPACECRAFT_STORY.decisions) {
			expect(
				decision.options.some(option => option.verdict === 'chosen'),
				decision.question,
			).toBe(true);
			const labels = decision.options.map(option => option.label);
			expect(new Set(labels).size).toBe(labels.length);
			for (const option of decision.options) {
				expect(option.label.trim().length).toBeGreaterThan(0);
				expect(option.label.length).toBeLessThanOrEqual(12);
				expect(countSentences(option.reason)).toBe(1);
				if (option.verdict === 'rejected') expect(option.reason.trim().length).toBeGreaterThan(10);
			}
		}
	});

	it('제품 화면 이미지를 테스트 데이터로 재현한 화면으로 표시한다', () => {
		for (const screen of [SPACECRAFT_SCREEN, SPACECRAFT_PROPOSALS_SCREEN]) {
			expect(existsSync(join(process.cwd(), 'public', screen.src)), screen.src).toBe(true);
			expect(screen.kind).toBe('test-scenario');
			expect(screen.device).toBe('desktop');
			expect(screen.width).toBeGreaterThan(0);
			expect(screen.height).toBeGreaterThan(0);
			expect(screen.alt.length).toBeGreaterThan(10);
			expect(screen.caption.length).toBeGreaterThan(0);
			expect(screen.caption).not.toMatch(/20\d{2}-\d{2}-\d{2}|촬영/);
		}
		expect(SPACECRAFT_PROPOSALS_SCREEN.src).not.toBe(SPACECRAFT_SCREEN.src);
	});

	it('인쇄 지표는 실제 측정값만 싣고 결과 문단의 수치와 맞는다', () => {
		expect(SPACECRAFT_METRICS.map(metric => metric.value)).toEqual(['83명', '7명', 'LCP 1.03초']);
		expect(SPACECRAFT_METRICS[0].note).toBe('2026.12.20~12.28 GA4 집계');
		expect(SPACECRAFT_METRICS[1].note).toContain('테스트 계정 포함');
		expect(SPACECRAFT_METRICS[2].note).toBe('Cloudflare 실측');
		expect(SPACECRAFT_USAGE.ga4.views).toBe(441);
		expect(SPACECRAFT_USAGE.cloudflare.pageViews).toBe(582);
		expect(SPACECRAFT_USAGE.actions.at(-1)).toMatchObject({ value: 27, period: '2026.12.27 하루' });
		expect(SPACECRAFT_STACK.join(' · ')).toBe(
			'React 19 · TypeScript · Three.js · Vite · Zustand · Tailwind · Cloudflare Pages / Functions / D1 · Gemini API',
		);
	});

	it('운영 현황에는 이용 수치의 출처와 DWG 호환성의 현재 한계·확장 계획을 함께 담는다', () => {
		const result = SPACECRAFT_CASE.stages.find(stage => stage.id === 'result')!;

		expect(result.text).toContain('활성 사용자 83명');
		expect(result.text).toContain('12월 28일까지');
		expect(result.text).toContain('테스트 계정을 포함해 7명');
		expect(result.text).toContain('DWG 도면을 불러와 작업하고 다시 내보내는 기능은 아직 해결하지 못했으며');
		expect(result.text).toContain('추가할 계획입니다');
		expect(SPACECRAFT_CASE.serviceUrl).toBe('https://baronote.net/spaces/new');
	});
});
