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
import { META_AUTHOR_NAME, PORTFOLIO_PATH, RESUME_ARCHIVE_PATH } from '@/constant';
import { isLocalPreviewEnabled } from '@/utils/local-preview';

export const metadata: Metadata = {
	title: `${META_AUTHOR_NAME}_프론트엔드_이력서`,
	robots: { index: false, follow: false },
};

/** 최신 이력서. 문제·판단·결과 상세는 포트폴리오(/portfolio)에 있다. */
export default function ResumePage() {
	return (
		<div className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10 md:px-16 md:py-16 print:max-w-none print:bg-white print:px-6 print:pb-0 print:pt-4">
			<nav className="mb-4 flex gap-4 text-sm print:hidden">
				<Link href={PORTFOLIO_PATH} className="underline">
					포트폴리오
				</Link>
				{isLocalPreviewEnabled() && (
					<Link href={RESUME_ARCHIVE_PATH} className="underline">
						2026년 10월 15일 이력서(로컬)
					</Link>
				)}
			</nav>
			<ResumeSheet>
				<ResumeHeader />
				<Introduce />
				<Skills />
				<Careers />
				<Projects />
				<div className="mt-16 print:mt-2">
					<Education />
					<Activities />
				</div>
			</ResumeSheet>
		</div>
	);
}
