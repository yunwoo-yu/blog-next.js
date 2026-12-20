import type { Metadata } from 'next';

import ResumeDocument from '@/components/resume/ResumeDocument';
import { META_AUTHOR_NAME } from '@/constant';

export const metadata: Metadata = {
	title: `${META_AUTHOR_NAME}_프론트엔드_이력서`,
	robots: { index: false, follow: false },
};

/** 최신 이력서. 프로젝트별 문제·기여·결과는 경력기술서(/resume/career)와 포트폴리오(/portfolio)에 있다. */
export default function ResumePage() {
	return <ResumeDocument integrated={process.env.NODE_ENV === 'development'} />;
}
