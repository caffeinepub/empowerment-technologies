import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

interface ResearchLiterature {
  title: string;
  authors: string;
  source: string;
  year: string;
  summary: string;
}

interface ResearchLiteratureCardProps {
  research: ResearchLiterature;
}

export default function ResearchLiteratureCard({ research }: ResearchLiteratureCardProps) {
  return (
    <Card className="border-2 hover:shadow-lg transition-shadow h-full">
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg leading-tight">{research.title}</CardTitle>
            <CardDescription className="text-sm">
              {research.authors}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium">{research.source}</span>
          <span>•</span>
          <span>{research.year}</span>
        </div>
        <p className="text-sm text-foreground/90 leading-relaxed">
          {research.summary}
        </p>
      </CardContent>
    </Card>
  );
}
