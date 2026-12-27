import { cn } from '@/utils/utils';

import SpacecraftArchitecture, { ArchIcon, type ArchIconName } from './SpacecraftArchitecture';

export const SPACECRAFT_DIAGRAM_LEAD = '3D 배치가 시공 견적 요청으로 이어지는 과정과 이를 운영하는 시스템 구조입니다.';

export const SPACECRAFT_FLOW_TITLE = '공간 준비부터 업체 제안까지';
export const SPACECRAFT_ARCHITECTURE_TITLE = '시스템 아키텍처';

interface FlowStep {
	icon: ArchIconName;
	title: string;
	/** 처음 보는 사람이 바로 떠올릴 수 있는 입력 예시. */
	example?: string;
	detail: string;
}

/** 사용자가 화면에서 겪는 순서대로 적은 4단계. 개발 용어보다 눈앞의 장면을 먼저 쓴다. */
export const SPACECRAFT_FLOW: readonly FlowStep[] = [
	{
		icon: 'chat',
		title: '공간 조건 입력',
		example: '“8m×6m 팝업, 쇼케이스 4개, 예산 500만”',
		detail: 'AI가 크기·가구·예산을 읽고, 안 되면 기본 해석기로 바로 넘깁니다.',
	},
	{
		icon: 'shield',
		title: '배치와 동선 확인',
		detail: '벽·가구 충돌, 출입문 여유, 통로 폭을 검사하고 기준에 못 미치면 경고를 보여 줍니다.',
	},
	{
		icon: 'move',
		title: '배치안 공유',
		detail: '링크를 받은 사람은 로그인 없이 3D와 가견적을 보고, 같은 배치를 복사해 편집할 수 있습니다.',
	},
	{
		icon: 'share',
		title: '시공 견적 요청',
		detail: '완성한 배치안으로 요청을 보내고, 승인된 업체의 제안 금액을 비교해 업체를 선택합니다.',
	},
];

/** 카드 사이 화살표 배지. 작은 화면에서는 카드 아래(↓), 4열이 되는 화면·인쇄에서는 카드 오른쪽(→)에 둔다. */
const STEP_LINK_CLASS = cn(
	'absolute left-1/2 flex size-7 -translate-x-1/2 items-center justify-center rounded-full border border-pf-blue-100 bg-white text-pf-blue-700',
	'-bottom-[1.375rem] rotate-90',
	'sm:bottom-auto sm:left-auto sm:right-[-1.25rem] sm:top-1/2 sm:translate-x-0 sm:-translate-y-1/2 sm:rotate-0',
	'print:bottom-auto print:left-auto print:right-[-3.95mm] print:top-1/2 print:size-[4.4mm] print:translate-x-0 print:-translate-y-1/2 print:rotate-0 print:border-[0.5pt]',
);

/**
 * SpaceCraft 사례의 두 도식. 처음 보는 독자가 읽기 쉬운 순서로
 * ① 사용자가 겪는 4단계(쉬운 설명) → ② 이를 받쳐 주는 시스템 아키텍처(기술 구조) 를 싣는다.
 */
