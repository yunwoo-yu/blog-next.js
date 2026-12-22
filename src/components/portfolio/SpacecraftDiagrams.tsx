import type { ReactNode } from 'react';

type IconName = 'pages' | 'browser' | 'functions' | 'gemini' | 'oauth' | 'd1';

/** 인프라 노드 위에 얹는 인라인 SVG 아이콘. 외부 파일이나 네트워크 요청 없이 24격자 한 벌로 그린다. */
const NODE_ICONS: Record<IconName, ReactNode> = {
	pages: (
		<>
			<path d="M7 18h10a4 4 0 0 0 .8-7.92 5.5 5.5 0 0 0-10.6-1.2A4 4 0 0 0 7 18Z" />
			<path d="M12 15.5v-4.2" />
			<path d="m9.9 13.4 2.1-2.1 2.1 2.1" />
		</>
	),
	browser: (
		<>
			<rect x="3" y="4.5" width="18" height="15" rx="2" />
			<path d="M3 9h18" />
			<path d="M6.2 6.8h.01" />
			<path d="M8.7 6.8h.01" />
		</>
	),
	functions: <path d="M13 2.5 5.2 13.2h5.6L10 21.5l8.8-11.6h-5.6L13 2.5Z" />,
	gemini: (
		<>
			<path d="M11 2.5c.5 4.4 3 6.9 7.5 7.5-4.5.6-7 3.1-7.5 7.5-.5-4.4-3-6.9-7.5-7.5 4.5-.6 7-3.1 7.5-7.5Z" />
			<path d="M18.8 15.5c.2 1.5 1 2.3 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.2 2.3-1 2.5-2.5Z" />
		</>
	),
	oauth: (
		<>
			<rect x="5" y="10.5" width="14" height="10.5" rx="2" />
			<path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7" />
			<path d="M12 14.8v2.4" />
		</>
	),
	d1: (
		<>
			<ellipse cx="12" cy="5.8" rx="7" ry="2.8" />
			<path d="M5 5.8v6.2c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V5.8" />
			<path d="M5 12v6.2c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V12" />
		</>
	),
};

const NodeIcon = ({ name }: { name: IconName }) => (
	<span
		aria-hidden="true"
		className="inline-flex h-[24px] w-[24px] flex-none items-center justify-center rounded-[6px] bg-pf-blue-50 text-pf-blue-700 print:rounded-[1.5mm]">
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={1.8}
			strokeLinecap="round"
			strokeLinejoin="round"
			focusable="false"
			className="h-[18px] w-[18px]">
			{NODE_ICONS[name]}
		</svg>
	</span>
);

const CONNECTIONS: readonly { action: string; service: string; detail: string; icon: IconName }[] = [
	{ action: '자연어 구조화 요청', service: 'Gemini API', detail: '치수·가구·예산을 구조화', icon: 'gemini' },
	{
		action: '소셜 로그인',
		service: 'Google · 카카오 OAuth',
		detail: '로그인에 필요한 사용자 정보 확인',
		icon: 'oauth',
	},
	{ action: '프로젝트 저장·조회', service: 'Cloudflare D1', detail: '계정별 공간과 배치 저장', icon: 'd1' },
];

const FLOW = [
	{ title: '입력 해석', detail: '치수·가구·예산을 읽고, Gemini를 쓸 수 없으면 브라우저 파서로 해석합니다.' },
	{ title: '배치 생성', detail: '가구를 놓을 후보를 만들고 경계·충돌·출입문 여유와 통로 폭을 검사합니다.' },
	{ title: '3D 확인·편집', detail: '통로 폭이 부족하면 경고를 표시하고, 가구를 옮긴 뒤 배치를 다시 검사합니다.' },
	{ title: '가견적·공유', detail: '품목과 면적으로 비용을 계산하고, 배치를 공유하거나 A4 가견적서로 출력합니다.' },
] as const;

const SERVICE_CLASS =
	'w-full rounded-lg border border-pf-line bg-pf-gray-50 px-3 py-2.5 text-center print:rounded-[2mm] print:px-[3mm] print:py-[3.5mm]';

