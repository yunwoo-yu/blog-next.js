import { WORK_METHOD, WORK_METHOD_TITLE } from './method';
import { splitSentences } from './print';

describe('일하는 방식 블록', () => {
	it('세 줄이고 소제목이 겹치지 않는다', () => {
		expect(WORK_METHOD_TITLE).toBe('일하는 방식');
		expect(WORK_METHOD).toHaveLength(3);
		expect(new Set(WORK_METHOD.map(item => item.heading)).size).toBe(WORK_METHOD.length);
		for (const item of WORK_METHOD) expect(item.heading.trim().length, item.heading).toBeGreaterThan(0);
	});

	it('본문은 두 문장 이하이고 120자를 넘지 않는다', () => {
		for (const item of WORK_METHOD) {
			expect(splitSentences(item.body).length, item.heading).toBeLessThanOrEqual(2);
			expect(item.body.length, item.heading).toBeLessThanOrEqual(120);
		}
	});

	it('범위 분리·기계 판정·사람 결정을 각각 한 줄로 둔다', () => {
		const [scope, gate, human] = WORK_METHOD;

		expect(scope.body).toContain('작업 지시서');
		expect(gate.body).toContain('트리 해시');
		expect(gate.body).toContain('평가 세션');
		expect(human.body).toContain('diff');
		expect(human.body).toContain('push 전');
	});

	it('사례 목록과 섞이지 않는다(사례는 이력서 프로젝트를 참조한다)', () => {
		expect(WORK_METHOD.every(item => !('slug' in item))).toBe(true);
	});
});
