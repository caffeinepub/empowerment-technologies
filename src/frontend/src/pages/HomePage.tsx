import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Leaf } from 'lucide-react';
import { campaignContent } from '../content/campaignContent';
import EmbeddedVideo from '../components/EmbeddedVideo';
import CampaignMaterialsSection from '../components/CampaignMaterialsSection';

export default function HomePage() {
  const { issue, mainVideo, campaignMaterials } = campaignContent;

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-3xl" />
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <Badge variant="outline" className="text-lg px-4 py-2">
            <Leaf className="w-4 h-4 mr-2" />
            Social Issue Campaign
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
            {issue.title}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            {issue.subtitle}
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="max-w-4xl mx-auto space-y-8">
        <Card className="border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl">About This Issue</CardTitle>
            <CardDescription className="text-base">
              Understanding the challenge and why it matters
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-foreground leading-relaxed">{issue.introduction}</p>
            </div>
            
            <div className="bg-accent/20 rounded-lg p-6 border border-accent/30">
              <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-primary" />
                Why We Chose This Issue
              </h3>
              <p className="text-foreground/90 leading-relaxed">{issue.whyWeChoseThis}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Video Section */}
      <section className="max-w-5xl mx-auto">
        <EmbeddedVideo
          embedUrl={mainVideo.embedUrl}
          sourceUrl={mainVideo.sourceUrl}
          title={mainVideo.title}
          reflection={mainVideo.reflection}
        />
      </section>

      {/* Campaign Materials Section */}
      <section className="max-w-6xl mx-auto">
        <CampaignMaterialsSection
          slogan={campaignMaterials.slogan}
          materials={campaignMaterials.materials}
        />
      </section>
    </div>
  );
}
