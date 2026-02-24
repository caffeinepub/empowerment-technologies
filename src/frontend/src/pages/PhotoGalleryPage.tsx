import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Images } from 'lucide-react';
import { campaignContent } from '../content/campaignContent';
import ResponsiveGallery from '../components/ResponsiveGallery';

export default function PhotoGalleryPage() {
  const { photoGallery } = campaignContent;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="outline" className="text-lg px-4 py-2">
          <Images className="w-4 h-4 mr-2" />
          Visual Documentation
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Climate Impact Through the Lens
        </h1>
        <p className="text-lg text-muted-foreground">
          A visual journey through the impacts of climate change and the solutions we can embrace
        </p>
      </div>

      {/* Gallery */}
      <ResponsiveGallery images={photoGallery} />

      {/* Attribution Note */}
      <Card className="max-w-3xl mx-auto bg-muted/50">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            All images are sourced from Unsplash and used under their license for educational purposes.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
