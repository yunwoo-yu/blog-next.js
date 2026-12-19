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
import { CAREER_DESCRIPTION_PATH, META_AUTHOR_NAME, PORTFOLIO_PATH } from '@/constant';

export const metadata: Metadata = {
	title: `${META_AUTHOR_NAME}_프론트엔드_이력서`,
	robots: { index: false, follow: false },
};

/** 최신 이력서. 프로젝트별 문제·기여·결과는 경력기술서(/resume/career)와 포트폴리오(/portfolio)에 있다. */
export default function ResumePage() {
	return (
		<div className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10 md:px-16 md:py-16 print:max-w-none print:bg-white print:p-0">
			<nav className="mb-4 flex gap-4 text-sm print:hidden">
				<Link href={PORTFOLIO_PATH} className="underline">
					포트폴리오
				</Link>
				<Link href={CAREER_DESCRIPTION_PATH} className="underline">
					경력기술서
				</Link>
			</nav>
			<ResumeSheet>
				<ResumeHeader />
				<Introduce />
				<Skills />
				<Careers />
				<Projects />
				<div className="mt-16 print:mt-0">
					<Education />
					<Activities />
				</div>
			</ResumeSheet>
		</div>
	);
}
