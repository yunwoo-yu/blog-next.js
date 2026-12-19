import { compareRecent, getProjectRange } from '@/constant/resume';
import type { ServiceGroup } from '@/portfolio/career-detail';

const sortByRecent = <T>(list: T[], getRange: (item: T) => [start: string, end: string]) =>
	list
		.map((item, index) => ({ item, index, range: getRange(item) }))
		.sort((a, b) => compareRecent(a.range, b.range) || a.index - b.index)
		.map(({ item }) => item);

/** 서비스 안의 프로젝트는 종료일 → 시작일 순으로 최신부터, 서비스는 가장 최신 프로젝트 기준으로 정렬한다. 같으면 작성 순서. */
export const sortServiceGroups = (groups: ServiceGroup[]): ServiceGroup[] =>
	sortByRecent(
		groups.map(group => ({
			...group,
			projects: sortByRecent(group.projects, project => getProjectRange(project.date)),
		})),
		group => getProjectRange(group.projects[0]?.date),
	);
