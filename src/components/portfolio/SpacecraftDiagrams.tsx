import { cn } from '@/utils/utils';

import SpacecraftArchitecture, { ArchIcon, type ArchIconName } from './SpacecraftArchitecture';

export const SPACECRAFT_DIAGRAM_LEAD = '3D 배치가 시공 견적 요청으로 이어지는 과정과 이를 운영하는 시스템 구조입니다.';

export const SPACECRAFT_FLOW_TITLE = '공간 준비부터 업체 제안까지';
export const SPACECRAFT_ARCHITECTURE_TITLE = '시스템 아키텍처';
const FLOW_EXAMPLE = '“8m × 6m 팝업스토어에 쇼케이스 4개, 통로 1.2m”';

/** 숫자 획의 중심을 원과 같은 좌표에 두어 인쇄 폰트의 기준선에 영향받지 않는다. */
const STEP_NUMERALS = [
	'M10 9l2-2v10M9 17h6',
	'M8.5 9.6C8.5 8 10 7 12 7s3.5 1.1 3.5 2.7c0 1.35-.74 2.15-2 3.15L8.5 17h7',
	'M8.5 8.8C9.2 7.65 10.5 7 12 7c2 0 3.5 1 3.5 2.45s-1.55 2.4-3.5 2.4h-1.1M12 11.85c2.05 0 3.5 1.05 3.5 2.55S14.05 17 12 17c-1.5 0-2.8-.65-3.5-1.8',
	'M13.8 17V7l-5.8 6.5h8',
] as const;

interface FlowStep {
	icon: ArchIconName;
	title: string;
	detail: string;
}

/** 사용자가 화면에서 겪는 순서대로 적은 4단계. 개발 용어보다 눈앞의 장면을 먼저 쓴다. */
export const SPACECRAFT_FLOW: readonly FlowStep[] = [
	{
		icon: 'chat',
		title: '공간 조건 입력',
		detail: '공간 크기와 필요한 가구, 통로 폭과 예산을 문장으로 입력합니다.',
	},
	{
		icon: 'shield',
		title: '자동 배치·검증',
		detail: '가구를 자동으로 놓고 충돌, 출입문 여유, 통로 폭을 확인합니다.',
	},
	{
		icon: 'move',
		title: '편집·가견적',
		detail: '3D에서 가구를 옮겨 동선을 다시 확인하고 가견적을 봅니다.',
	},
	{
		icon: 'document',
		title: '시공 견적 요청',
		detail: '완성한 배치안으로 견적을 요청하고 받은 제안을 비교합니다.',
	},
];

/** 카드 사이 여백에 들어가는 방향 표시. */
const STEP_LINK_CLASS = cn(
	'absolute -bottom-4 left-1/2 size-3 -translate-x-1/2 rotate-90 text-pf-blue-700',
	'md:bottom-auto md:left-auto md:right-[-1.125rem] md:top-1/2 md:translate-x-0 md:-translate-y-1/2 md:rotate-0',
	'print:bottom-auto print:left-auto print:right-[-3.5mm] print:top-1/2 print:size-[2mm] print:translate-x-0 print:-translate-y-1/2 print:rotate-0',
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
			<p className="mt-1.5 text-[13px] text-pf-gray-700 print:mt-[1.5mm] print:text-[8.8pt]">
				<strong className="mr-1.5 font-semibold text-pf-gray-900">입력 예시</strong>
				{FLOW_EXAMPLE}
			</p>
			<ol className="mt-3 grid list-none gap-5 md:grid-cols-4 md:gap-6 print:mt-[2.5mm] print:grid-cols-4 print:gap-[5mm]">
				{SPACECRAFT_FLOW.map(({ icon, title, detail }, index) => (
					<li
						key={title}
						data-flow-step={index + 1}
						className="relative min-w-0 break-inside-avoid rounded-xl border border-pf-line bg-pf-gray-50 p-3 print:rounded-[2mm] print:px-[2.6mm] print:py-[2.4mm]">
						<div className="flex min-h-6 items-center gap-1.5 md:min-h-10 print:min-h-[5mm]">
							<svg
								data-step-number={index + 1}
								viewBox="0 0 24 24"
								aria-hidden="true"
								focusable="false"
								className="block size-[22px] flex-none text-pf-blue-700 print:size-[4.6mm]">
								<circle cx={12} cy={12} r={12} fill="currentColor" />
								<path
									d={STEP_NUMERALS[index]}
									transform="translate(12 12) scale(1.15) translate(-12 -12)"
									fill="none"
									stroke="white"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={1.7}
								/>
							</svg>
							<h4 className="min-w-0 flex-1 break-keep text-[15px] font-bold leading-[1.4] text-pf-gray-900 print:text-[9.3pt]">
								{title}
							</h4>
							<ArchIcon
								name={icon}
								className="size-[18px] flex-none text-pf-blue-700 print:size-[4mm]"
								strokeWidth={1.9}
							/>
						</div>
						<p className="mt-1.5 break-keep text-[13px] leading-[1.5] text-pf-gray-700 print:mt-[1.5mm] print:text-[8.8pt]">
							{detail}
						</p>
						{index < SPACECRAFT_FLOW.length - 1 && (
							<ArchIcon name="chevron" className={STEP_LINK_CLASS} strokeWidth={2.4} />
						)}
					</li>
				))}
			</ol>
			<p className="mt-3 flex items-start gap-1.5 break-keep text-[13px] text-pf-gray-700 print:mt-[2mm] print:text-[8.8pt]">
				<ArchIcon name="share" className="mt-0.5 size-4 flex-none text-pf-blue-700 print:size-[3mm]" />
				<span>
					<strong className="mr-1.5 font-semibold text-pf-gray-900">배치안 공유</strong>
					공유 링크로 로그인 없이 3D 배치와 가견적을 볼 수 있습니다.
				</span>
			</p>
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
