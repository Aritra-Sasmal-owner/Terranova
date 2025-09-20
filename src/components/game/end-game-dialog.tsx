"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Role, CityMetrics } from '@/lib/definitions';
import SummaryChart from './summary-chart';
import { ENDGAME_ROLE } from '@/lib/definitions';
import { ScrollArea } from '../ui/scroll-area';
import { Lightbulb, Loader2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useLocalization } from '@/hooks/use-localization';
import { fetchPersonalizedAdvice } from '@/app/actions';
import { Skeleton } from '../ui/skeleton';

interface EndGameDialogProps {
  isOpen: boolean;
  onClose: () => void;
  isWin: boolean;
  currentRole: Role;
  initialMetrics: CityMetrics;
  finalMetrics: CityMetrics;
  choiceHistory: string[];
}

interface PersonalizedAdvice {
    title: string;
    advice: string;
}

export default function EndGameDialog({
  isOpen,
  onClose,
  isWin,
  currentRole,
  initialMetrics,
  finalMetrics,
  choiceHistory,
}: EndGameDialogProps) {
  const { t } = useLocalization();
  const [advice, setAdvice] = useState<PersonalizedAdvice | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const title = isWin ? t('endGame.win.title') : t('endGame.loss.title');
  const description = isWin
    ? t('endGame.win.description', { roleName: t(currentRole.name as any) })
    : t('endGame.loss.description');

  useEffect(() => {
    if (isOpen && choiceHistory.length > 0) {
        const getAdvice = async () => {
            setIsLoading(true);
            setAdvice(null);
            
            // Format the history into a single string before sending.
            const historyString = choiceHistory.map(choice => `- ${choice}`).join("\n");

            const result = await fetchPersonalizedAdvice({ choiceHistory: historyString });
            if(result.success && result.data) {
                setAdvice(result.data);
            } else {
                console.error("Failed to get personalized advice:", result.error);
                // Set a default error state if needed
                 setAdvice({
                    title: t('resourceLibrary.title'),
                    advice: t('advice.error'),
                });
            }
            setIsLoading(false);
        }
        getAdvice();
    }
  }, [isOpen, choiceHistory, t]);


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-headline text-3xl text-center">
            {title}
          </DialogTitle>
          <DialogDescription className="text-center">
            {description}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                <div className="flex flex-col gap-6">
                    <SummaryChart initialMetrics={initialMetrics} finalMetrics={finalMetrics} />

                    <Card
                    className="flex flex-col hover:bg-secondary hover:shadow-lg transition-all"
                    >
                    <CardHeader className="flex flex-row items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                            <ENDGAME_ROLE.Icon className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                        <CardTitle className="font-headline text-xl">{isWin ? t('endGame.newRole', { roleName: t(ENDGAME_ROLE.name) }) : t('endGame.gameOver')}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col justify-between">
                        <p className="text-muted-foreground text-sm mb-4">{isWin ? t(ENDGAME_ROLE.description) : t('endGame.tryAgainDescription')}</p>
                        <Button onClick={onClose} className="w-full mt-auto">
                        {isWin ? t('endGame.acceptButton') : t('endGame.tryAgainButton')}
                        </Button>
                    </CardContent>
                    </Card>
                </div>
                
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-2">
                           <Lightbulb className="text-primary"/>
                           {t('resourceLibrary.title')}
                        </CardTitle>
                        <DialogDescription>{t('resourceLibrary.description')}</DialogDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col justify-center flex-1">
                        {isLoading && (
                            <div className="flex items-center justify-center h-full flex-col gap-4 text-center">
                                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                                <p className="text-muted-foreground">{t('advice.loading')}</p>
                            </div>
                        )}
                        {!isLoading && advice && (
                             <div className="p-4 bg-background rounded-lg border animate-in fade-in">
                                <h4 className="font-bold text-accent text-lg">{advice.title}</h4>
                                <p className="text-sm text-muted-foreground mt-2">{advice.advice}</p>
                            </div>
                        )}
                        {!isLoading && !advice && (
                            <div className="text-center text-muted-foreground p-4">
                                <p>{t('advice.error')}</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
