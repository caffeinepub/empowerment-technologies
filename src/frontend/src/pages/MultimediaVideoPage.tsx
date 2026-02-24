import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Video, ExternalLink, Lightbulb, Heart, Target } from 'lucide-react';
import { campaignContent } from '../content/campaignContent';

export default function MultimediaVideoPage() {
  const { campaignVideo, multimediaContent } = campaignContent;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="outline" className="text-lg px-4 py-2">
          <Video className="w-4 h-4 mr-2" />
          Campaign Video
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Campaign Video
        </h1>
        <p className="text-lg text-muted-foreground">
          {campaignVideo.description}
        </p>
      </div>

      {/* Main Video */}
      <Card className="max-w-5xl mx-auto border-2 shadow-xl">
        <CardContent className="p-0">
          <div className="aspect-video w-full">
            <iframe
              src={campaignVideo.embedUrl}
              title={campaignVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-t-lg"
            />
          </div>
          <div className="p-6 space-y-4">
            <h2 className="text-2xl font-bold">{campaignVideo.title}</h2>
            <Button variant="outline" asChild>
              <a href={campaignVideo.sourceUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Watch on YouTube
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Supporting Content */}
      <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2">
        {/* Key Message */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-primary" />
              Key Message
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90 leading-relaxed">
              {multimediaContent.keyMessage}
            </p>
          </CardContent>
        </Card>

        {/* What We Learned */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-destructive" />
              What We Learned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground/90 leading-relaxed">
              {multimediaContent.whatWeLearned}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Highlights */}
      <Card className="max-w-5xl mx-auto border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Action Highlights
          </CardTitle>
          <CardDescription>
            Practical steps everyone can take to combat climate change
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-3 md:grid-cols-2">
            {multimediaContent.highlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-accent/20 border border-accent/30">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </span>
                <span className="text-foreground/90">{highlight}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="max-w-5xl mx-auto bg-gradient-to-br from-primary/10 to-accent/10 border-2">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold">Take Action Today</h3>
            <p className="text-lg text-foreground/90 max-w-2xl mx-auto">
              {multimediaContent.callToAction}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
