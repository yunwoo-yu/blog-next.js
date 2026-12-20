import Link from 'next/link';

import { CAREER_DESCRIPTION_PATH, PORTFOLIO_PATH } from '@/constant';

import Activities from './Activities';
import Careers from './Careers';
import Education from './Education';
import Introduce from './Introduce';
import Projects from './Projects';
import ResumeHeader from './ResumeHeader';
import ResumeSheet from './ResumeSheet';
import Skills from './Skills';

export default function ResumeDocument({ integrated = false }: { integrated?: boolean }) {
	return (
		<div
			className={`mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10 md:px-16 print:max-w-none print:bg-white print:p-0 ${integrated ? 'md:py-8' : 'md:py-16'}`}>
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
				{/* 통합 레이아웃은 경력(회사·프로젝트)을 소개 바로 뒤에 둬 첫 쪽에서 회사와 성과가 읽히게 하고, 기술 스택은 그 뒤로 보낸다. */}
				{!integrated && <Skills />}
				<Careers integrated={integrated} />
				{integrated ? <Skills standalone /> : <Projects />}
				<div className="mt-16 print:mt-0">
					<Education />
					<Activities />
				</div>
			</ResumeSheet>
		</div>
	);
}
