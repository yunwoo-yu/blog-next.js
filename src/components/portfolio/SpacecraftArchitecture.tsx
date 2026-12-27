import type { ReactNode, SVGProps } from 'react';

/** 24격자 인라인 SVG 아이콘 이름. 모든 아이콘은 외부 파일·CDN 없이 이 파일의 도형 한 벌로 그린다. */
export type ArchIconName =
	| 'user'
	| 'chat'
	| 'braces'
	| 'plan'
	| 'cube'
	| 'cloud'
	| 'bolt'
	| 'database'
	| 'sparkle'
	| 'lock'
	| 'chart'
	| 'browser'
	| 'globe'
	| 'shield'
	| 'move'
	| 'document'
	| 'share'
	| 'chevron';

/** 24×24 격자 위의 도형만 둔다. 색·굵기·크기는 ArchIcon 이 정한다. */
const ICON_SHAPES: Record<ArchIconName, ReactNode> = {
	user: (
		<>
			<circle cx="12" cy="8.2" r="3.5" />
			<path d="M5 19.8c.8-3.5 3.5-5.4 7-5.4s6.2 1.9 7 5.4" />
		</>
	),
	chat: (
		<>
			<path d="M4 5.2h16v11.2H10.2L6 19.6v-3.2H4z" />
			<path d="M8 9.4h8" />
			<path d="M8 12.6h5" />
		</>
	),
	braces: (
		<>
			<path d="M8.6 3.8c-2 0-2.6 1.2-2.6 3.1v2.3c0 1.2-.6 1.9-1.9 2.4 1.3.5 1.9 1.2 1.9 2.4v2.3c0 1.9.6 3.1 2.6 3.1" />
			<path d="M15.4 3.8c2 0 2.6 1.2 2.6 3.1v2.3c0 1.2.6 1.9 1.9 2.4-1.3.5-1.9 1.2-1.9 2.4v2.3c0 1.9-.6 3.1-2.6 3.1" />
			<path d="M10.6 12h2.8" />
		</>
	),
	plan: (
		<>
			<rect x="3.5" y="4.5" width="17" height="15" rx="1.6" />
			<path d="M3.5 11.2h7.4V4.5" />
			<path d="M10.9 19.5v-5.6h9.6" />
		</>
	),
	cube: (
		<>
			<path d="M12 3.2 20 7.7v8.6L12 20.8 4 16.3V7.7z" />
			<path d="M4 7.7l8 4.5 8-4.5" />
			<path d="M12 12.2v8.6" />
		</>
	),
	cloud: (
		<>
			<path d="M7 18h10a4 4 0 0 0 .8-7.92 5.5 5.5 0 0 0-10.6-1.2A4 4 0 0 0 7 18Z" />
			<path d="M12 15.5v-4.2" />
			<path d="m9.9 13.4 2.1-2.1 2.1 2.1" />
		</>
	),
	bolt: <path d="M13 2.5 5.2 13.2h5.6L10 21.5l8.8-11.6h-5.6L13 2.5Z" />,
	database: (
		<>
			<ellipse cx="12" cy="5.8" rx="7" ry="2.8" />
			<path d="M5 5.8v6.2c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V5.8" />
			<path d="M5 12v6.2c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V12" />
		</>
	),
	sparkle: (
		<>
			<path d="M11 2.5c.5 4.4 3 6.9 7.5 7.5-4.5.6-7 3.1-7.5 7.5-.5-4.4-3-6.9-7.5-7.5 4.5-.6 7-3.1 7.5-7.5Z" />
			<path d="M18.8 15.5c.2 1.5 1 2.3 2.5 2.5-1.5.2-2.3 1-2.5 2.5-.2-1.5-1-2.3-2.5-2.5 1.5-.2 2.3-1 2.5-2.5Z" />
		</>
	),
	lock: (
		<>
			<rect x="5" y="10.5" width="14" height="10.5" rx="2" />
			<path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7" />
			<path d="M12 14.8v2.4" />
		</>
	),
	chart: (
		<>
			<path d="M4 20h16" />
			<path d="M7.6 20v-6.2" />
			<path d="M12 20V9.2" />
			<path d="M16.4 20V5.4" />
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
	globe: (
		<>
			<circle cx="12" cy="12" r="8.5" />
			<path d="M3.5 12h17" />
			<path d="M12 3.5c2.6 2.4 3.9 5.3 3.9 8.5s-1.3 6.1-3.9 8.5c-2.6-2.4-3.9-5.3-3.9-8.5S9.4 5.9 12 3.5z" />
		</>
	),
	shield: (
		<>
			<path d="M12 3.2 19 6v5.4c0 4.3-2.8 7.6-7 9.4-4.2-1.8-7-5.1-7-9.4V6z" />
			<path d="m8.8 12.1 2.2 2.2 4.2-4.4" />
		</>
	),
	move: (
		<>
			<path d="M12 3.5v17M3.5 12h17" />
			<path d="m9.5 6 2.5-2.5L14.5 6M9.5 18l2.5 2.5L14.5 18M6 9.5 3.5 12 6 14.5M18 9.5 20.5 12 18 14.5" />
		</>
	),
	document: (
		<>
			<path d="M6 3.5h8l4 4v13H6z" />
			<path d="M14 3.5v4h4M9 11h6M9 15h6" />
		</>
	),
	share: (
		<>
			<circle cx="6" cy="12" r="2.5" />
			<circle cx="17.5" cy="6" r="2.5" />
			<circle cx="17.5" cy="18" r="2.5" />
			<path d="m8.3 10.9 6.9-3.8M8.3 13.1l6.9 3.8" />
		</>
	),
	chevron: <path d="m9 5 7 7-7 7" />,
};

interface ArchIconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
	name: ArchIconName;
}

