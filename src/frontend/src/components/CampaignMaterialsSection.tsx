import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Megaphone, CheckCircle2 } from 'lucide-react';

interface CampaignMaterial {
  type: string;
  title: string;
  imagePath: string;
  description: string;
  isOriginal: boolean;
  credit: string;
}

interface CampaignMaterialsSectionProps {
  slogan: string;
  materials: CampaignMaterial[];
}

export default function CampaignMaterialsSection({ slogan, materials }: CampaignMaterialsSectionProps) {
  return (
    <Card className="border-2 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-3xl">
          <Megaphone className="w-7 h-7 text-primary" />
          Campaign Materials
        </CardTitle>
        <CardDescription className="text-base">
          Visual materials to raise awareness and inspire action
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Slogan */}
        <div className="text-center py-8 px-4 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-lg border-2 border-primary/30">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Our Slogan</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {slogan}
          </h2>
        </div>

        {/* Materials Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {materials.map((material, index) => (
            <Card key={index} className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
              <div className="relative aspect-[4/3] bg-muted">
                <img
                  src={material.imagePath}
                  alt={material.title}
                  className="object-cover w-full h-full"
                />
                {material.isOriginal && (
                  <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Original
                  </Badge>
                )}
              </div>
              <CardContent className="pt-4 space-y-2">
                <h3 className="font-semibold text-lg">{material.title}</h3>
                <p className="text-sm text-muted-foreground">{material.description}</p>
                <p className="text-xs text-muted-foreground italic">
                  Credit: {material.credit}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
