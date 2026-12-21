import type { DetailCareer } from '@/portfolio/career-detail';

import CareerArticle from './CareerArticle';
import SectionContainer from './SectionContainer';

interface CareersProps {
	careers: DetailCareer[];
	/** 섹션 제목 옆에 적는 총 경력(예: 2년 7개월). */
	totalCareer?: string;
}

/**
 * 경력: 이력서(components/resume/Careers)와 같은 세로선·링 도트·머리줄로 회사와 기간을 적고,
 * 서비스별로 프로젝트를 문제·기여·결과로 풀어 쓴다.
 */
export default function Careers({ careers, totalCareer }: CareersProps) {
	return (
		<SectionContainer title="경력" aside={totalCareer && `총 ${totalCareer}`}>
			<div className="flex flex-col gap-10 border-l border-gray-300 pl-6 dark:border-gray-600 print:ml-2 print:gap-6 print:border-gray-300">
				{careers.map(career => (
					<CareerArticle key={career.organization} career={career} />
				))}
			</div>
		</SectionContainer>
	);
}
