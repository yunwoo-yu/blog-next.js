import { readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ResumeHeader from '@/components/resume/ResumeHeader';
import ResumeSheet from '@/components/resume/ResumeSheet';
import { META_AUTHOR_NAME, RESUME_PATH } from '@/constant';

import { requireLocalResume } from '../../require-local-resume';
import Activities from './Activities';
import type { ArchiveResume } from './archive-data';
import Careers from './Careers';
import ResumeContainer from './ResumeContainer';

export const metadata: Metadata = {
	title: `${META_AUTHOR_NAME}_프론트엔드_이력서_2026-10-15`,
	robots: { index: false, follow: false },
};

const archiveFile = () => join(homedir(), '.local', 'share', 'blog-next', 'resume-2026-10-15.json');

export default async function ResumeArchivePage() {
	requireLocalResume();

	const source = await readFile(archiveFile(), 'utf8').catch((error: NodeJS.ErrnoException) => {
		if (error.code === 'ENOENT') notFound();
		throw error;
	});
	const resume = JSON.parse(source) as ArchiveResume;

	return (
		<div
			data-resume-archive
			className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10 md:px-16 md:py-16 print:max-w-none print:bg-white print:px-6 print:py-4">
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
			<Link href={RESUME_PATH} className="mt-4 inline-block text-sm underline print:hidden">
				최신 이력서
			</Link>
		</div>
	);
}
