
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
import ecoTips from '@/lib/eco-tips.json';
import { Lightbulb } from 'lucide-react';
import React from 'react';
import { useLocalization } from '@/hooks/use-localization';

interface EndGameDialogProps {
  isOpen: boolean;
  onClose: () => void;
  isWin: boolean;
  currentRole: Role;
  initialMetrics: CityMetrics;
  finalMetrics: CityMetrics;
}

export default function EndGameDialog({
  isOpen,
  onClose,
  isWin,
  currentRole,
  initialMetrics,
  finalMetrics,
}: EndGameDialogProps) {
  const { t, language } = useLocalization();

  const title = isWin ? t('endGame.win.title') : t('endGame.loss.title');
  const description = isWin
    ? t('endGame.win.description', { roleName: t(currentRole.name as any) })
    : t('endGame.loss.description');

  const shuffledTips = React.useMemo(() => {
    if(isOpen) {
        const tips = (ecoTips as any)[language];
        return tips.sort(() => 0.5 - Math.random()).slice(0, 3);
    }
    return [];
  }, [isOpen, language]);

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
                    <CardContent className="space-y-4">
                        {shuffledTips.map((tip: any, index: number) => (
                            <div key={index} className="p-4 bg-background rounded-lg border">
                                <h4 className="font-bold text-accent">{tip.title}</h4>
                                <p className="text-sm text-muted-foreground mt-1">{tip.description}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
