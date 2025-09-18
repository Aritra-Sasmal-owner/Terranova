
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Chapter, RoleName } from '@/lib/definitions';
import { cn } from '@/lib/utils';
import { CheckCircle, Circle, Lock } from 'lucide-react';
import { useLocalization } from '@/hooks/use-localization';

interface ChapterTimelineDialogProps {
  isOpen: boolean;
  onClose: () => void;
  chapters: Chapter[];
  currentChapter: number;
  roleName: RoleName;
}

export default function ChapterTimelineDialog({ isOpen, onClose, chapters, currentChapter, roleName }: ChapterTimelineDialogProps) {
  const { t } = useLocalization();
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-headline text-3xl">{t('timeline.title', { roleName: t(roleName as any) })}</DialogTitle>
          <DialogDescription>
            {t('timeline.description')}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="relative pl-6">
                 {/* Vertical line */}
                <div className="absolute left-[34px] top-2 h-full w-0.5 bg-border -translate-x-1/2"></div>
                
                <div className="space-y-8">
                    {chapters.map((chapter, index) => {
                        const isCompleted = chapter.chapter < currentChapter;
                        const isCurrent = chapter.chapter === currentChapter;
                        const isLocked = chapter.chapter > currentChapter;

                        return (
                            <div key={index} className="flex items-start gap-6">
                                <div className={cn(
                                    "z-10 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1",
                                    isCompleted && "bg-green-500 text-white",
                                    isCurrent && "bg-primary text-primary-foreground ring-4 ring-primary/30",
                                    isLocked && "bg-muted text-muted-foreground border-2"
                                )}>
                                    {isCompleted ? <CheckCircle className="w-5 h-5" /> :
                                     isCurrent ? <Circle className="w-5 h-5 animate-pulse" /> :
                                     <Lock className="w-5 h-5" />}
                                </div>
                                <div className={cn("flex-1", isLocked && "opacity-50")}>
                                    <p className="text-sm text-muted-foreground">{t('chapter')} {chapter.chapter}</p>
                                    <h4 className="font-headline text-xl text-foreground">{t(chapter.title)}</h4>
                                    <p className="text-sm text-muted-foreground mt-1">{t(chapter.situation)}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
