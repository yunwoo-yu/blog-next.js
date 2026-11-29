import type { ResumeLinkProps } from '@/components/resume/ResumeLink';
import type { Activity, Careers } from '@/constant/resume';

interface ArchiveProject {
	title: string;
	date?: string;
	details: { title: string; highlights: string[]; links?: ResumeLinkProps[] }[];
}

interface ArchiveService {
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
