import SpacecraftArchitecture from './SpacecraftArchitecture';

export const SPACECRAFT_DIAGRAM_LEAD = '3D 배치가 시공 견적 요청으로 이어지는 과정과 이를 운영하는 시스템 구조입니다.';

export const SPACECRAFT_FLOW_TITLE = '공간 준비부터 업체 제안까지';
export const SPACECRAFT_ARCHITECTURE_TITLE = '시스템 아키텍처';
const FLOW_EXAMPLE = '“8m × 6m 팝업스토어에 쇼케이스 4개, 통로 1.2m”';

interface FlowStep {
	title: string;
	detail: string;
}

/** 사용자가 화면에서 겪는 순서대로 적은 4단계. 개발 용어보다 눈앞의 장면을 먼저 쓴다. */
export const SPACECRAFT_FLOW: readonly FlowStep[] = [
	{
		title: '공간 조건 입력',
		detail: '공간 크기와 필요한 가구, 통로 폭과 예산을 문장으로 입력합니다.',
	},
	{
		title: '자동 배치와 검증',
		detail: '가구를 자동으로 놓고 충돌, 출입문 여유, 통로 폭을 확인합니다.',
	},
	{
		title: '배치 수정과 가견적',
		detail: '3D에서 가구를 옮겨 동선을 다시 확인하고 가견적을 봅니다.',
	},
	{
		title: '시공 견적 요청',
		detail: '완성한 배치안으로 견적을 요청하고 받은 제안을 비교합니다.',
	},
];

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
			<ol className="mt-4 grid list-none divide-y divide-pf-line border-y border-pf-line md:grid-cols-4 md:gap-x-6 md:divide-y-0 print:mt-[2.5mm] print:grid-cols-4 print:gap-x-[5mm] print:divide-y-0">
				{SPACECRAFT_FLOW.map(({ title, detail }, index) => (
					<li
						key={title}
						data-flow-step={index + 1}
						className="grid min-w-0 break-inside-avoid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 py-4 md:block print:block print:py-[2.5mm]">
						<span
							data-step-number={index + 1}
							aria-hidden="true"
							className="row-span-2 font-pretendard text-[13px] font-semibold tabular-nums text-pf-blue-700 print:text-[8.5pt]">
							{String(index + 1).padStart(2, '0')}
						</span>
						<h4 className="break-keep text-[15px] font-bold leading-[1.4] text-pf-gray-900 md:mt-2 print:mt-[1.5mm] print:text-[9.3pt]">
							{title}
						</h4>
						<p className="col-start-2 mt-1.5 break-keep text-[13px] leading-[1.5] text-pf-gray-700 print:mt-[1.5mm] print:text-[8.8pt]">
							{detail}
						</p>
					</li>
				))}
			</ol>
			<p className="mt-3 break-keep text-[13px] text-pf-gray-700 print:mt-[2mm] print:text-[8.8pt]">
				<strong className="mr-1.5 font-semibold text-pf-gray-900">배치안 공유</strong>
				로그인 없이 배치안과 가견적을 확인합니다.
			</p>
		</section>

		<section aria-labelledby="spacecraft-architecture">
			<h3 id="spacecraft-architecture" className="text-lg font-bold text-pf-gray-900 print:text-[12pt]">
				{SPACECRAFT_ARCHITECTURE_TITLE}
			</h3>
			<figure className="mt-3 break-inside-avoid print:mt-[2.5mm]">
				<div className="overflow-x-auto print:overflow-visible">
					<div className="min-w-[640px] print:min-w-0">
						<SpacecraftArchitecture />
					</div>
				</div>
				<p className="mt-1.5 text-[12.5px] text-pf-gray-600 sm:hidden print:hidden">
					좌우로 밀어서 전체 구조를 볼 수 있습니다.
				</p>
				<figcaption className="mt-2 text-[12.5px] leading-[1.45] text-pf-gray-600 print:mt-[2mm] print:text-[8pt] print:text-print-ink-3">
					<strong className="font-semibold">운영 알림</strong> 견적 요청과 업체 제안은 Slack 운영 채널로, API나 AI
					장애는 인프라 채널로 보내도록 했습니다. 같은 경보는 D1에서 10분 단위로 묶고, 전송은 API 응답을 막지 않도록
					백그라운드에서 처리합니다.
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
