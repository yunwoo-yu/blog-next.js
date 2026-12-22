import { SPACECRAFT_METRICS, SPACECRAFT_STACK } from '@/portfolio/spacecraft';

/**
 * 인쇄 사례(SpaceCraft)의 결과 아래에 붙는 주요 지표 3칸과 기술 스택 한 줄.
 * 표지의 대표 결과 카드와 같은 무채색 테두리·굵은 숫자 체계를 쓰고, 출처는 카드 안에 적는다.
 */
const SpacecraftPrintSummary = () => (
	<section aria-labelledby="print-spacecraft-metrics" className="mt-[4mm] break-inside-avoid">
		<h3 id="print-spacecraft-metrics" className="text-[11.5pt] font-bold text-print-ink">
			주요 지표
		</h3>
		<ul aria-label="주요 지표" className="mt-[1.5mm] grid grid-cols-3 gap-[3mm]">
			{SPACECRAFT_METRICS.map(metric => (
				<li key={metric.label} className="border-[0.75pt] border-print-ink px-[3.5mm] py-[3mm]">
					<p className="text-[8pt] font-semibold text-print-ink-3">{metric.label}</p>
					<p className="mt-[0.8mm] text-[16pt] font-bold leading-tight tabular-nums text-print-ink">{metric.value}</p>
					<p className="mt-[0.8mm] text-[7.5pt] text-print-ink-3">{metric.note}</p>
				</li>
			))}
		</ul>
		<div className="mt-[3mm] flex items-baseline gap-[2.5mm] border-t-[0.5pt] border-print-rule pt-[2mm]">
			<span className="flex-none text-[8pt] font-bold text-print-ink">기술 스택</span>
			<span className="text-[8.5pt] text-print-ink-2">{SPACECRAFT_STACK.join(' · ')}</span>
		</div>
	</section>
);

export default SpacecraftPrintSummary;
