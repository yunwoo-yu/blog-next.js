import { redirect } from 'next/navigation';

import { RESUME_PATH } from '@/constant';

export default function CareerPage() {
	redirect(RESUME_PATH);
}
