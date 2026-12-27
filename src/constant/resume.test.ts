import RESUME, {
	type Careers,
	compareRecent,
	formatMonths,
	getCareerMonths,
	getCareerPeriod,
	getOrganizationItems,
	getOrganizationSummary,
	getProjectRange,
	getServicePeriod,
	getSkills,
	getTotalCareerDuration,
	getTotalCareerMonths,
} from './resume';

const createCareer = (overrides: Partial<Careers> = {}): Careers => ({
	organization: '',
	position: '',
	description: '',
	techStack: [],
	...overrides,
});

describe('getCareerPeriod', () => {
	it('period가 있으면 그대로 반환한다', () => {
		const career = createCareer({ period: '2023.01 ~ 2023.06' });

		expect(getCareerPeriod(career)).toEqual({
			text: '2023.01 ~ 2023.06',
			duration: '',
			isOngoing: false,
		});
	});

	it('startDate가 없으면 빈 값을 반환한다', () => {
		const career = createCareer();

		expect(getCareerPeriod(career)).toEqual({
			text: '',
			duration: '',
			isOngoing: false,
		});
	});

	it('endDate가 없으면 재직 중으로 표시한다', () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date('2026-04-01'));

		const career = createCareer({ startDate: '2025.01' });
		const result = getCareerPeriod(career);

		expect(result.isOngoing).toBe(true);
		expect(result.text).toBe('2025.01 ~ 재직 중');
		expect(result.duration).toBe('1년 3개월');

		vi.useRealTimers();
	});

	it('연+월 기간을 계산한다', () => {
		const career = createCareer({ startDate: '2023.01', endDate: '2024.03' });

		expect(getCareerPeriod(career)).toEqual({
			text: '2023.01 ~ 2024.03',
			duration: '1년 2개월',
			isOngoing: false,
		});
	});

	it('정확히 연 단위면 개월을 생략한다', () => {
		const career = createCareer({ startDate: '2023.01', endDate: '2025.01' });

		expect(getCareerPeriod(career).duration).toBe('2년');
	});

	it('1년 미만이면 개월만 표시한다', () => {
		const career = createCareer({ startDate: '2025.01', endDate: '2025.05' });

		expect(getCareerPeriod(career).duration).toBe('4개월');
	});

	it('일 단위 종료일을 그대로 표시하고 월 기준 기간을 계산한다', () => {
		const career = createCareer({ startDate: '2025.11', endDate: '2026.06.15' });

		expect(getCareerPeriod(career)).toEqual({
			text: '2025.11 ~ 2026.06.15',
			duration: '7개월',
			isOngoing: false,
		});
	});
});

describe('프로젝트 날짜 helper', () => {
	it('시작~종료와 단일 월을 [시작, 종료]로 나눈다', () => {
		expect(getProjectRange('2025.12 ~ 2026.01')).toEqual(['2025.12', '2026.01']);
		expect(getProjectRange('2026.04')).toEqual(['2026.04', '2026.04']);
		expect(getProjectRange(undefined)).toEqual(['', '']);
	});

	it('종료일 → 시작일 순으로 최신이 앞에 오고 날짜 없는 쪽이 뒤로 간다', () => {
		const ranges = [
			getProjectRange('2025.01 ~ 2025.08'),
			getProjectRange(undefined),
			getProjectRange('2025.06 ~ 2025.08'),
			getProjectRange('2026.03'),
		];

		expect([...ranges].sort(compareRecent)).toEqual([
			['2026.03', '2026.03'],
			['2025.06', '2025.08'],
			['2025.01', '2025.08'],
			['', ''],
		]);
	});

	it('서비스 기간은 가장 이른 시작부터 가장 늦은 종료까지다', () => {
		const item = (date: string) => ({ title: date, caseSlug: 'x', date, heading: '', summary: '', highlights: [] });

		expect(getServicePeriod({ items: [item('2026.02 ~ 2026.05'), item('2025.12 ~ 2026.01'), item('2026.04')] })).toBe(
			'2025.12 ~ 2026.05',
		);
		expect(getServicePeriod({ items: [item('2026.03')] })).toBe('2026.03');
	});
});