const ServiceNode = ({ name, detail, icon }: { name: string; detail: string; icon: IconName }) => (
	<div className={SERVICE_CLASS}>
		<span className="flex items-center justify-center gap-1.5">
			<NodeIcon name={icon} />
			<strong className="font-bold text-pf-gray-900">{name}</strong>
		</span>
		<span className="mt-0.5 block text-[0.91em] text-pf-gray-700">{detail}</span>
	</div>
);

const DownArrow = ({ label }: { label: string }) => (
	<div className="flex flex-col items-center py-1 text-center text-[0.85em] font-medium text-pf-gray-700 print:py-[3mm]">
		<span aria-hidden="true" className="font-bold leading-tight text-pf-blue-700">
			↓
		</span>
		<span>{label}</span>
	</div>
);

const SpacecraftDiagrams = () => (
	<div className="space-y-10 text-[15px] leading-[1.5] print:space-y-[12mm] print:text-[10pt]">
		<section aria-labelledby="spacecraft-infrastructure">
			<h3 id="spacecraft-infrastructure" className="text-lg font-bold text-pf-gray-900 print:text-[12pt]">
				인프라 구조
			</h3>
			<div className="mt-3 break-inside-avoid rounded-xl border border-pf-line p-3 print:rounded-none print:p-[5.5mm]">
				<div className="mx-auto max-w-[360px]">
					<ServiceNode name="Cloudflare Pages" detail="Vite로 빌드한 웹 앱 배포" icon="pages" />
					<DownArrow label="정적 앱 제공" />
					<ServiceNode name="브라우저" detail="React · Three.js · 배치와 검증·가견적 계산" icon="browser" />
					<DownArrow label="AI 해석·인증·저장 API 요청" />
					<ServiceNode
						name="Cloudflare Pages Functions"
						detail="외부 서비스 호출과 계정별 공간 관리"
						icon="functions"
					/>
				</div>
				<ul
					aria-label="Pages Functions 연결 대상"
					className="relative mt-3 grid gap-x-2 gap-y-3 before:absolute before:-top-3 before:left-1/2 before:hidden before:h-3 before:border-l before:border-pf-line after:absolute after:inset-x-[16.67%] after:top-0 after:hidden after:border-t after:border-pf-line sm:grid-cols-3 sm:before:block sm:after:block print:grid-cols-3 print:before:block print:after:block">
					{CONNECTIONS.map(({ action, service, detail, icon }) => (
						<li key={service} className="flex min-w-0 flex-col">
							<DownArrow label={action} />
							<div className="flex flex-1">
								<ServiceNode name={service} detail={detail} icon={icon} />
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>

		<section aria-labelledby="spacecraft-implementation">
			<h3 id="spacecraft-implementation" className="text-lg font-bold text-pf-gray-900 print:text-[12pt]">
				입력부터 배치·가견적까지
			</h3>
			<ol className="mt-3 grid break-inside-avoid list-none gap-5 sm:grid-cols-4 print:grid-cols-4 print:gap-[5mm]">
				{FLOW.map(({ title, detail }, index) => (
					<li
						key={title}
						className="relative min-w-0 rounded-lg border border-pf-line bg-pf-gray-50 px-3 py-2.5 print:rounded-[2mm] print:px-[2.5mm] print:py-[2.5mm]">
						<p className="font-bold text-pf-gray-900">
							<span className="mr-1.5 tabular-nums text-pf-blue-700">{index + 1}.</span>
							{title}
						</p>
						<p className="mt-1 text-[0.91em] text-pf-gray-700">{detail}</p>
						{index < FLOW.length - 1 && (
							<span
								aria-hidden="true"
								className="absolute -bottom-5 left-1/2 -translate-x-1/2 rotate-90 font-bold text-pf-blue-700 sm:-right-[1.05rem] sm:bottom-auto sm:left-auto sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2 sm:rotate-0 print:-right-[4.5mm] print:bottom-auto print:left-auto print:top-1/2 print:translate-x-0 print:-translate-y-1/2 print:rotate-0">
								→
							</span>
						)}
					</li>
				))}
			</ol>
		</section>
	</div>
);

export default SpacecraftDiagrams;
