/** 프로젝트 상세 항목 이름. 상세가 세 개면 문제·기여·결과 순서로 붙는다. */
export const PROJECT_DETAIL_LABELS = ['문제', '기여', '결과'] as const;

/** 서비스 이름별 홈페이지 링크 문구. 새 서비스를 추가할 때는 이 표만 고치면 된다. */
export const PRODUCT_LINK_LABELS: Record<string, string> = {
	Wello: '웰로 홈페이지',
	'Wello-biz': '웰로비즈 홈페이지',
};

export const getProductLinkLabel = (title: string) => PRODUCT_LINK_LABELS[title] ?? `${title} 홈페이지`;

/** 순서에 맞는 프로젝트 상세 항목 이름. 정해진 이름이 없으면 '상세'. */
export const getProjectDetailLabel = (index: number) => PROJECT_DETAIL_LABELS[index] ?? '상세';
