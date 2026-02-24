import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ExternalLink, AlertCircle } from 'lucide-react';

interface ExternalEmbedPanelProps {
  embedUrl: string;
  directUrl: string;
  title: string;
  type: 'form' | 'presentation';
}

export default function ExternalEmbedPanel({ embedUrl, directUrl, title, type }: ExternalEmbedPanelProps) {
  return (
    <Card className="max-w-5xl mx-auto border-2 shadow-xl">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {type === 'form' ? 'Complete the survey below or use the direct link' : 'View the presentation below or use the direct link'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Embed Area */}
        <div className="w-full h-[600px] rounded-lg overflow-hidden bg-muted border-2">
          <iframe
            src={embedUrl}
            title={title}
            className="w-full h-full"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
          >
            Loading…
          </iframe>
        </div>

        {/* Fallback Alert */}
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            If the {type} doesn't load above, please use the direct link below.
          </AlertDescription>
        </Alert>

        {/* Direct Link */}
        <div className="flex justify-center">
          <Button size="lg" asChild>
            <a href={directUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Open {type === 'form' ? 'Survey' : 'Presentation'} in New Tab
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
