import type { Metadata } from 'next';
import type { Author } from 'next/dist/lib/metadata/types/metadata-types';

export const BASE_URL = 'https://ycow-dev.com';

/** 이력서·주소 표기에 쓰는 www 호스트의 블로그 주소. BASE_URL 과 값이 다르므로 합치지 않는다. */
export const WWW_BASE_URL = 'https://www.ycow-dev.com';

export const BLOG_POSTS_PATH = '/blog/posts';
/** 최신 이력서. 공개 페이지다. */
export const RESUME_PATH = '/resume';
/** 경력기술서. 이력서의 프로젝트를 문제·기여·결과로 풀어 쓴 공개 페이지다(검색 노출은 막는다). */
export const CAREER_DESCRIPTION_PATH = `${RESUME_PATH}/career`;
/** 2026-10-15 이력서가 있던 옛 주소. 경력기술서로 넘긴다. */
export const RESUME_ARCHIVE_PATH = `${RESUME_PATH}/archive`;
export const CAREER_PATH = '/career';
export const PORTFOLIO_PATH = '/portfolio';

/** 이력서와 포트폴리오 상세가 같이 가리키는 블로그 글(역방향 무한스크롤). */
export const REVERSE_INFINITE_SCROLL_POST_URL = `${WWW_BASE_URL}${BLOG_POSTS_PATH}/next/reverse_infinite_scroll`;

// 프로필 이름을 한글로 바꾸면 LinkedIn 공개 URL 슬러그도 따라 바뀐다.
// 뒤 식별자(65095b263)는 그대로이므로 같은 프로필이다.
export const LINKEDIN_URL = 'https://www.linkedin.com/in/%EC%9C%A4%EC%9A%B0-%EC%9C%A0-65095b263/';

export const GITHUB_URL = 'https://github.com/yunwoo-yu';

/** 오픈소스 기여 PR(머지됨) 목록. 이력서 대외활동과 포트폴리오 PDF 가 같이 가리킨다. */
export const ARGO_WORKFLOWS_PR_URL =
	'https://github.com/argoproj/argo-workflows/pulls?q=is%3Apr+is%3Amerged+involves%3Ayunwoo-yu';

/** 항해플러스 프론트엔드 6기 최종 주차 성능 최적화 과제가 BP(Best Practice)로 선정된 PR. */
export const HANGHAE_BP_PR_URL = 'https://github.com/hanghae-plus/front_6th_chapter4-2/pull/24';

/** 이력서·포트폴리오 표지에 싣는 연락처 이메일. */
export const CONTACT_EMAIL = 'skypnal12@gmail.com';

// METADATA
export const META_TITLE = 'Ycow FE Dev Blog';
export const META_DESCRIPTION = '프론트엔드 개발자 Ycow의 개발 블로그 입니다.';
export const META_AUTHOR_NAME = '유윤우';
const META_APPLICATION_NAME = 'Ycow Dev Blog';
const META_AUTHOR: Author[] = [{ name: META_AUTHOR_NAME, url: LINKEDIN_URL }];
const META_GENERATOR = 'Next.js + Typescript';
const META_KEYWORDS = ['Front-End', 'Developer', 'Blog', 'Next.js', 'React.js', 'Typescript'];
const META_REFERRER = 'origin';
const META_CREATOR = META_AUTHOR_NAME;
const META_PUBLISHER = META_AUTHOR_NAME;
const META_CATEGORY = 'Blog';

export const ROOT_META_DATA: Metadata = {
	// 없으면 OG/트위터 이미지가 localhost 기준으로 해석되어 공유 썸네일이 깨진다.
	metadataBase: new URL(BASE_URL),
	title: META_TITLE,
	description: META_DESCRIPTION,
	applicationName: META_APPLICATION_NAME,
	authors: META_AUTHOR,
	generator: META_GENERATOR,
	keywords: META_KEYWORDS,
	referrer: META_REFERRER,
	creator: META_CREATOR,
	publisher: META_PUBLISHER,
	category: META_CATEGORY,
	// canonical은 여기 두지 않는다. 루트에 두면 /privacy 같은 하위 페이지까지 상속받아
	// 서로 다른 페이지가 같은 정규 URL을 가리키는 잘못된 중복 신호가 된다.
	alternates: {
		types: { 'application/rss+xml': [{ url: '/feed.xml', title: META_TITLE }] },
	},
	verification: {
		google: 'ax_0fwy0VtSqLoetzvw8ap6chPh_IIt5WbYLSKJYlCA',
		other: {
			'naver-site-verification': 'e38c31efbed18a8c733106f790f2a1bc92fdda3b',
		},
	},
	openGraph: {
		title: META_TITLE,
		description: META_DESCRIPTION,
		type: 'website',
		locale: 'ko_KR',
		siteName: META_APPLICATION_NAME,
		images: ['/images/og_thumbnail.png'],
	},
	twitter: {
		card: 'summary_large_image',
		title: META_TITLE,
		description: META_DESCRIPTION,
		creator: '@Ycow',
		images: ['/images/og_thumbnail.png'],
	},
};

export const WEB_PATH = {
	POSTS: {
		path: () => BLOG_POSTS_PATH,
		label: 'Posts',
	},
	PORTFOLIO: {
		path: () => PORTFOLIO_PATH,
		label: 'Portfolio',
	},
	RESUME: {
		path: () => RESUME_PATH,
		label: 'Resume',
	},
};
