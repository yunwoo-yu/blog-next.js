import { notFound } from 'next/navigation';

export function requireLocalResume() {
	if (process.env.NODE_ENV !== 'development' || process.env.BLOG_NEXT_LOCAL_RESUME !== '1') notFound();
}
