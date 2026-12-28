import { WORK_PRINCIPLES } from '@/constant/work-principles';
import { WORK_METHOD, WORK_METHOD_TITLE } from './method';
import { splitSentences } from './print';

describe('일하는 방식 블록', () => {
	it('네 항목이고 소제목이 겹치지 않는다', () => {
		expect(WORK_METHOD_TITLE).toBe('일하는 방식');
		expect(WORK_METHOD).toHaveLength(4);
		expect(new Set(WORK_METHOD.map(item => item.heading)).size).toBe(WORK_METHOD.length);
		for (const item of WORK_METHOD) expect(item.heading.trim().length, item.heading).toBeGreaterThan(0);
	});

	it('본문은 두 문장 이하이고 120자를 넘지 않는다', () => {
		for (const item of WORK_METHOD) {
			expect(splitSentences(item.body).length, item.heading).toBeLessThanOrEqual(2);
			expect(item.body.length, item.heading).toBeLessThanOrEqual(120);
		}
	});

	it('이력서와 같은 원문으로 개발 원칙과 AI 활용 방식을 두 항목씩 보여 준다', () => {
		expect(WORK_METHOD).toEqual(WORK_PRINCIPLES.map(({ heading, text }) => ({ heading, body: text })));
		const [problem, measurement, parallel, review] = WORK_METHOD;
		expect(problem.body).toContain('원인');
		expect(measurement.body).toContain('전후를 비교');
		expect(parallel.body).toContain('git worktree');
		expect(review.body).toContain('diff');
	});

	it('사례 목록과 섞이지 않는다(사례는 이력서 프로젝트를 참조한다)', () => {
		expect(WORK_METHOD.every(item => !('slug' in item))).toBe(true);
	});
});
