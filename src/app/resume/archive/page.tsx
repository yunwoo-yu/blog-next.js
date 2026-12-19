import { redirect } from 'next/navigation';

import { CAREER_DESCRIPTION_PATH } from '@/constant';

/** 2026-10-15 이력서가 있던 주소. 같은 내용을 경력기술서로 옮겼으므로 그쪽으로 넘긴다. */
export default function ResumeArchivePage() {
	redirect(CAREER_DESCRIPTION_PATH);
}
