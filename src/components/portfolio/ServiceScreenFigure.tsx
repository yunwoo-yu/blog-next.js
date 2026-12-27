import Image from 'next/image';

import { getServiceScreenNotice, type ServiceScreen } from '@/portfolio/exhibits';
import { cn } from '@/utils/utils';

interface ServiceScreenFigureProps {
	screen: ServiceScreen;
	className?: string;
}

/**
 * 공개된 서비스 화면 한 장. 지금 열리는 화면을 그대로 보여 주고, 아래에 무엇을 보는지와 어디까지 공개인지 적는다.
 * 가상 예시(ExampleScreen)와 달리 "가상 화면" 표기를 붙이지 않고, 대신 공개 화면이라는 사실과 출처를 적는다.
 * 서버 컴포넌트이고 마우스 상호작용이 없다.
 */
const ServiceScreenFigure = ({ screen, className }: ServiceScreenFigureProps) => (
	<figure data-service-screen={screen.src} className={cn('mt-8', className)}>
		<div className="overflow-hidden rounded-2xl border border-pf-line bg-pf-gray-50">
			<Image
				src={screen.src}
				alt={screen.alt}
				width={screen.width}
				height={screen.height}
				sizes="(min-width: 760px) 680px, calc(100vw - 40px)"
				className="block h-auto w-full"
			/>
		</div>
		<figcaption className="mt-2 break-keep text-[13px] leading-[1.55] text-pf-gray-600">
			<span className="font-semibold text-pf-gray-700">{getServiceScreenNotice(screen.kind)}</span>
			{` · ${screen.caption}`}
		</figcaption>
	</figure>
);

export default ServiceScreenFigure;
