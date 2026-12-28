import { SPACECRAFT_METRICS, SPACECRAFT_STACK, SPACECRAFT_USAGE as usage } from '@/portfolio/spacecraft';

/**
 * 인쇄 사례(SpaceCraft)의 결과 아래에 붙는 주요 지표 3칸과 기술 스택 한 줄.
 * 개별 카드 없이 한 줄로 비교하고 출처·집계 시각을 함께 적는다.
 */
const SpacecraftPrintSummary = () => (
	<section aria-labelledby="print-spacecraft-metrics" className="mt-[3mm] break-inside-avoid">
		<div className="flex items-baseline justify-between gap-[2mm]">
			<h3 id="print-spacecraft-metrics" className="text-[11.5pt] font-bold text-print-ink">
				주요 지표
			</h3>
			<p className="text-[7.5pt] text-print-ink-3">{usage.asOf} 기준</p>
		</div>
		<ul
			aria-label="주요 지표"
			className="mt-[1mm] grid grid-cols-3 divide-x divide-print-rule border-y border-print-rule py-[1.5mm]">
			{SPACECRAFT_METRICS.map(metric => (
				<li key={metric.label} className="px-[3mm] first:pl-0 last:pr-0">
					<p className="text-[8pt] font-semibold text-print-ink-3">{metric.label}</p>
					<p className="text-[14pt] font-bold leading-tight tabular-nums text-print-ink">{metric.value}</p>
					<p className="text-[7.5pt] text-print-ink-3">{metric.note}</p>
				</li>
			))}
		</ul>
		<div className="mt-[2mm] flex items-baseline gap-[2.5mm] border-t-[0.5pt] border-print-rule pt-[1.5mm]">
			<span className="flex-none text-[8pt] font-bold text-print-ink">기술 스택</span>
			<span className="text-[8.5pt] text-print-ink-2">{SPACECRAFT_STACK.join(', ')}</span>
		</div>
	</section>
);

export default SpacecraftPrintSummary;
