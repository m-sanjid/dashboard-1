import { ArrowDown, ArrowUp, MoreHorizontal, Pin, Settings, Share2, Trash, TriangleAlert } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardToolbar } from './ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const stats = [
  {
    title: 'Total Tax Liability',
    value: 12450,
    delta: 8.2,
    lastMonth: 11506,
    positive: false,
    prefix: '$',
    suffix: '',
  },
  {
    title: 'Total Deductions',
    value: 3240,
    delta: 12.5,
    lastMonth: 2880,
    positive: true,
    prefix: '$',
    suffix: '',
  },
  {
    title: 'Estimated Refund',
    value: 1450,
    delta: -5.2,
    lastMonth: 1530,
    positive: false,
    prefix: '$',
    suffix: '',
  },
  {
    title: 'Taxable Income',
    value: 85400,
    delta: 4.3,
    lastMonth: 81880,
    positive: true,
    prefix: '$',
    suffix: '',
  },
];

function formatNumber(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return n.toLocaleString();
  return n.toString();
}

export default function StatisticCard1() {
  return (
    <div className="grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="border-0">
            <CardTitle className="text-muted-foreground text-sm font-medium">{stat.title}</CardTitle>
            <CardToolbar>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="dim" size="sm" mode="icon" className="-me-1.5">
                    <MoreHorizontal />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" side="bottom">
                  <DropdownMenuItem>
                    <Settings />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <TriangleAlert /> Add Alert
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Pin /> Pin to Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Share2 /> Share
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    <Trash />
                    Remove
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardToolbar>
          </CardHeader>
          <CardContent className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-medium text-foreground tracking-tight">
                {stat.prefix + formatNumber(stat.value) + stat.suffix}
              </span>
              <Badge variant={stat.positive ? 'success' : 'destructive'} appearance="light">
                {stat.delta > 0 ? <ArrowUp /> : <ArrowDown />}
                {Math.abs(stat.delta)}%
              </Badge>
            </div>
            <div className="text-xs text-muted-foreground mt-2 border-t pt-2.5">
              Vs last month:{' '}
              <span className="font-medium text-foreground">
                {stat.prefix + formatNumber(stat.lastMonth) + stat.suffix}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
