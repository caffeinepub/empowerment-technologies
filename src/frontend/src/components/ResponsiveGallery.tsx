import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface GalleryImage {
  id: number;
  url: string;
  alt: string;
  caption: string;
  credit?: string;
}

interface ResponsiveGalleryProps {
  images: GalleryImage[];
}

export default function ResponsiveGallery({ images }: ResponsiveGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {images.map((image) => (
          <Card
            key={image.id}
            className="overflow-hidden border-2 hover:shadow-xl transition-all cursor-pointer group"
            onClick={() => setSelectedImage(image)}
          >
            <div className="relative aspect-square bg-muted overflow-hidden">
              <img
                src={image.url}
                alt={image.alt}
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <CardContent className="pt-4 space-y-2">
              <p className="text-sm font-medium line-clamp-2">{image.caption}</p>
              {image.credit && (
                <Badge variant="outline" className="text-xs">
                  <ExternalLink className="w-3 h-3 mr-1" />
                  {image.credit}
                </Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Image Detail Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedImage?.caption}</DialogTitle>
            <DialogDescription>
              {selectedImage?.credit && `Source: ${selectedImage.credit}`}
            </DialogDescription>
          </DialogHeader>
          {selectedImage && (
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
              <img
                src={selectedImage.url}
                alt={selectedImage.alt}
                className="object-contain w-full h-full"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
