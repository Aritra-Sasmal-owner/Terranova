
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Lightbulb } from 'lucide-react';
import { useLocalization } from '@/hooks/use-localization';

interface EcoTipDialogProps {
  tip: { title: string; description: string } | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EcoTipDialog({ tip, isOpen, onClose }: EcoTipDialogProps) {
  const { t } = useLocalization();
  if (!tip) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="items-center text-center">
          <Lightbulb className="w-12 h-12 text-primary mb-4" />
          <DialogTitle className="font-headline text-2xl">
            {t('ecoTip.title')}
          </DialogTitle>
        </DialogHeader>

        <div className="py-4 text-center">
          <h3 className="font-bold text-lg text-accent">{tip.title}</h3>
          <p className="text-muted-foreground mt-2">{tip.description}</p>
        </div>

        <DialogFooter>
          <Button onClick={onClose} className="w-full">{t('continueButton')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    