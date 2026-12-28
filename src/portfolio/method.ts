import { WORK_PRINCIPLE_TITLE, WORK_PRINCIPLES } from '@/constant/work-principles';

/** 이력서·포트폴리오 화면과 인쇄가 같은 내용을 쓴다. */
export const WORK_METHOD_TITLE = WORK_PRINCIPLE_TITLE;

export interface WorkMethod {
	/** 굵게 서는 한 줄. 무엇을 하는지 동작으로 끝낸다. */
	heading: string;
	/** 두 문장 이하. 실제로 한 일만 쓴다(테스트가 문장 수를 검사). */
	body: string;
}

/** 구체적인 경력 사례와 분리된 공통 작업 원칙. */
export const WORK_METHOD: readonly WorkMethod[] = WORK_PRINCIPLES.map(({ heading, text }) => ({ heading, body: text }));
