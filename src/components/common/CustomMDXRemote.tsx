// @ts-expect-error no types
import remarkA11yEmoji from '@fec/remark-a11y-emoji';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode, { type Options } from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkBreaks from 'remark-breaks';
import remarkGfm from 'remark-gfm';

import { mdxComponents } from '@/mdx-components';

interface CustomMDXRemoteProps {
	source: string;
}

const options: Options = {
	keepBackground: false,
	theme: {
		dark: 'github-dark',
		light: 'github-light',
	},
};

const CustomMDXRemote = ({ source }: CustomMDXRemoteProps) => {
	return (
		<div className="prose max-w-4xl [overflow-wrap:anywhere] dark:prose-invert [&_pre]:[overflow-wrap:normal]">
			<MDXRemote
				source={source}
				options={{
					mdxOptions: {
						remarkPlugins: [remarkGfm, remarkA11yEmoji, remarkBreaks],
						rehypePlugins: [[rehypePrettyCode, options], rehypeSlug],
					},
				}}
				components={mdxComponents}
			/>
		</div>
	);
};

export default CustomMDXRemote;
