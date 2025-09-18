
"use client";

import { useEffect, useState } from 'react';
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
import facts from '@/lib/facts.json';
import { useLocalization } from '@/hooks/use-localization';

interface DailyFactDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DailyFactDialog({ isOpen, onClose }: DailyFactDialogProps) {
  const { t, language } = useLocalization();
  const [fact, setFact] = useState({ title: '', description: '' });

  useEffect(() => {
    if (isOpen) {
      const factsData = facts as any;
      const langFacts = factsData[language];
      const randomFact = langFacts[Math.floor(Math.random() * langFacts.length)];
      setFact(randomFact);
    }
  }, [isOpen, language]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="items-center text-center">
          <Lightbulb className="w-12 h-12 text-primary mb-4" />
          <DialogTitle className="font-headline text-2xl">
            {t('dailyFact.title')}
          </DialogTitle>
          <DialogDescription className="text-base pt-2">
            {t('dailyFact.description')}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 text-center">
          <h3 className="font-bold text-lg text-accent">{fact.title}</h3>
          <p className="text-muted-foreground mt-2">{fact.description}</p>
        </div>

        <DialogFooter>
          <Button onClick={onClose} className="w-full">{t('dailyFact.button')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
