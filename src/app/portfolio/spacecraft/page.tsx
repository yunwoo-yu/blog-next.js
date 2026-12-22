import type { Metadata } from 'next';

import { TEXT_LINK_CLASS } from '@/components/portfolio/styles';
import { SPACECRAFT_CASE, SPACECRAFT_SCREEN, SPACECRAFT_STORY, SPACECRAFT_URL } from '@/portfolio/spacecraft';

import { buildCaseMetadata, CasePage } from '../case-page';

export const metadata: Metadata = buildCaseMetadata(SPACECRAFT_CASE);

/** 개인 프로젝트 SpaceCraft 사례. 이력서에서 파생한 사례와 달리 원문을 이 파일 옆 데이터에서 직접 읽는다. */
export default function SpacecraftPortfolioCasePage() {
	return (
		<CasePage item={SPACECRAFT_CASE} screen={SPACECRAFT_SCREEN} story={SPACECRAFT_STORY}>
			<p className="mt-12 text-[15px] leading-[1.6] text-pf-gray-700">
				공개 서비스:{' '}
				<a href={SPACECRAFT_URL} target="_blank" rel="noopener noreferrer" className={TEXT_LINK_CLASS}>
					baronote.net
				</a>
			</p>
		</CasePage>
	);
}
