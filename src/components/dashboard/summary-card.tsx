import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency, formatNumber } from '@/lib/utils';
import type { ReactNode } from 'react';

type SummaryCardProps = {
  title: string;
  value: number;
  icon: ReactNode;
  change?: string;
  isCurrency?: boolean;
};

export default function SummaryCard({
  title,
  value,
  icon,
  change,
  isCurrency = false,
}: SummaryCardProps) {
  const formattedValue = isCurrency ? formatCurrency(value) : formatNumber(value);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{formattedValue}</div>
        {change && (
          <p className="text-xs text-muted-foreground">{change} from last month</p>
        )}
      </CardContent>
    </Card>
  );
}