describe('경력 요약 helper', () => {
	it('경력 개월 수를 센다', () => {
		expect(getCareerMonths(createCareer({ startDate: '2023.08', endDate: '2025.08' }))).toBe(24);
		expect(getCareerMonths(createCareer({ startDate: '2025.11', endDate: '2026.06' }))).toBe(7);
	});

	it('기간이 없는 경력은 0개월로 센다', () => {
		expect(getCareerMonths(createCareer())).toBe(0);
		expect(getCareerMonths(createCareer({ period: '2023.01 ~ 2023.06' }))).toBe(0);
	});

	it('모든 경력의 개월 수를 더한 총 경력과 기간 문자열을 만든다', () => {
		const careers = [
			createCareer({ startDate: '2023.08', endDate: '2025.08' }),
			createCareer({ startDate: '2025.11', endDate: '2026.06' }),
		];

		expect(getTotalCareerMonths(careers)).toBe(31);
		expect(getTotalCareerDuration(careers)).toBe('2년 7개월');
	});

	it('경력을 넘기지 않으면 이력서 경력 전체의 합을 쓴다', () => {
		const months = RESUME.careers.reduce((sum, career) => sum + getCareerMonths(career), 0);

		expect(getTotalCareerMonths()).toBe(months);
		expect(getTotalCareerDuration()).toBe(formatMonths(months));
	});

	it('회사별 프로젝트 수와 서비스별 개수를 센다', () => {
		const summary = getOrganizationSummary(RESUME.projects, '웰로');

		expect(summary.projects).toBe(summary.services.length);
		expect(summary.total).toBe(summary.services.reduce((sum, { count }) => sum + count, 0));
		expect(summary.services.map(({ service }) => service)).toEqual(
			RESUME.projects.filter(project => project.organization === '웰로').map(project => project.service),
		);
		expect(getOrganizationSummary(RESUME.projects, '없는 회사')).toEqual({ projects: 0, total: 0, services: [] });
	});
});

describe('getSkills', () => {
	it('버전을 떼고 대소문자 구분 없이 중복을 합친다', () => {
		const careers = [
			{ techStack: ['React 19', 'Next.js 16', 'TanStack Query v5', 'TypeScript'] },
			{ techStack: ['React', 'Next.js 15', 'TanStack Query', 'NestJS'] },
		];

		expect(getSkills(careers)).toEqual(['React', 'Next.js', 'TanStack Query', 'TypeScript', 'NestJS']);
	});

	it('실제 경력의 기술을 최근 경력 순서로 모은다', () => {
		const skills = getSkills(RESUME.careers);

		expect(skills.slice(0, 3)).toEqual(['React', 'Next.js', 'TypeScript']);
		expect(skills).toContain('NestJS');
	});
});

describe('getOrganizationItems', () => {
	it('한 회사의 항목을 서비스 구분 없이 최신순으로 펼친다', () => {
		for (const career of RESUME.careers) {
			const entries = getOrganizationItems(RESUME.projects, career.organization);
			const ranges = entries.map(({ item }) => getProjectRange(item.date));
			const expected = RESUME.projects
				.filter(project => project.organization === career.organization)
				.reduce((total, project) => total + project.items.length, 0);

			expect(entries, career.organization).toHaveLength(expected);
			expect(ranges, career.organization).toEqual([...ranges].sort(compareRecent));
		}
	});

	it('각 항목에 소속 서비스를 붙인다', () => {
		const entries = getOrganizationItems(RESUME.projects, '웰로');

		expect(entries.find(({ item }) => item.title.startsWith('Next.js·Vue'))?.service).toBe('Wello 통합 어드민');
	});
});

describe('이력서 공개 문구', () => {
	it('퇴사 사유는 이력서 경력에 사용자가 확정한 문구 그대로 싣는다', () => {
		const reasons = Object.fromEntries(RESUME.careers.map(career => [career.organization, career.exitReason]));

		expect(reasons).toEqual({ 웰로: '경영 악화로 인한 구조조정', 살린: '경영 악화로 인한 권고사직' });
	});
});

