import type { ReactNode } from 'react';

import type { ResumeLinkProps } from './ResumeLink';

const escapeRegExp = (value: string) => value.replace(/[.*+?^{}$()|[\]\\]/g, '\\$&');

/** 인쇄용 전역 스타일(a { text-decoration: none })을 !로 덮어써 PDF에서도 링크임이 보이게 한다. */
const linkClassName =
	'text-blue-600 underline underline-offset-2 hover:text-blue-700 print:!text-blue-700 print:!underline dark:text-blue-400';

/** 이 길이 이하의 괄호 설명은 통째로 줄을 바꾼다. 더 길면 좁은 화면에서 넘치므로 묶지 않는다. */
const MAX_PAREN_LENGTH = 22;
/** 이 길이 이하의 가운뎃점 묶음(예: 모델·텍스처)은 가운뎃점이 줄 맨 앞에 오지 않게 통째로 줄을 바꾼다. */
const MAX_DOT_CHAIN_LENGTH = 16;
/**
 * 띄어쓰기가 있어도 떨어지면 읽기 어려운 구절. 문장 데이터는 그대로 두고 그릴 때만 한 줄에 묶는다.
 * 묶은 만큼 줄이 늘 수 있으므로 이력서 인쇄가 2쪽에 들어가는지 확인하고 더한다('Open Graph'는 한 줄이 늘어 뺐다).
 */
const KEEP_PHRASES = ['공식 codemod', 'git worktree'];
const PHRASES = new RegExp(`(${KEEP_PHRASES.map(escapeRegExp).join('|')})`, 'g');
const PAREN_OR_DOT_CHAIN = /(\([^()]+\)|[^\s()·]+(?:·[^\s()·]+)+)/g;

const nowrap = (part: string, key: string) => (
	<span key={key} className="whitespace-nowrap print:!inline">
		{part}
	</span>
);

/**
 * 띄어쓰기 단위 줄바꿈(break-keep)에서도 어색하게 끊기는 구절, 짧은 괄호 설명, 가운뎃점 묶음을
 * 줄바꿈하지 않는 span 으로 감싼다. 글자는 바꾸지 않으므로 복사·검색되는 텍스트는 그대로다.
 * 구절을 먼저 떼어 내야 구절·괄호·가운뎃점 묶음이 이어져 한 줄보다 긴 덩어리가 되지 않는다.
 * 인쇄 전역 규칙(article li > span:last-child { display: block })에 걸리지 않게 print:!inline 을 둔다.
 */
const keepTogether = (text: string, keyPrefix: string): ReactNode[] =>
	text.split(PHRASES).flatMap((phrasePart, phraseIndex) => {
		const key = `${keyPrefix}-${phraseIndex}`;
		if (phraseIndex % 2 === 1) return [nowrap(phrasePart, key)];

		return phrasePart.split(PAREN_OR_DOT_CHAIN).map((part, index) => {
			const limit = part.startsWith('(') ? MAX_PAREN_LENGTH : MAX_DOT_CHAIN_LENGTH;
			return index % 2 === 1 && part.length <= limit ? nowrap(part, `${key}-${index}`) : part;
		});
	});

/**
 * 강조 문구는 굵게, 링크는 문장 안의 같은 문구에 직접 건다.
 * 문장에 링크 제목이 없으면 끝에 "(제목)" 형태로 붙인다. 대괄호 형태([제목])는 쓰지 않는다.
 */
export const renderRichText = (
	text: string,
	highlights: string[] = [],
	links: ResumeLinkProps[] = [],
	linkClass: string = linkClassName,
) => {
	const inText = links.filter(link => text.includes(link.title));
	const trailing = links.filter(link => !text.includes(link.title));
	const tokens = [...highlights, ...inText.map(link => link.title)];

	const body =
		tokens.length === 0
			? keepTogether(text, 'text')
			: text.split(new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'g')).map((part, index) => {
					const link = inText.find(item => item.title === part);

					if (link) {
						return (
							<a
								key={`${part}-${index}`}
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								className={linkClass}>
								{part}
							</a>
						);
					}

					return highlights.includes(part) ? (
						<strong key={`${part}-${index}`} className="font-bold text-gray-950 print:!text-gray-950 dark:text-gray-50">
							{keepTogether(part, `${index}`)}
						</strong>
					) : (
						keepTogether(part, `${index}`)
					);
				});

	return (
		<>
			{body}
			{trailing.length > 0 && (
				<>
					{' '}
					{trailing.map((link, index) => (
						<span key={link.url}>
							{index > 0 && ' '}
							{/* 괄호·쉼표가 줄 맨 앞으로 떨어지지 않게 링크 옆 표시까지 한 덩어리로 묶는다. */}
							<span className="whitespace-nowrap print:!inline">
								{index === 0 && '('}
								<a href={link.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
									{link.title}
								</a>
								{index < trailing.length - 1 ? ',' : ')'}
							</span>
						</span>
					))}
				</>
			)}
		</>
	);
};

export const renderHighlightedText = (text: string, highlights: string[]) => renderRichText(text, highlights);
