
"use client";

import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { Chapter, Choice } from '@/lib/definitions';
import { RefreshCw, Trash2, Bot } from 'lucide-react';
import { useGameState } from './game-state-provider';
import { Skeleton } from '../ui/skeleton';
import { useLocalization } from '@/hooks/use-localization';

interface ActionPanelProps {
  chapter: Chapter;
  onAction: (choice: Choice) => void;
  onChangeRole: () => void;
  onResetProgress: () => void;
  aiCommentary: string | null;
  isCommentaryLoading: boolean;
}

export default function ActionPanel({ chapter, onAction, onChangeRole, onResetProgress, aiCommentary, isCommentaryLoading }: ActionPanelProps) {
  const { role, playerName } = useGameState();
  const { t } = useLocalization();
  
  if (!role) return null;
  
  return (
    <div className="flex flex-col items-center gap-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-[128px_1fr] items-start gap-8 w-full">
            <div className="relative mx-auto md:mx-0">
                <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center ring-4 ring-primary shadow-lg">
                  <role.Icon className="w-16 h-16 text-primary" />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold shadow-md w-max">
                {playerName}
                </div>
            </div>
            <Card className="w-full bg-card/80 border-primary/20 shadow-lg">
                <CardContent className="text-left p-6 space-y-4">
                    <p className="text-lg md:text-xl leading-relaxed text-foreground/90 flex-1">
                    {t(chapter.story)}
                    </p>
                    {(aiCommentary || isCommentaryLoading) && (
                        <div className="border-t border-dashed border-primary/50 pt-4">
                             <div className="flex items-center gap-2 text-sm font-bold text-primary mb-2">
                                <Bot size={18} />
                                <span>{t('aiAdvisor.title')}</span>
                            </div>
                            {isCommentaryLoading ? (
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-5/6" />
                                    <Skeleton className="h-4 w-3/4" />
                                </div>
                            ) : (
                                <p className="text-sm text-foreground/80 italic">
                                    "{aiCommentary}"
                                </p>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      
      <div className="w-full space-y-3 max-w-lg">
        {chapter.choices.map((choice) => (
          <TooltipProvider key={choice.text} delayDuration={100}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-center text-center h-auto py-3 text-base"
                  onClick={() => onAction(choice)}
                  disabled={!choice.isAvailable}
                >
                  {choice.isAvailable ? t(choice.text) : choice.lockedText}
                </Button>
              </TooltipTrigger>
              {choice.isAvailable ? (
                <TooltipContent side="bottom" className="max-w-xs text-center p-3">
                    <p className="font-bold text-accent">{t('likelyOutcome')}:</p>
                    <p>{t(choice.consequence)}</p>
                </TooltipContent>
              ) : (
                <TooltipContent side="bottom" className="max-w-xs text-center bg-destructive text-destructive-foreground">
                    <p>{choice.unlockCondition}</p>
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        ))}
         {chapter.choices.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
                {t('storyContinues')}
            </p>
         )}
      </div>

      <div className="mt-4 flex gap-4">
        <Button variant="ghost" className="text-muted-foreground" onClick={onChangeRole}>
          <RefreshCw className="mr-2 h-4 w-4" />
          {t('changeRoleButton')}
        </Button>
        <Button variant="ghost" className="text-destructive/80 hover:text-destructive" onClick={onResetProgress}>
            <Trash2 className="mr-2 h-4 w-4" />
            {t('resetProgressButton')}
        </Button>
      </div>
    </div>
  );
}
