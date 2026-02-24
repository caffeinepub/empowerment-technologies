import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Insight {
  label: string;
  value: number;
  description: string;
  type: 'percentage' | 'count';
}

interface SimpleChartsProps {
  insights: Insight[];
}

export default function SimpleCharts({ insights }: SimpleChartsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {insights.map((insight, index) => (
        <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">{insight.label}</CardTitle>
            <CardDescription>{insight.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Visual Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold text-primary">
                  {insight.value}{insight.type === 'percentage' ? '%' : ''}
                </span>
              </div>
              <div className="w-full h-8 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2"
                  style={{ width: `${insight.type === 'percentage' ? insight.value : Math.min(insight.value, 100)}%` }}
                >
                  <span className="text-xs font-bold text-primary-foreground">
                    {insight.value}{insight.type === 'percentage' ? '%' : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* Donut Chart Representation */}
            <div className="flex justify-center">
              <svg width="120" height="120" viewBox="0 0 120 120" className="transform -rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="oklch(var(--muted))"
                  strokeWidth="20"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="oklch(var(--primary))"
                  strokeWidth="20"
                  strokeDasharray={`${(insight.type === 'percentage' ? insight.value : Math.min(insight.value, 100)) * 3.14} 314`}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
