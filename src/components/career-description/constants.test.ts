import { getProductLinkLabel, getProjectDetailLabel, PROJECT_DETAIL_LABELS } from './constants';

describe('경력기술서 표시 이름', () => {
	it('아는 서비스는 정해진 홈페이지 이름을 쓰고 모르는 서비스는 이름을 붙여 만든다', () => {
		expect(getProductLinkLabel('Wello')).toBe('웰로 홈페이지');
		expect(getProductLinkLabel('Wello-biz')).toBe('웰로비즈 홈페이지');
		expect(getProductLinkLabel('Swing')).toBe('Swing 홈페이지');
	});

	it('프로젝트 상세 항목은 문제·기여·결과 순서이고 그 밖은 상세로 부른다', () => {
		expect(PROJECT_DETAIL_LABELS).toEqual(['문제', '기여', '결과']);
		expect([0, 1, 2, 3].map(getProjectDetailLabel)).toEqual(['문제', '기여', '결과', '상세']);
	});
});
