import Link from 'next/link';

import { PORTFOLIO_PATH } from '@/constant';
import { getPrintFeatured, getPrintSpacecraft } from '@/portfolio/print';
import { cn } from '@/utils/utils';

import PrintButton from './PrintButton';
import PrintCase from './PrintCase';
import PrintCover from './PrintCover';
import PrintOthers from './PrintOthers';
import PrintPageStyle from './PrintPageStyle';
import { PrintSheet } from './PrintParts';
import SpacecraftDiagrams from './SpacecraftDiagrams';
import SpacecraftPrintSummary from './SpacecraftPrintSummary';
import { TEXT_LINK_CLASS } from './styles';
import { Column } from './ui';

/**
 * 인쇄 문서의 바탕. 이름 붙은 쪽 [page:pf-print] 은 포트폴리오 스타일시트의 @page 규칙과 짝이다.
 * 아래 하위 선택자는 전역 규칙 보정이다: 글 본문용 `article p` 의 넓은 줄 간격을 되돌린다.
 */
const PRINT_ROOT_CLASS = cn(
	'mx-auto max-w-[174mm] px-[4mm] pb-[12mm] print:max-w-none print:p-0',
	'break-keep text-[9.5pt] leading-[1.55] text-print-ink-2 [page:pf-print] [print-color-adjust:exact]',
	'[&_:is(h1,h2,h3,h4)]:break-after-avoid',
	'[&_a]:text-print-accent [&_a]:underline [&_a]:[overflow-wrap:anywhere]',
	'[&_p]:[line-height:inherit] [&_p]:[orphans:3] [&_p]:[widows:3]',
);

/** 한 번에 PDF 로 저장하는 인쇄용 문서: 표지 → 대표 사례(각각 새 쪽에서 시작) → 개인 프로젝트 → 마무리(일하는 방식·그 밖의 작업·연락처). */
const PortfolioPrint = () => {
	const spacecraft = getPrintSpacecraft();

	return (
		<div className={PRINT_ROOT_CLASS}>
			<PrintPageStyle />
			<Column className="flex flex-wrap items-center justify-between gap-3 py-4 print:hidden">
				<Link href={PORTFOLIO_PATH} className={`${TEXT_LINK_CLASS} text-[15px]`}>
					← 포트폴리오로
				</Link>
				<PrintButton />
			</Column>

			<PrintCover />
			{getPrintFeatured().map(({ item, ...entry }, index) => (
				<PrintCase key={item.slug} item={item} entry={entry} index={index} />
			))}
			<PrintCase
				item={spacecraft.item}
				entry={spacecraft.entry}
				index={spacecraft.index}
				troubles={[]}
				printScreen={spacecraft.printScreen}
				fullWidthScreen
				afterResult={<SpacecraftPrintSummary />}
			/>
			<PrintSheet
				data-print-page="spacecraft-system"
				aria-labelledby="print-spacecraft-system"
				className="print:min-h-0">
				<header className="border-t-[2pt] border-print-ink pt-[3mm]">
					<p className="text-[9.5pt] font-bold text-print-ink-3">개인 프로젝트 · SpaceCraft</p>
					<h2 id="print-spacecraft-system" className="mt-[2mm] text-[16pt] font-bold text-print-ink">
						SpaceCraft 시스템 구조
					</h2>
				</header>
				<div className="mt-[5mm]">
					<SpacecraftDiagrams />
				</div>
			</PrintSheet>
			<PrintOthers />
		</div>
	);
};

export default PortfolioPrint;
