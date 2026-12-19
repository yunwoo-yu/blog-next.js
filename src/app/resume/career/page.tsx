import type { Metadata } from 'next';
import Link from 'next/link';

import Activities from '@/components/career-description/Activities';
import Careers from '@/components/career-description/Careers';
import {
	getCareerDescriptionActivities,
	getCareerDescriptionCareers,
	getTotalCareer,
} from '@/components/career-description/data';
import ResumeHeader from '@/components/resume/ResumeHeader';
import ResumeSheet from '@/components/resume/ResumeSheet';
import { META_AUTHOR_NAME, PORTFOLIO_PATH, RESUME_PATH } from '@/constant';

export const metadata: Metadata = {
	title: `${META_AUTHOR_NAME}_프론트엔드_경력기술서`,
	robots: { index: false, follow: false },
};

/** 경력기술서: 이력서의 프로젝트를 문제·기여·결과로 풀어 쓴다. 본문은 포트폴리오 원문과 같은 데이터다. */
export default function CareerDescriptionPage() {
	return (
		<div
			data-career-description
			className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10 md:px-16 md:py-16 print:max-w-none print:bg-white print:p-0">
			<nav className="mb-4 flex gap-4 text-sm print:hidden">
				<Link href={RESUME_PATH} className="underline">
					이력서
				</Link>
				<Link href={PORTFOLIO_PATH} className="underline">
					포트폴리오
				</Link>
			</nav>
			<ResumeSheet className="print:!bg-white">
				<ResumeHeader documentTitle="프론트엔드 개발자 경력기술서" label="경력기술서" />
				<Careers careers={getCareerDescriptionCareers()} totalCareer={getTotalCareer()} />
				<div className="mt-16 print:mt-4">
					<Activities activities={getCareerDescriptionActivities()} />
				</div>
			</ResumeSheet>
		</div>
	);
}
