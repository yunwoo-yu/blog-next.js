import localFont from 'next/font/local';

/**
 * Pretendard는 굵기별 정적 파일로 등록한다.
 * 가변 폰트(PretendardVariable) 한 개로 400~900을 내면, Chromium 인쇄→PDF 경로가 굵기 축을 잃고
 * 모든 글자를 400(Type3)으로 찍어 제목·소제목·강조가 사라진다. 굵기마다 실제 글리프를 주면
 * 화면·인쇄·PDF 어디서나 400/500/600/700이 그대로 구분된다.
 */
export const pretendard = localFont({
	src: [
		{ path: './Pretendard-Regular.woff2', weight: '400', style: 'normal' },
		{ path: './Pretendard-Medium.woff2', weight: '500', style: 'normal' },
		{ path: './Pretendard-SemiBold.woff2', weight: '600', style: 'normal' },
		{ path: './Pretendard-Bold.woff2', weight: '700', style: 'normal' },
	],
	display: 'swap',
	variable: '--font-pretendard',
});
