import { notFound } from 'next/navigation';

export function isLocalResumeEnabled() {
	return process.env.NODE_ENV === 'development' && process.env.BLOG_NEXT_LOCAL_RESUME === '1';
}

export function requireLocalResume() {
	if (!isLocalResumeEnabled()) notFound();
}
