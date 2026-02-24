import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Video, ExternalLink, Presentation, Images } from 'lucide-react';
import { campaignContent } from '../content/campaignContent';

export default function ReflexivePiecePage() {
  const { reflexivePiece } = campaignContent;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="outline" className="text-lg px-4 py-2">
          <Video className="w-4 h-4 mr-2" />
          Reflection & Learning
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Reflexive Piece
        </h1>
        <p className="text-lg text-muted-foreground">
          Our journey, learnings, and reflections on this climate advocacy project
        </p>
      </div>

      {/* Video Blog */}
      <section className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <Video className="w-7 h-7 text-primary" />
          Video Blog
        </h2>
        <Card className="border-2 shadow-xl">
          <CardContent className="p-0">
            <div className="aspect-video w-full">
              <iframe
                src={reflexivePiece.videoBlog.embedUrl}
                title={reflexivePiece.videoBlog.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded-t-lg"
              />
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-bold">{reflexivePiece.videoBlog.title}</h3>
              <p className="text-muted-foreground">{reflexivePiece.videoBlog.description}</p>
              <Button variant="outline" asChild>
                <a href={reflexivePiece.videoBlog.sourceUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Watch on YouTube
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Presentation */}
      <section className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <Presentation className="w-7 h-7 text-primary" />
          Project Presentation
        </h2>
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Key Learnings & Insights</CardTitle>
            <CardDescription>
              A structured overview of our project journey and outcomes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {reflexivePiece.presentation.outline.map((section, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg font-semibold">
                    {section.title}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2 ml-4">
                      {section.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span className="text-foreground/90">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </section>

      {/* Image Gallery */}
      <section className="max-w-6xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <Images className="w-7 h-7 text-primary" />
          Behind the Scenes
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reflexivePiece.imageGallery.map((image, index) => (
            <Card key={index} className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
              <div className="aspect-video relative overflow-hidden bg-muted">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="pt-4">
                <p className="text-sm text-foreground/90">{image.caption}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
