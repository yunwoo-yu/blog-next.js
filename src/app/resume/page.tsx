import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ResumeHeader from '@/components/resume/ResumeHeader';
import ResumeSheet from '@/components/resume/ResumeSheet';
import { META_AUTHOR_NAME, PORTFOLIO_PATH, RESUME_LATEST_PATH } from '@/constant';
import { isLocalPreviewEnabled } from '@/utils/local-preview';

import Activities from './_october/Activities';
import type { ArchiveResume } from './_october/archive-data';
import Careers from './_october/Careers';
import ResumeContainer from './_october/ResumeContainer';

export const metadata: Metadata = {
	title: `${META_AUTHOR_NAME}_프론트엔드_이력서`,
	robots: { index: false, follow: false },
};

/** 공개 이력서: 2026-10-15 버전을 저장소의 JSON에서 읽어 그린다. */
const resumeFile = join(process.cwd(), 'data', 'resume-2026-10-15.json');

export default async function ResumePage() {
	const source = await readFile(resumeFile, 'utf8').catch((error: NodeJS.ErrnoException) => {
		if (error.code === 'ENOENT') notFound();
		throw error;
	});
	const resume = JSON.parse(source) as ArchiveResume;

	return (
		<div
			data-resume-archive
			className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10 md:px-16 md:py-16 print:max-w-none print:bg-white print:px-6 print:py-4">
			{isLocalPreviewEnabled() && (
				<nav className="mb-4 flex gap-4 text-sm print:hidden">
					<Link href={RESUME_LATEST_PATH} className="underline">
						최신 이력서(로컬)
					</Link>
					<Link href={PORTFOLIO_PATH} className="underline">
						포트폴리오(로컬)
					</Link>
				</nav>
			)}
			<ResumeSheet className="print:!bg-white">
				<ResumeHeader />
				<ResumeContainer title="자기소개" titleClassName="mt-6 print:mt-2">
					<div className="flex flex-col gap-3 text-sm leading-7 text-gray-700 dark:text-gray-200 print:!text-gray-800">
						{resume.introduction.map(paragraph => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
				</ResumeContainer>
				<Careers careers={resume.careers} />
				<div className="mt-16 print:mt-8">
					<Activities activities={resume.activities} />
				</div>
			</ResumeSheet>
		</div>
	);
}