/**
 * 아이콘 하나를 24×24 인라인 SVG 로 그린다. HTML 안에서는 독립 svg 로, 다이어그램 안에서는
 * x·y·width·height 를 넘겨 중첩 svg 로 쓴다. 장식이므로 보조기기에서 숨긴다.
 */
export const ArchIcon = ({ name, ...props }: ArchIconProps) => (
	<svg
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		strokeWidth={1.8}
		strokeLinecap="round"
		strokeLinejoin="round"
		focusable="false"
		aria-hidden="true"
		{...props}>
		{ICON_SHAPES[name]}
	</svg>
);

/** 영역(점선 경계) 색. Client 는 파랑, Edge/Hosting 은 주황, External 은 회색 계열이다. */
const TONE = {
	client: {
		zoneFill: '#f2f7ff',
		zoneStroke: '#6f9fe6',
		zoneRule: '#cfdff8',
		zoneTitle: '#1b64da',
		nodeStroke: '#c2d4ec',
		iconBg: '#e2eeff',
		iconStroke: '#1b64da',
	},
	edge: {
		zoneFill: '#fff8f1',
		zoneStroke: '#d99a5b',
		zoneRule: '#f1dcc6',
		zoneTitle: '#b45309',
		nodeStroke: '#e8ccad',
		iconBg: '#ffecd9',
		iconStroke: '#b45309',
	},
	external: {
		zoneFill: '#f6f7f9',
		zoneStroke: '#98a1ac',
		zoneRule: '#dfe3e8',
		zoneTitle: '#374151',
		nodeStroke: '#cdd3db',
		iconBg: '#edf1f5',
		iconStroke: '#374151',
	},
} as const;

type Tone = keyof typeof TONE;

const INK = '#111827';
const INK_2 = '#4b5563';
const INK_3 = '#6b7280';
const PROTOCOL = '#374151';
const FLOW = '#1b64da';
const FLOW_TEXT = '#1b4fa8';

const ARROWS = {
	darkEnd: 'url(#pf-arch-end-dark)',
	darkStart: 'url(#pf-arch-start-dark)',
	flowEnd: 'url(#pf-arch-end-flow)',
	beaconEnd: 'url(#pf-arch-end-beacon)',
} as const;

/** 점선 경계 영역 하나. 제목줄·구분선·안쪽 노드는 children 으로 받는다. */
const Zone = ({
	tone,
	x,
	y,
	w,
	h,
	icon,
	title,
	titleSize,
	subtitle,
	subtitleSize = 12,
	children,
}: {
	tone: Tone;
	x: number;
	y: number;
	w: number;
	h: number;
	icon: ArchIconName;
	title: string;
	titleSize: number;
	subtitle?: string;
	subtitleSize?: number;
	children: ReactNode;
}) => {
	const t = TONE[tone];

	return (
		<g>
			<rect
				x={x}
				y={y}
				width={w}
				height={h}
				rx={16}
				fill={t.zoneFill}
				stroke={t.zoneStroke}
				strokeWidth={1.6}
				strokeDasharray="8 5"
			/>
			<ArchIcon name={icon} x={x + 12} y={16} width={22} height={22} stroke={t.zoneTitle} />
			<text x={x + 42} y={36} fontSize={titleSize} fontWeight={700} fill={t.zoneTitle}>
				{title}
			</text>
			{subtitle && (
				<text x={x + w - 12} y={36} fontSize={subtitleSize} fontWeight={600} fill={INK_3} textAnchor="end">
					{subtitle}
				</text>
			)}
			<line x1={x + 12} x2={x + w - 12} y1={48} y2={48} stroke={t.zoneRule} strokeWidth={1} />
			{children}
		</g>
	);
};

