import { notFound } from 'next/navigation';

/**
 * 작업 중인 최신 이력서(/resume/latest)와 포트폴리오(/portfolio)는 공개하지 않고
 * 로컬 개발 서버에서 BLOG_NEXT_LOCAL_RESUME=1 일 때만 연다.
 */
export function isLocalPreviewEnabled() {
	return process.env.NODE_ENV === 'development' && process.env.BLOG_NEXT_LOCAL_RESUME === '1';
}

export function requireLocalPreview() {
	if (!isLocalPreviewEnabled()) notFound();
}
