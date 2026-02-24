import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Video } from 'lucide-react';

interface EmbeddedVideoProps {
  embedUrl: string;
  sourceUrl: string;
  title: string;
  reflection: string;
}

export default function EmbeddedVideo({ embedUrl, sourceUrl, title, reflection }: EmbeddedVideoProps) {
  return (
    <Card className="border-2 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Video className="w-6 h-6 text-primary" />
          Related Video
        </CardTitle>
        <CardDescription>Educational content about our chosen issue</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Video Embed */}
        <div className="aspect-video w-full rounded-lg overflow-hidden bg-muted">
          <iframe
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>

        {/* Source Link */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="font-semibold text-lg">{title}</p>
            <p className="text-sm text-muted-foreground">Source: National Geographic</p>
          </div>
          <Button variant="outline" asChild>
            <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Watch on YouTube
            </a>
          </Button>
        </div>

        {/* Reflection */}
        <div className="bg-accent/20 rounded-lg p-6 border border-accent/30">
          <h3 className="text-xl font-semibold mb-3">Our Reflection</h3>
          <p className="text-foreground/90 leading-relaxed">{reflection}</p>
        </div>
      </CardContent>
    </Card>
  );
}
