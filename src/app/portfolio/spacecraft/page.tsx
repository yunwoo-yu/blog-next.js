import type { Metadata } from 'next';

import ServiceScreenFigure from '@/components/portfolio/ServiceScreenFigure';
import SpacecraftDiagrams from '@/components/portfolio/SpacecraftDiagrams';
import {
	SPACECRAFT_CASE,
	SPACECRAFT_PROPOSALS_SCREEN,
	SPACECRAFT_SCREEN,
	SPACECRAFT_STORY,
	SPACECRAFT_USAGE,
} from '@/portfolio/spacecraft';

import { buildCaseMetadata, CasePage } from '../case-page';

export const metadata: Metadata = buildCaseMetadata(SPACECRAFT_CASE);

/** 개인 프로젝트 SpaceCraft 사례. 이력서에서 파생한 사례와 달리 원문을 이 파일 옆 데이터에서 직접 읽는다. */
export default function SpacecraftPortfolioCasePage() {
	return (
		<CasePage item={SPACECRAFT_CASE} screen={SPACECRAFT_SCREEN} story={SPACECRAFT_STORY}>
			<p className="mt-4 text-[14px] leading-relaxed text-pf-gray-700">
				활성 사용자는 GA4, 회원 수는 D1 집계입니다. Cloudflare에서 측정한 LCP는 P75 기준{' '}
				{(SPACECRAFT_USAGE.webVitals.lcpMs / 1000).toFixed(2)}초였습니다.
			</p>
			<ServiceScreenFigure screen={SPACECRAFT_PROPOSALS_SCREEN} />
			<section aria-labelledby="spacecraft-system" className="mt-14">
				<h2 id="spacecraft-system" className="mb-5 text-[22px] font-bold text-pf-gray-900">
					시스템 구조
				</h2>
				<SpacecraftDiagrams />
			</section>
		</CasePage>
	);
}
