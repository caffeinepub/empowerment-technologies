import { Badge } from '@/components/ui/badge';
import { MessageSquare } from 'lucide-react';
import { campaignContent } from '../content/campaignContent';
import ExternalEmbedPanel from '../components/ExternalEmbedPanel';

export default function FeedbackPage() {
  const { googleForm } = campaignContent;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Badge variant="outline" className="text-lg px-4 py-2">
          <MessageSquare className="w-4 h-4 mr-2" />
          Community Feedback
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Share Your Thoughts
        </h1>
        <p className="text-lg text-muted-foreground">
          {googleForm.description}
        </p>
      </div>

      {/* Instructions */}
      <div className="max-w-3xl mx-auto bg-accent/20 rounded-lg p-6 border border-accent/30">
        <p className="text-center text-foreground/90">
          {googleForm.instructions}
        </p>
      </div>

      {/* Google Form Embed */}
      <ExternalEmbedPanel
        embedUrl={googleForm.embedUrl}
        directUrl={googleForm.directUrl}
        title={googleForm.title}
        type="form"
      />
    </div>
  );
}
