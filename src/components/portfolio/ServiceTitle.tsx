import type { PortfolioCase } from '@/portfolio/cases';

import { FOCUS_RING } from './styles';

/** 공개 서비스 주소가 있는 제목만 외부 링크로 연결한다. */
const ServiceTitle = ({ item }: { item: PortfolioCase }) =>
	item.serviceUrl ? (
		<a
			href={item.serviceUrl}
			target="_blank"
			rel="noopener noreferrer"
			className={`!text-inherit underline decoration-current underline-offset-4 ${FOCUS_RING}`}>
			{item.title}
		</a>
	) : (
		item.title
	);

export default ServiceTitle;
