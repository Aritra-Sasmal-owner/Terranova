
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

interface DailyFactDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DailyFactDialog({ isOpen, onClose }: DailyFactDialogProps) {
  const [fact, setFact] = useState({ title: '', description: '' });

  useEffect(() => {
    if (isOpen) {
      // Select a random fact
      const randomFact = facts[Math.floor(Math.random() * facts.length)];
      setFact(randomFact);
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="items-center text-center">
          <Lightbulb className="w-12 h-12 text-primary mb-4" />
          <DialogTitle className="font-headline text-2xl">
            Daily Eco-Fact
          </DialogTitle>
          <DialogDescription className="text-base pt-2">
            Here's a thought for your day in TerraNova!
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 text-center">
          <h3 className="font-bold text-lg text-accent">{fact.title}</h3>
          <p className="text-muted-foreground mt-2">{fact.description}</p>
        </div>

        <DialogFooter>
          <Button onClick={onClose} className="w-full">Continue Your Journey</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
