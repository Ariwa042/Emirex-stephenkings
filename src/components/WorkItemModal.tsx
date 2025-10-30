import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface Work {
  title: string;
  type: string;
  date: string;
  imageUrl?: string;
  description?: string;
}

interface WorkItemModalProps {
  work: Work | null;
  isOpen: boolean;
  onClose: () => void;
}

export function WorkItemModal({ work, isOpen, onClose }: WorkItemModalProps) {
  if (!work) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{work.title}</DialogTitle>
          <DialogDescription className="text-base">
            {work.type} • {work.date}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {work.imageUrl && (
            <div className="flex justify-center">
              <img
                src={work.imageUrl}
                alt={`${work.title} cover`}
                className="max-w-md w-full h-auto rounded-lg shadow-lg object-cover"
                onError={(e) => {
                  e.currentTarget.src = `https://via.placeholder.com/400x600/333333/ffffff?text=${encodeURIComponent(work.title)}`;
                }}
              />
            </div>
          )}
          
          <div className="prose prose-sm max-w-none">
            <p className="text-foreground">
              {work.description || `${work.title} is a ${work.type.toLowerCase()} by Stephen King, published ${work.date}. This work showcases King's masterful storytelling and has become a significant part of his literary legacy.`}
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button asChild className="flex-1">
              <a
                href={`https://stephenking.com/works/${work.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                View on StephenKing.com
              </a>
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
