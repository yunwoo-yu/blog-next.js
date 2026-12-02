import { ServerCog } from 'lucide-react';

import type { ExampleScreen } from '@/portfolio/examples';
import { cn } from '@/utils/utils';

import { FakeButton, Panel, ValueRow } from './parts';
import type { ExampleTheme } from './theme';

type Data = Extract<ExampleScreen, { kind: 'order-summary' }>['data'];

/** 사전 주문서: 왼쪽 입점업체별 상품·배송비·배송비 쿠폰, 오른쪽 상품 쿠폰·포인트와 서버 확정 결제 금액·결제 버튼. */
const OrderSummary = ({ t, data }: { t: ExampleTheme; data: Data }) => (
	<div className={t.split}>
		<div className="grid content-start gap-[0.4em]">
			{data.vendors.map(vendor => (
				<Panel key={vendor.name} t={t} className="grid content-start gap-[0.25em]">
					<p className={cn('mb-[0.1em] font-bold', t.strong)}>{vendor.name}</p>
					{vendor.lines.map(line => (
						<ValueRow key={line.label} t={t} label={line.label} value={line.value} />
					))}
				</Panel>
			))}
		</div>
		<div className="grid content-start gap-[0.4em]">
			<div className={cn('grid gap-[0.25em] rounded-[0.5em] px-[0.7em] py-[0.4em]', t.box)}>
				{data.discounts.map(line => (
					<ValueRow key={line.label} t={t} label={line.label} value={line.value} />
				))}
			</div>
			<div className={cn('rounded-[0.5em] px-[0.7em] py-[0.4em]', t.accentLine, t.accentFill)}>
				<ValueRow t={t} label={data.confirmedTotal.label} value={data.confirmedTotal.value} />
			</div>
			<FakeButton t={t} primary className="w-full">
				{data.button}
			</FakeButton>
			<p className={cn('flex items-center gap-[0.3em]', t.accentText)}>
				<ServerCog className="size-[1.1em] shrink-0" />
				{data.note}
			</p>
		</div>
	</div>
);

export default OrderSummary;