describe('이력서 프로젝트 데이터', () => {
	const items = RESUME.projects.flatMap(project => project.items);

	it('서비스는 최신 작업 순이고 서비스 안의 항목도 최신순이다', () => {
		const ranges = RESUME.projects.map(project => getProjectRange(getServicePeriod(project)));

		expect(ranges, '서비스 순서').toEqual([...ranges].sort(compareRecent));
		for (const project of RESUME.projects) {
			const itemRanges = project.items.map(item => getProjectRange(item.date));

			expect(itemRanges, project.service).toEqual([...itemRanges].sort(compareRecent));
		}
	});

	it('프로젝트는 모두 실제 경력의 조직에 속하고 제목이 겹치지 않는다', () => {
		const organizations = RESUME.careers.map(career => career.organization);

		for (const project of RESUME.projects) expect(organizations, project.service).toContain(project.organization);
		expect(new Set(items.map(item => item.title)).size).toBe(items.length);
	});

	it('서비스마다 역할과 사용 기술이 있고 항목은 포트폴리오 사례 slug 를 가진다', () => {
		for (const project of RESUME.projects) {
			expect(project.role.length, project.service).toBeGreaterThan(0);
			expect(project.techStack.length, project.service).toBeGreaterThan(0);
			for (const item of project.items) {
				if (item.caseSlug) expect(item.caseSlug, item.title).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
			}
		}
	});

	it('작업량 수치(개수·줄 수)는 이력서 문구에 쓰지 않는다(포트폴리오 상세에 둔다)', () => {
		for (const item of items) {
			expect(item.summary, item.title).not.toMatch(/\d[\d,]*\s*(개 (파일|API|라우트)|줄)/);
		}
	});

	it('각 항목은 1~2줄 요약이고 강조 문구 1~2개가 요약에 실제로 들어 있다', () => {
		for (const item of items) {
			expect(item.summary.length, item.title).toBeLessThanOrEqual(200);
			expect(item.highlights.length, item.title).toBeGreaterThanOrEqual(1);
			expect(item.highlights.length, item.title).toBeLessThanOrEqual(2);
			for (const highlight of item.highlights) {
				expect(item.summary.includes(highlight), `[${item.title}] 요약에 없는 강조 문구: ${highlight}`).toBe(true);
			}
		}
	});

	it('항목마다 훑어보기 좋은 짧은 소제목을 맨 앞에 둔다', () => {
		for (const item of items) {
			expect(item.heading.trim(), item.title).toBe(item.heading);
			expect(item.heading.length, item.title).toBeGreaterThan(0);
			expect(item.heading.length, item.title).toBeLessThanOrEqual(18);
			expect(item.heading, item.title).not.toMatch(/[[\]]|→/);
		}
		expect(new Set(items.map(item => item.heading)).size, '소제목은 항목을 가른다').toBe(items.length);
	});

	it('요약은 쉼표로 이어 붙이지 않고 짧은 문장으로 끊는다(괄호 안 출처 표기는 예외)', () => {
		for (const item of items) {
			expect(item.summary.replace(/\([^)]*\)/g, ''), item.title).not.toContain(',');
		}
	});

	it('담당하지 않은 일은 괄호 면책 문구로 덧붙이지 않고 문장 안에서 역할을 드러낸다', () => {
		for (const item of items) {
			expect(item.summary, item.title).not.toMatch(/담당하지 않|하지 않았음|제외\)/);
		}
	});

	it('소제목은 무엇을 했는지 동작(구축·구현·개선 등)으로 끝나 역할이 드러난다', () => {
		for (const item of items) {
			expect(item.heading, item.title).toMatch(/(구축|구현|개선|수정|조치|감축|전환|개발|업그레이드|최적화)$/);
		}
	});
});

describe('AI Talker 항목', () => {
	it('대화 화면·운영 CMS·고객사별 SSR 메타데이터를 항목으로 나누고, 첫 항목만 포트폴리오 사례를 가진다', () => {
		const project = RESUME.projects.find(project => project.service === 'AI Talker')!;

		expect(project.items.map(item => item.heading)).toEqual([
			'AI 챗봇 대화 기능 개발',
			'RAG 챗봇 운영 CMS 개발',
			'고객사별 SSR 메타데이터 구축',
		]);
		expect(project.items.map(item => item.caseSlug)).toEqual(['ai-chatbot-cms', undefined, undefined]);
		for (const item of project.items) expect(item.date, item.heading).toBe('2025.01 ~ 2025.08');

		const [chat, cms, ssr] = project.items;
		for (const fact of ['스트리밍', '읽던 위치를 유지', '역방향 무한스크롤'])
			expect(chat.summary, fact).toContain(fact);
		for (const fact of ['프롬프트', 'File Search', '벡터 스토어', '방문자·대화 통계'])
			expect(cms.summary, fact).toContain(fact);
		// 본인 몫이 작거나 근거 없는 영역은 쓰지 않는다(portfolio/content-rules.test.ts 와 같은 결정).
		expect(cms.summary).not.toMatch(/모델 설정|비용 통계|광고/);
		for (const fact of ['고객사 코드', '서버에서 메타데이터·Open Graph', '프론트엔드 재배포 없이 반영']) {
			expect(ssr.summary, fact).toContain(fact);
		}
		// SSR 전환을 직접 했는지는 원문끼리 엇갈려 확인 전까지 '전환'으로 쓰지 않는다.
		expect(ssr.summary).not.toContain('전환');
	});
});

describe('Swing 항목', () => {
	it('서비스 웹 단독 개발에 더해 공통 보일러플레이트·CMS UI 패키지 구축을 따로 적는다', () => {
		const project = RESUME.projects.find(project => project.service === 'Swing')!;

		expect(project.items.map(item => item.heading)).toEqual(['서비스 웹 단독 개발', '보일러플레이트·UI 패키지 구축']);
		const [, boilerplate] = project.items;
		expect(boilerplate.caseSlug).toBeUndefined();
		expect(boilerplate.date).toBe('2024.01 ~ 2024.07');
		for (const fact of ['Webpack 5', 'Vite', 'CMS UI 패키지']) expect(boilerplate.summary, fact).toContain(fact);
	});
});
