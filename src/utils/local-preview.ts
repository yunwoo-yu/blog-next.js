import { notFound } from 'next/navigation';

/**
 * 이전에 공개하던 2026-10-15 이력서(/resume/archive)는 공개하지 않고
 * 로컬 개발 서버에서 BLOG_NEXT_LOCAL_RESUME=1 일 때만 연다.
 */
export function isLocalPreviewEnabled() {
	return process.env.NODE_ENV === 'development' && process.env.BLOG_NEXT_LOCAL_RESUME === '1';
}

export function requireLocalPreview() {
	if (!isLocalPreviewEnabled()) notFound();
}
