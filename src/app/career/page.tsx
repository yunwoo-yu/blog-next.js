import { redirect } from 'next/navigation';

import { RESUME_PATH } from '@/constant';

import { requireLocalResume } from '../resume/require-local-resume';

export default function CareerPage() {
	requireLocalResume();
	redirect(RESUME_PATH);
}
