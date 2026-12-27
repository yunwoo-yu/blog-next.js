import type { ReactNode } from 'react';
import { renderRichText } from '@/components/resume/highlight';
import type { CaseStage, PortfolioCase } from '@/portfolio/cases';
import { getExampleScreen } from '@/portfolio/examples';
import { getExhibit, type ServiceScreen } from '@/portfolio/exhibits';
import { getPrintTroubles, type PrintFeatured } from '@/portfolio/print';
import type { Trouble } from '@/portfolio/stories';
import { cn } from '@/utils/utils';
import ExampleScreen from './ExampleScreen';
import { splitParagraphs } from './Paragraphs';
import PrintDiagram from './PrintDiagram';
import { PrintBlock, PrintScreenFigure, PrintSheet } from './PrintParts';
import ServiceTitle from './ServiceTitle';

interface PrintCaseProps {
	item: PortfolioCase;
	entry: PrintFeatured;
	/** 0부터 센 사례 번호. null 이면 번호를 찍지 않는다(개인 프로젝트). */
	index: number | null;
	/** 구현 포인트. 주지 않으면 slug 로 스토리에서 고른다. */
	troubles?: Trouble[];
	/** 지면에 싣는 실제 서비스 화면. 주지 않으면 전시 데이터의 인쇄용 크롭을 쓴다. */
	printScreen?: ServiceScreen;
	/** 서비스 화면을 전체 너비로 싣고 결과는 아래에 배치한다. */
	fullWidthScreen?: boolean;
	/** 결과 아래에 덧붙이는 요약 블록(예: 개인 프로젝트의 주요 지표·기술 스택). */
	afterResult?: ReactNode;
}

/** "문제"·"해결"·"결과" 본문. 이력서 원문의 강조 문구는 굵게 그린다. */
const StageText = ({ text, highlights, links }: { text: string; highlights: string[]; links?: CaseStage['links'] }) => (
	<>
		{splitParagraphs(text).map(paragraph => (
			<p key={paragraph}>{renderRichText(paragraph, highlights, links, '')}</p>
		))}
	</>
);

/**
 * 사례 한 건. 새 쪽에서 시작해 내용만큼 이어진다(쪽 수를 고정하지 않는다).
 * 순서: 머리·한 줄 요약 → 문제 → 해결 → 구현 포인트(도식) → 예시 화면·결과. 블록마다 쪽 사이에서 잘리지 않게 한다.
 */
const PrintCase = ({
	item,
	entry,
	index,
	troubles: givenTroubles,
	printScreen,
	fullWidthScreen,
	afterResult,
}: PrintCaseProps) => {
	const number = index === null ? null : String(index + 1).padStart(2, '0');
	const problem = item.stages.find(stage => stage.id === 'problem');
	const solution = item.stages.find(stage => stage.id === 'contribution');
	const result = item.stages.find(stage => stage.id === 'result');
	const troubles = givenTroubles ?? getPrintTroubles(item.slug);
	const titleId = `print-case-${item.slug}`;
	const example = getExampleScreen(item.slug);
	// 공개 화면이 있는 사례는 인쇄용 크롭을, 없으면 가상 예시를 지면에 넣는다.
	const screen = printScreen ?? getExhibit(item.slug)?.printScreen;
	const hasFigure = Boolean(screen || example);

	return (
		<article data-print-case={item.slug} aria-labelledby={titleId}>
			<PrintSheet data-print-page="case" className="print:min-h-0">
				<header className="flex items-baseline gap-[3mm] border-t-[2pt] border-print-ink pt-[3mm]">
					{number && (
						<span className="text-[20pt] font-bold leading-none tabular-nums text-print-num" aria-hidden="true">
							{number}
						</span>
					)}
					<span className="text-[9.5pt] text-print-ink-3">
						<span className="font-bold text-print-ink">{item.organization}</span>
						{' · '}
						{[item.service, item.period].filter(Boolean).join(' · ')}
					</span>
				</header>
				<h2 id={titleId} className="mt-[2mm] max-w-[160mm] text-[16pt] font-bold leading-[1.4] text-print-ink">
					<ServiceTitle item={item} />
				</h2>

				<p
					data-print-oneline
					className="mt-[3mm] max-w-[160mm] break-inside-avoid border-l-[3pt] border-print-ink pl-[4mm] text-[10pt] font-semibold text-print-ink">
					{entry.oneLine}
				</p>

				{problem && (
					<PrintBlock id={`${titleId}-problem`} title={problem.heading ?? '문제'} className="break-inside-avoid">
						<StageText text={problem.text} highlights={problem.highlights} />
					</PrintBlock>
				)}

				{solution && (
					<PrintBlock id={`${titleId}-solution`} title={solution.heading ?? '해결'}>
						<StageText text={solution.text} highlights={solution.highlights} />
					</PrintBlock>
				)}

				{troubles.length > 0 && (
					<PrintBlock id={`${titleId}-troubles`} title="구현 포인트">
						<ul>
							{troubles.map((trouble, order) => (
								<li
									key={trouble.problem}
									className={cn(
										'break-inside-avoid [&>p]:max-w-[160mm]',
										order > 0 && 'mt-[3mm] border-t-[0.5pt] border-print-rule pt-[3mm]',
									)}
									data-testid="trouble">
									<h4 className="mb-[1mm] text-[10pt] font-bold text-print-ink">{trouble.problem}</h4>
									{trouble.diagram ? (
										<PrintDiagram diagram={trouble.diagram} />
									) : (
										<StageText text={trouble.fix} highlights={[]} />
									)}
								</li>
							))}
						</ul>
					</PrintBlock>
				)}

				{/* 읽는 순서는 예시 → 결과. 화면을 전체 너비로 쓰는 사례는 두 구역을 세로로 쌓는다. */}
				<div
					className={cn(
						'mt-[4mm] break-inside-avoid',
						fullWidthScreen && 'print:[&>figure]:max-w-[150mm]',
						hasFigure &&
							!fullWidthScreen &&
							'grid grid-cols-1 items-start gap-[4mm] sm:grid-cols-[105mm_minmax(0,1fr)] sm:gap-[6mm] print:grid-cols-[105mm_minmax(0,1fr)] print:gap-[6mm]',
					)}>
					{screen && <PrintScreenFigure screen={screen} />}
					{!screen && example && <ExampleScreen example={example} variant="print" className="break-inside-avoid" />}
					{result && (
						<PrintBlock
							id={`${titleId}-result`}
							title={result.heading ?? '결과'}
							className={cn('break-inside-avoid', !fullWidthScreen && 'mt-0')}>
							<StageText text={result.text} highlights={result.highlights} links={result.links} />
						</PrintBlock>
					)}
				</div>
				{afterResult}
			</PrintSheet>
		</article>
	);
};

export default PrintCase;
