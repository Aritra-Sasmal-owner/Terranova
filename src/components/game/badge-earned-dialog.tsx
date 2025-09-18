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
import { Award } from 'lucide-react';
import type { Badge } from '@/lib/definitions';
import { BADGE_ICONS } from '@/lib/definitions';
import { useLocalization } from '@/hooks/use-localization';

interface BadgeEarnedDialogProps {
  badge: Badge | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BadgeEarnedDialog({ badge, isOpen, onClose }: BadgeEarnedDialogProps) {
  const { t } = useLocalization();
  if (!badge) return null;

  const Icon = BADGE_ICONS[badge.icon] || Award;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="items-center text-center">
          <div className="p-4 bg-primary/20 text-primary ring-4 ring-primary/30 rounded-full inline-block">
            <Icon className="w-16 h-16" />
          </div>
          <DialogTitle className="font-headline text-2xl pt-4">
            {t('badgeEarned.title')}
          </DialogTitle>
          <DialogDescription className="text-base pt-2">
            {t('badgeEarned.description', { badgeName: t(badge.title) })}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 text-center">
          <p className="text-muted-foreground">{t(badge.description)}</p>
        </div>

        <DialogFooter>
          <Button onClick={onClose} className="w-full">{t('continueButton')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
