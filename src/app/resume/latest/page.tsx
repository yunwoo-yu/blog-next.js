import { redirect } from 'next/navigation';

import { RESUME_PATH } from '@/constant';

/** 최신 이력서가 /resume 으로 올라가면서 옛 주소는 그쪽으로 넘긴다. */
export default function LatestResumePage() {
	redirect(RESUME_PATH);
}