const SpacecraftDiagrams = () => (
	<div className="space-y-10 text-[15px] leading-[1.5] text-pf-gray-800 print:space-y-[6mm] print:text-[10pt]">
		<p data-print-lead className="max-w-[156mm] text-pf-gray-700 print:hidden">
			{SPACECRAFT_DIAGRAM_LEAD}
		</p>

		<section aria-labelledby="spacecraft-flow">
			<h3 id="spacecraft-flow" className="text-lg font-bold text-pf-gray-900 print:text-[12pt]">
				{SPACECRAFT_FLOW_TITLE}
			</h3>
			<ol className="mt-3 grid list-none gap-4 sm:grid-cols-4 sm:gap-3 print:mt-[3mm] print:grid-cols-4 print:gap-[3.5mm]">
				{SPACECRAFT_FLOW.map(({ icon, title, example, detail }, index) => (
					<li
						key={title}
						data-flow-step={index + 1}
						className="relative flex min-w-0 flex-col break-inside-avoid rounded-xl border border-pf-line bg-pf-gray-50 px-3.5 pb-3.5 pt-3 print:rounded-[2mm] print:px-[3mm] print:pb-[3mm] print:pt-[2.8mm]">
						<div className="flex items-center gap-1.5">
							<span
								aria-hidden="true"
								className="inline-flex size-[22px] flex-none items-center justify-center rounded-full bg-pf-blue-700 text-[12.5px] font-bold leading-none text-white print:size-[4.4mm] print:text-[8.2pt]">
								{index + 1}
							</span>
							<h4 className="min-h-[2.6em] min-w-0 flex-1 break-keep text-[15.5px] font-bold leading-[1.3] tracking-[-0.01em] text-pf-gray-900 print:text-[9.6pt]">
								{title}
							</h4>
							<ArchIcon
								name={icon}
								className="size-[18px] flex-none text-pf-blue-700 print:size-[4.6mm]"
								strokeWidth={1.9}
							/>
						</div>
						{example && (
							<p className="mt-2.5 break-keep rounded-md border border-pf-blue-100 bg-white px-2 py-1.5 text-[12.5px] font-semibold leading-[1.45] text-pf-blue-800 print:mt-[2mm] print:rounded-[1.2mm] print:px-[1.8mm] print:py-[1.4mm] print:text-[8.4pt]">
								{example}
							</p>
						)}
						<p
							className={cn(
								'break-keep text-[13px] leading-[1.55] text-pf-gray-700 print:text-[8.4pt] print:leading-[1.5]',
								example ? 'mt-2 print:mt-[1.6mm]' : 'mt-2.5 print:mt-[2.2mm]',
							)}>
							{detail}
						</p>
						{index < SPACECRAFT_FLOW.length - 1 && (
							<span aria-hidden="true" className={STEP_LINK_CLASS}>
								<ArchIcon name="chevron" className="size-4 print:size-[2.6mm]" strokeWidth={2.4} />
							</span>
						)}
					</li>
				))}
			</ol>
		</section>

		<section aria-labelledby="spacecraft-architecture">
			<h3 id="spacecraft-architecture" className="text-lg font-bold text-pf-gray-900 print:text-[12pt]">
				{SPACECRAFT_ARCHITECTURE_TITLE}
			</h3>
			<figure className="mt-3 break-inside-avoid rounded-xl border border-pf-line p-3 print:mt-[2.5mm] print:rounded-none print:p-[4mm]">
				<div className="overflow-x-auto print:overflow-visible">
					<div className="min-w-[640px] print:min-w-0">
						<SpacecraftArchitecture />
					</div>
				</div>
				<p className="mt-1.5 text-[12.5px] text-pf-gray-600 sm:hidden print:hidden">
					좌우로 밀어서 전체 구조를 볼 수 있습니다.
				</p>
				<figcaption className="mt-2 text-[12.5px] leading-[1.45] text-pf-gray-600 print:mt-[2mm] print:text-[8pt] print:text-print-ink-3">
					<strong className="font-semibold">운영 알림</strong> 견적 요청·제안과 API·AI 장애를 Slack의 운영·인프라 채널로
					보낼 수 있게 했습니다. 같은 경보는 D1에서 10분 단위로 묶고, 전송은 API 응답을 막지 않도록 백그라운드에서
					처리합니다.
				</figcaption>
			</figure>
			<p className="mt-3 text-[13px] text-pf-gray-700 print:mt-[2mm] print:text-[8.2pt]">
				<strong className="font-semibold">배포 검증</strong> Wrangler로 로컬 D1에 마이그레이션을 적용하고 Pages
				Functions 응답을 확인하는 스모크 테스트를 마련했습니다.
			</p>
		</section>
	</div>
);

export default SpacecraftDiagrams;