/** 아이콘을 위에 두고 제목·설명을 가운데 정렬하는 서비스 노드(Cloudflare·외부 서비스). */
const ServiceNode = ({
	tone,
	x,
	y,
	w,
	h,
	icon,
	title,
	titleSize = 17,
	details,
	detailSize = 13,
}: {
	tone: Tone;
	x: number;
	y: number;
	w: number;
	h: number;
	icon: ArchIconName;
	title: string;
	titleSize?: number;
	details: string[];
	detailSize?: number;
}) => {
	const t = TONE[tone];
	const cx = x + w / 2;
	// 아이콘 30 + 간격 + 제목 + 설명 줄들. 남는 높이를 위아래로 나눠 세로 가운데에 둔다.
	const block = 71 + (details.length - 1) * 17;
	const top = y + Math.round((h - block) / 2);

	return (
		<g>
			<rect x={x} y={y} width={w} height={h} rx={12} fill="#ffffff" stroke={t.nodeStroke} strokeWidth={1.3} />
			<rect x={cx - 15} y={top} width={30} height={30} rx={8} fill={t.iconBg} />
			<ArchIcon name={icon} x={cx - 10} y={top + 5} width={20} height={20} stroke={t.iconStroke} />
			<text x={cx} y={top + 48} fontSize={titleSize} fontWeight={700} fill={INK} textAnchor="middle">
				{title}
			</text>
			{details.map((line, index) => (
				<text
					key={line}
					x={cx}
					y={top + 67 + index * 17}
					fontSize={detailSize}
					fontWeight={500}
					fill={INK_2}
					textAnchor="middle">
					{line}
				</text>
			))}
		</g>
	);
};

/** Client 영역 안의 모듈 카드 하나. 왼쪽 아이콘 타일 + 제목 + 한 줄 설명. */
const ClientCard = ({ y, icon, title, detail }: { y: number; icon: ArchIconName; title: string; detail: string }) => {
	const t = TONE.client;

	return (
		<g>
			<rect x={24} y={y} width={288} height={96} rx={12} fill="#ffffff" stroke={t.nodeStroke} strokeWidth={1.3} />
			<rect x={36} y={y + 30} width={36} height={36} rx={9} fill={t.iconBg} />
			<ArchIcon name={icon} x={42} y={y + 36} width={24} height={24} stroke={t.iconStroke} />
			<text x={84} y={y + 43} fontSize={17} fontWeight={700} fill={INK}>
				{title}
			</text>
			<text x={84} y={y + 67} fontSize={13} fontWeight={500} fill={INK_2}>
				{detail}
			</text>
		</g>
	);
};

/** Client 4개 모듈 사이의 데이터 흐름 화살표와 꼬리표. */
const CLIENT_FLOW = [
	{ from: 246, to: 298, label: 'AI 실패 시 폴백' },
	{ from: 394, to: 446, label: '구조화 스펙 전달' },
	{ from: 542, to: 594, label: '배치안 · 검증 결과' },
] as const;

/** 범례에 그리는 선 종류. 본문 화살표와 같은 색·모양을 그대로 쓴다. */
const LEGEND = [
	{ kind: 'single', label: '단방향 요청', x: 298 },
	{ kind: 'both', label: '양방향 요청·응답', x: 420 },
	{ kind: 'beacon', label: '관측 비콘 (Beacon)', x: 566 },
] as const;

/**
 * SpaceCraft 시스템 아키텍처 다이어그램 한 장.
 * 왼쪽부터 Client(브라우저) → Edge / Hosting(Cloudflare) → External Services 순으로 점선 영역을 두고,
 * 노드 사이는 실제 프로토콜·방향이 적힌 화살표로 잇는다. 인쇄(PDF)에서도 선명하도록 필터·외부 이미지 없이
 * 벡터 도형과 글자만 쓴다.
 */
