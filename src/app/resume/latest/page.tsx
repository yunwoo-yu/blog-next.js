import type { Metadata } from 'next';
import Link from 'next/link';

import Activities from '@/components/resume/Activities';
import Careers from '@/components/resume/Careers';
import Education from '@/components/resume/Education';
import Introduce from '@/components/resume/Introduce';
import Projects from '@/components/resume/Projects';
import ResumeHeader from '@/components/resume/ResumeHeader';
import ResumeSheet from '@/components/resume/ResumeSheet';
import Skills from '@/components/resume/Skills';
import { META_AUTHOR_NAME, RESUME_PATH } from '@/constant';
import { requireLocalPreview } from '@/utils/local-preview';

export const metadata: Metadata = {
	title: `${META_AUTHOR_NAME}_프론트엔드_이력서_최신`,
	robots: { index: false, follow: false },
};

/** 작업 중인 최신 이력서. 로컬 개발 서버에서만 연다. */
export default function LatestResumePage() {
	requireLocalPreview();

	return (
		<div className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10 md:px-16 md:py-16 print:max-w-none print:bg-white print:px-6 print:pb-0 print:pt-4">
			<Link href={RESUME_PATH} className="mb-4 inline-block text-sm underline print:hidden">
				공개 이력서(2026년 10월 15일 버전)
			</Link>
			<ResumeSheet>
				<ResumeHeader />
				<Introduce />
				<Skills />
				<Careers />
				<Projects />
				<div className="mt-16 print:mt-4">
					<Education />
					<Activities />
				</div>
			</ResumeSheet>
		</div>
	);
}
