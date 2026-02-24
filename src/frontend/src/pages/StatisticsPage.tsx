import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3 } from 'lucide-react';
import { campaignContent } from '../content/campaignContent';
import SimpleCharts from '../components/SimpleCharts';

export default function StatisticsPage() {
  const { statistics } = campaignContent;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="outline" className="text-lg px-4 py-2">
          <BarChart3 className="w-4 h-4 mr-2" />
          Survey Results
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Statistics & Insights
        </h1>
        <p className="text-lg text-muted-foreground">
          Key findings from our community climate awareness survey
        </p>
      </div>

      {/* Summary */}
      <Card className="max-w-4xl mx-auto border-2">
        <CardHeader>
          <CardTitle>Survey Summary</CardTitle>
          <CardDescription>Overview of responses and key takeaways</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/90 leading-relaxed">
            {statistics.summary}
          </p>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="max-w-6xl mx-auto">
        <SimpleCharts insights={statistics.insights} />
      </div>
    </div>
  );
}
