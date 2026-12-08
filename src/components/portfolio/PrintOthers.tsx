import { WWW_BASE_URL } from '@/constant';
import { buildCasePath } from '@/portfolio/links';
import { WORK_METHOD, WORK_METHOD_TITLE } from '@/portfolio/method';
import { getPrintOthers, getPrintReferences, PRINT_PORTFOLIO_URL } from '@/portfolio/print';
import { cn } from '@/utils/utils';

import PrintContacts from './PrintContacts';
import { CONTACT_LABEL_CLASS, PrintBlock, PrintSheet } from './PrintParts';

/** 마지막 쪽: 일하는 방식, 대표 사례 밖의 작업(사례당 한 줄), 글·오픈소스 링크, 연락처. */
const PrintOthers = () => {
	const others = getPrintOthers();

	return (
		<PrintSheet data-print-page="others" data-print-others className="print:min-h-0">
			<section aria-labelledby="print-method-title">
				<h2
					id="print-method-title"
					className="border-t-[2pt] border-print-ink pt-[3mm] text-[17pt] font-bold text-print-ink">
					{WORK_METHOD_TITLE}
				</h2>
				<ul className="mt-[2.5mm]" aria-label={WORK_METHOD_TITLE}>
					{WORK_METHOD.map(item => (
						<li
							key={item.heading}
							className="break-inside-avoid border-t-[0.5pt] border-print-rule py-[2mm] first:border-t-0 first:pt-0">
							<p className="text-[10pt] font-bold text-print-ink">{item.heading}</p>
							<p className="mt-[0.5mm] max-w-[160mm] text-[9.5pt]">{item.body}</p>
						</li>
					))}
				</ul>
			</section>

			<section aria-labelledby="print-others-title">
				<h2
					id="print-others-title"
					className="mt-[5mm] border-t-[2pt] border-print-ink pt-[3mm] text-[17pt] font-bold text-print-ink">
					그 밖의 작업
				</h2>
				<ul className="mt-[3mm]" aria-label={`대표 사례 밖에서 한 작업 ${others.length}건`}>
					{others.map(({ item, line }) => (
						<li
							key={item.slug}
							data-other-item={item.slug}
							className="break-inside-avoid border-t-[0.5pt] border-print-rule py-[2.5mm] first:border-t-0">
							<p className="text-[10pt] font-bold text-print-ink">
								<a href={`${WWW_BASE_URL}${buildCasePath(item.slug)}`} className="underline underline-offset-2">
									{item.title}
								</a>
								<span className="ml-[2mm] text-[9pt] font-normal text-print-ink-3">
									{item.organization} · {item.period}
								</span>
							</p>
							<p className="mt-[0.5mm] max-w-[160mm] text-[9.5pt]">{line}</p>
						</li>
					))}
				</ul>
			</section>

			<PrintBlock id="print-refs-title" title="글·오픈소스" className="break-inside-avoid">
				<ul>
					{getPrintReferences().map(ref => (
						<li key={ref.url} className="mt-[2mm] break-inside-avoid text-[9.5pt]">
							<p>
								<span className={cn(CONTACT_LABEL_CLASS, 'mr-[3mm]')}>{ref.label}</span>
								{ref.point}
							</p>
							<a href={ref.url} className="text-[8.5pt]">
								{ref.url}
							</a>
						</li>
					))}
				</ul>
			</PrintBlock>

			<PrintBlock id="print-contact-title" title="연락처" className="break-inside-avoid">
				<PrintContacts />
				<p className="mt-[1mm] text-[9.5pt]">
					<span className={cn(CONTACT_LABEL_CLASS, 'mr-[3mm]')}>웹 포트폴리오</span>
					<a href={PRINT_PORTFOLIO_URL}>{PRINT_PORTFOLIO_URL}</a>
				</p>
			</PrintBlock>
		</PrintSheet>
	);
};

export default PrintOthers;
