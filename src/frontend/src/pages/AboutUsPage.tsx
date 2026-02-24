import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, School, BookOpen } from 'lucide-react';
import { campaignContent } from '../content/campaignContent';
import ResearchLiteratureCard from '../components/ResearchLiteratureCard';

export default function AboutUsPage() {
  const { aboutUs, researchLiterature } = campaignContent;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="outline" className="text-lg px-4 py-2">
          <BookOpen className="w-4 h-4 mr-2" />
          About This Campaign
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          About Me
        </h1>
        <p className="text-xl text-muted-foreground">
          {aboutUs.groupName}
        </p>
      </div>

      {/* Mission */}
      <Card className="max-w-4xl mx-auto border-2 bg-gradient-to-br from-primary/5 to-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Target className="w-6 h-6 text-primary" />
            My Mission
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-foreground/90 leading-relaxed">
            {aboutUs.mission}
          </p>
        </CardContent>
      </Card>

      {/* Description */}
      <div className="max-w-4xl mx-auto">
        <p className="text-lg text-foreground/90 leading-relaxed text-center">
          {aboutUs.description}
        </p>
      </div>

      {/* Related Research Literature */}
      <section className="max-w-6xl mx-auto space-y-6">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold">Related Research Literature</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            My campaign is grounded in evidence-based research. These academic sources inform my approach to climate change communication, youth engagement, and effective advocacy strategies.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {researchLiterature.map((research, index) => (
            <ResearchLiteratureCard key={index} research={research} />
          ))}
        </div>
      </section>

      {/* Contact Info */}
      <Card className="max-w-4xl mx-auto border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <School className="w-6 h-6 text-primary" />
            Project Information
          </CardTitle>
          <CardDescription>Academic context and contact details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm text-muted-foreground">School</p>
              <p className="text-lg font-medium">{aboutUs.contact.school}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Course</p>
              <p className="text-lg font-medium">{aboutUs.contact.course}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Academic Year</p>
              <p className="text-lg font-medium">{aboutUs.contact.year}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