const SpacecraftArchitecture = () => (
	<svg
		viewBox="0 0 1000 800"
		role="img"
		aria-labelledby="spacecraft-architecture-title spacecraft-architecture-desc"
		textRendering="geometricPrecision"
		className="block h-auto w-full font-pretendard">
		<title id="spacecraft-architecture-title">SpaceCraft 시스템 아키텍처</title>
		<desc id="spacecraft-architecture-desc">
			브라우저에서 자연어를 해석하고 배치·검증·가견적을 계산합니다. Cloudflare Pages가 웹을 제공하고 Pages Functions가
			로그인, 공간 저장, 견적 요청과 업체 제안을 처리합니다. Functions는 D1에 데이터를 저장하며 Gemini, Google·카카오
			OAuth, Slack과 연결됩니다. 브라우저 사용 지표는 GA4와 Cloudflare Web Analytics로 확인합니다.
		</desc>
		<defs>
			<marker
				id="pf-arch-end-dark"
				viewBox="0 0 10 10"
				refX={10}
				refY={5}
				markerWidth={10}
				markerHeight={10}
				markerUnits="userSpaceOnUse"
				orient="auto">
				<path d="M0 0.8 10 5 0 9.2Z" fill={PROTOCOL} />
			</marker>
			<marker
				id="pf-arch-start-dark"
				viewBox="0 0 10 10"
				refX={0}
				refY={5}
				markerWidth={10}
				markerHeight={10}
				markerUnits="userSpaceOnUse"
				orient="auto">
				<path d="M10 0.8 0 5 10 9.2Z" fill={PROTOCOL} />
			</marker>
			<marker
				id="pf-arch-end-flow"
				viewBox="0 0 10 10"
				refX={10}
				refY={5}
				markerWidth={10}
				markerHeight={10}
				markerUnits="userSpaceOnUse"
				orient="auto">
				<path d="M0 0.8 10 5 0 9.2Z" fill={FLOW} />
			</marker>
			<marker
				id="pf-arch-end-beacon"
				viewBox="0 0 10 10"
				refX={10}
				refY={5}
				markerWidth={10}
				markerHeight={10}
				markerUnits="userSpaceOnUse"
				orient="auto">
				<path d="M0 0.8 10 5 0 9.2Z" fill={INK_3} />
			</marker>
		</defs>

		{/* 1. Client — 사용자 브라우저 */}
		<Zone
			tone="client"
			x={8}
			y={8}
			w={320}
			h={740}
			icon="browser"
			title="Client"
			titleSize={18}
			subtitle="사용자 브라우저">
			{/* User */}
			<g>
				<rect
					x={24}
					y={74}
					width={150}
					height={56}
					rx={12}
					fill="#ffffff"
					stroke={TONE.client.nodeStroke}
					strokeWidth={1.3}
				/>
				<rect x={34} y={87} width={30} height={30} rx={8} fill={TONE.client.iconBg} />
				<ArchIcon name="user" x={39} y={92} width={20} height={20} stroke={TONE.client.iconStroke} />
				<text x={74} y={99} fontSize={15.5} fontWeight={700} fill={INK}>
					User
				</text>
				<text x={74} y={117} fontSize={11.5} fontWeight={500} fill={INK_2}>
					접속자 · 브라우저
				</text>
			</g>

			<ClientCard y={150} icon="chat" title="Natural Language UI" detail="자연어 입력 · 편집" />
			<ClientCard y={298} icon="braces" title="Local Fallback Parser" detail="결정론적 파서" />
			<ClientCard y={446} icon="plan" title="Placement & BFS Engine" detail="OBB SAT · 스윙 · 통로 검증" />
			<ClientCard y={594} icon="cube" title="Three.js 3D & Quote" detail="23종 절차적 메시 · A4 견적" />

			{CLIENT_FLOW.map(({ from, to, label }) => (
				<g key={label}>
					<line x1={168} y1={from} x2={168} y2={to} stroke={FLOW} strokeWidth={1.7} markerEnd={ARROWS.flowEnd} />
					<text x={180} y={(from + to) / 2 + 5} fontSize={13} fontWeight={600} fill={FLOW_TEXT}>
						{label}
					</text>
				</g>
			))}
		</Zone>

		{/* 2. Edge / Hosting — Cloudflare */}
		<Zone
			tone="edge"
			x={416}
			y={8}
			w={246}
			h={740}
			icon="cloud"
			title="Edge / Hosting"
			titleSize={17}
			subtitle="Cloudflare"
			subtitleSize={11.5}>
			<ServiceNode
				tone="edge"
				x={428}
				y={54}
				w={222}
				h={96}
				icon="cloud"
				title="Cloudflare Pages"
				details={['Vite 정적 번들 · CDN 배포']}
			/>

			{/* 같은 배포 프로젝트에 속한 Pages 와 Pages Functions 를 묶어 보여 준다. */}
			<line x1={539} y1={150} x2={539} y2={198} stroke={TONE.edge.zoneStroke} strokeWidth={1.4} />
			<line x1={539} y1={222} x2={539} y2={280} stroke={TONE.edge.zoneStroke} strokeWidth={1.4} />
			<rect
				x={477}
				y={198}
				width={124}
				height={24}
				rx={12}
				fill="#fff3e4"
				stroke={TONE.edge.nodeStroke}
				strokeWidth={1}
			/>
			<text x={539} y={214} fontSize={11} fontWeight={600} fill="#92400e" textAnchor="middle">
				같은 Pages 프로젝트
			</text>

			{/* Pages Functions — 노선(라우트)과 키 보관 위치까지 한눈에 보이게 적는다. */}
			<g>
				<rect
					x={428}
					y={280}
					width={222}
					height={180}
					rx={12}
					fill="#ffffff"
					stroke={TONE.edge.nodeStroke}
					strokeWidth={1.3}
				/>
				<rect x={524} y={291} width={30} height={30} rx={8} fill={TONE.edge.iconBg} />
				<ArchIcon name="bolt" x={529} y={296} width={20} height={20} stroke={TONE.edge.iconStroke} />
				<text x={539} y={338} fontSize={15} fontWeight={700} fill={INK} textAnchor="middle">
					Cloudflare Pages Functions
				</text>
				<text x={539} y={357} fontSize={13} fontWeight={500} fill={INK_2} textAnchor="middle">
					인증 · 저장 · 견적 요청·제안
				</text>
				<rect x={444} y={366} width={190} height={22} rx={5} fill="#fffaf5" stroke="#f0dcc6" strokeWidth={0.9} />
				<text x={539} y={381} fontSize={11} fontWeight={500} fill={INK_2} textAnchor="middle">
					/api/parse-spec · /api/projects
				</text>
				<rect x={444} y={392} width={190} height={22} rx={5} fill="#fffaf5" stroke="#f0dcc6" strokeWidth={0.9} />
				<text x={539} y={407} fontSize={11} fontWeight={500} fill={INK_2} textAnchor="middle">
					/api/market/* · /api/auth/*
				</text>
				<text x={539} y={436} fontSize={11} fontWeight={500} fill={INK_3} textAnchor="middle">
					API 오류·AI 파싱 실패 감지
				</text>
			</g>

			<ServiceNode
				tone="edge"
				x={428}
				y={520}
				w={222}
				h={112}
				icon="database"
				title="Cloudflare D1"
				titleSize={16.5}
				details={['계정 · 공간 · 요청·제안', '가견적 내역 · 경보 집계']}
			/>
		</Zone>

		{/* 3. External Services — 외부 API·관측 */}
		<Zone tone="external" x={762} y={8} w={230} h={740} icon="globe" title="External Services" titleSize={17}>
			<ServiceNode
				tone="external"
				x={774}
				y={62}
				w={206}
				h={110}
				icon="chat"
				title="Slack"
				details={['서비스 이벤트 · 인프라 경보']}
			/>
			<ServiceNode
				tone="external"
				x={774}
				y={246}
				w={206}
				h={108}
				icon="sparkle"
				title="Gemini API"
				details={['gemini-3.5-flash-lite', '구조화 스펙 출력']}
				detailSize={12.5}
			/>
			<ServiceNode
				tone="external"
				x={774}
				y={394}
				w={206}
				h={104}
				icon="lock"
				title="Google · Kakao OAuth"
				details={['소셜 인증 · 세션 쿠키']}
			/>
			<ServiceNode
				tone="external"
				x={774}
				y={552}
				w={206}
				h={104}
				icon="chart"
				title="GA4 · CF Web Analytics"
				titleSize={16.5}
				details={['이벤트 · CWV 관측']}
			/>
		</Zone>

		{/* ── 영역을 잇는 실제 프로토콜 화살표 ── */}
		{/* User → Cloudflare Pages (HTTPS) */}
		<line x1={174} y1={102} x2={428} y2={102} stroke={PROTOCOL} strokeWidth={1.8} markerEnd={ARROWS.darkEnd} />
		<text x={372} y={92} fontSize={13} fontWeight={700} fill="#1f2937" textAnchor="middle">
			HTTPS
		</text>

		{/* Client ↔ Pages Functions (REST / JSON · Cookie) */}
		<line
			x1={328}
			y1={378}
			x2={428}
			y2={378}
			stroke={PROTOCOL}
			strokeWidth={1.8}
			markerStart={ARROWS.darkStart}
			markerEnd={ARROWS.darkEnd}
		/>
		<text x={372} y={353} fontSize={12.5} fontWeight={700} fill="#1f2937" textAnchor="middle">
			REST / JSON
		</text>
		<text x={372} y={369} fontSize={11.5} fontWeight={600} fill={INK_2} textAnchor="middle">
			Cookie
		</text>

		{/* Pages Functions → Gemini API (HTTPS) */}
		<line x1={650} y1={300} x2={774} y2={300} stroke={PROTOCOL} strokeWidth={1.8} markerEnd={ARROWS.darkEnd} />
		<text x={712} y={290} fontSize={13} fontWeight={700} fill="#1f2937" textAnchor="middle">
			HTTPS
		</text>

		{/* Pages Functions → Slack */}
		<path
			d="M650 280H690V115H774"
			fill="none"
			stroke={PROTOCOL}
			strokeWidth={1.8}
			strokeLinejoin="round"
			markerEnd={ARROWS.darkEnd}
		/>
		<text x={731} y={104} fontSize={12.5} fontWeight={700} fill={INK_2} textAnchor="middle">
			Webhook
		</text>

		{/* Pages Functions ↔ Google · Kakao OAuth (OAuth 2.0) */}
		<line
			x1={650}
			y1={446}
			x2={774}
			y2={446}
			stroke={PROTOCOL}
			strokeWidth={1.8}
			markerStart={ARROWS.darkStart}
			markerEnd={ARROWS.darkEnd}
		/>
		<text x={712} y={436} fontSize={13} fontWeight={700} fill="#1f2937" textAnchor="middle">
			OAuth 2.0
		</text>

		{/* Pages Functions ↔ Cloudflare D1 (SQL) */}
		<line
			x1={539}
			y1={460}
			x2={539}
			y2={520}
			stroke={PROTOCOL}
			strokeWidth={1.8}
			markerStart={ARROWS.darkStart}
			markerEnd={ARROWS.darkEnd}
		/>
		<text x={551} y={495} fontSize={13} fontWeight={700} fill="#1f2937">
			SQL
		</text>

		{/* Client → GA4 · CF Web Analytics (Beacon, 점선) */}
		<path
			d="M328 700H877V656"
			fill="none"
			stroke={INK_3}
			strokeWidth={1.8}
			strokeDasharray="7 5"
			strokeLinejoin="round"
			markerEnd={ARROWS.beaconEnd}
		/>
		<text x={712} y={691} fontSize={13} fontWeight={700} fill={INK_2} textAnchor="middle">
			Beacon
		</text>

		{/* ── 범례 ── */}
		<g fontSize={11.5} fontWeight={600} fill={INK_2}>
			{LEGEND.map(({ kind, label, x }) => (
				<g key={label}>
					{kind === 'both' ? (
						<line
							x1={x}
							y1={775}
							x2={x + 34}
							y2={775}
							stroke={PROTOCOL}
							strokeWidth={1.6}
							markerStart={ARROWS.darkStart}
							markerEnd={ARROWS.darkEnd}
						/>
					) : (
						<line
							x1={x}
							y1={775}
							x2={x + 34}
							y2={775}
							stroke={kind === 'beacon' ? INK_3 : PROTOCOL}
							strokeWidth={1.6}
							strokeDasharray={kind === 'beacon' ? '7 5' : undefined}
							markerEnd={kind === 'beacon' ? ARROWS.beaconEnd : ARROWS.darkEnd}
						/>
					)}
					<text x={x + 42} y={779}>
						{label}
					</text>
				</g>
			))}
		</g>
	</svg>
);

export default SpacecraftArchitecture;
