import type { ResumeLinkProps } from '@/components/resume/ResumeLink';
import type { Activity, Careers } from '@/constant/resume';
import { compareRecent, getProjectRange } from '@/constant/resume';

interface ArchiveProject {
	title: string;
	date?: string;
	details: { title: string; highlights: string[]; links?: ResumeLinkProps[] }[];
}

export interface ArchiveService {
	service: string;
	serviceUrl?: string;
	serviceDescription: string;
	projects: ArchiveProject[];
}

export interface ArchiveCareer
	extends Pick<
		Careers,
		'organization' | 'position' | 'startDate' | 'endDate' | 'period' | 'exitReason' | 'description' | 'techStack'
	> {
	serviceGroups: ArchiveService[];
}

export interface ArchiveResume {
	introduction: string[];
	careers: ArchiveCareer[];
	activities: Activity[];
}

const sortByRecent = <T>(list: T[], getRange: (item: T) => [start: string, end: string]) =>
	list
		.map((item, index) => ({ item, index, range: getRange(item) }))
		.sort((a, b) => compareRecent(a.range, b.range) || a.index - b.index)
		.map(({ item }) => item);

/** 서비스 안의 프로젝트는 종료일 → 시작일 순으로 최신부터, 서비스는 가장 최신 프로젝트 기준으로 정렬한다. 같으면 작성 순서. */
export const sortServiceGroups = (groups: ArchiveService[]): ArchiveService[] =>
	sortByRecent(
		groups.map(group => ({
			...group,
			projects: sortByRecent(group.projects, project => getProjectRange(project.date)),
		})),
		group => getProjectRange(group.projects[0]?.date),
	);
