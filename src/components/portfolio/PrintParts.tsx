import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { SERVICE_SCREEN_NOTICE, type ServiceScreen } from '@/portfolio/exhibits';
import { cn } from '@/utils/utils';

/** 인쇄 문서(/portfolio/print)의 반복 조각. 색은 tailwind.config.ts 의 print-* 토큰, 크기는 pt·mm 임의값을 쓴다. */

/** 연락처·참고 링크 앞의 굵은 라벨. */
export const CONTACT_LABEL_CLASS = 'min-w-[14mm] flex-none font-bold text-print-ink';

/** 표지의 작은 구역 제목(경력·연락처·기술 스택·대표 사례). */
export const PrintLabel = ({ id, children }: { id: string; children: ReactNode }) => (
	<h2 id={id} className="text-[9pt] font-bold tracking-[0.02em] text-print-ink">
		{children}
	</h2>
);

interface PrintSheetProps extends ComponentPropsWithoutRef<'section'> {
	/** 인쇄에서 이 묶음을 새 쪽에서 시작한다(표지는 false). */
	breakBefore?: boolean;
}

/**
 * 인쇄 묶음(표지·사례·마지막 쪽). 화면에서는 점선으로 나눠 미리 보여 주고, 인쇄에서는 여백 없이 새 쪽에서 시작한다.
 * 최소 높이는 표지처럼 한 쪽을 채워야 하는 묶음만 쓰고, 내용만큼 흐르는 묶음은 print:min-h-0 으로 끈다.
 */
export const PrintSheet = ({ breakBefore = true, className, ...props }: PrintSheetProps) => (
	<section
		className={cn(
			'min-h-[250mm] border-b border-dashed border-print-rule py-[6mm] print:border-b-0 print:p-0',
			breakBefore && 'print:break-before-page',
			className,
		)}
		{...props}
	/>
);

interface PrintBlockProps {
	id: string;
	title: string;
	className?: string;
	children: ReactNode;
}

/** 제목 + 본문 구역. 본문 문단은 160mm 폭으로 줄여 읽기 좋은 줄 길이를 지키고, 문단 사이는 1.5mm 띄운다. */
export const PrintBlock = ({ id, title, className, children }: PrintBlockProps) => (
	<section aria-labelledby={id} className={cn('mt-[3.5mm] [&>p+p]:mt-[1.5mm] [&>p]:max-w-[160mm]', className)}>
		<h3 id={id} className="mb-[1.5mm] text-[11.5pt] font-bold text-print-ink">
			{title}
		</h3>
		{children}
	</section>
);

/**
 * 인쇄 지면에 넣는 실제 서비스 화면 크롭. 화면을 105mm 칸에 맞춰 잘라 두었으므로 그대로 채운다.
 * PDF 에서 해상도가 깎이지 않도록 next/image 대신 원본 파일을 쓴다(이미지의 width·height 는 원본 크롭의 픽셀).
 */
export const PrintScreenFigure = ({ screen }: { screen: ServiceScreen }) => (
	<figure data-print-screen={screen.src} className="mt-0 break-inside-avoid">
		{/* biome-ignore lint/performance/noImgElement: PDF 는 이미지 최적화 경로를 거치면 인쇄 해상도가 떨어진다. */}
		<img
			src={screen.src}
			alt={screen.alt}
			width={screen.width}
			height={screen.height}
			className="block w-full rounded-[1.5mm] border-[0.5pt] border-print-rule"
		/>
		<figcaption className="mt-[1.5mm] text-[6.5pt] leading-[1.45] text-print-ink-3">
			<span className="font-semibold text-print-ink-2">{SERVICE_SCREEN_NOTICE}</span>
			{` · ${screen.caption}`}
		</figcaption>
	</figure>
);
