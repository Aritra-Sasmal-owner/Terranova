
"use client";

import Image from 'next/image';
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
import { PlaceHolderImages } from '@/lib/placeholder-images';
import SummaryChart from './summary-chart';
import { ENDGAME_ROLE } from '@/lib/definitions';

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

  const getAvatar = (role: Role) => {
    return PlaceHolderImages.find((img) => img.id === role.avatar);
  };

  const title = isWin ? "Congratulations! A New Challenge Awaits." : "The world has collapsed...";
  const description = isWin
    ? `Your wise decisions as ${currentRole.name} have led to a sustainable future. But the world needs more. You must now take on the role of a Global Leader.`
    : "The world couldn't recover from the choices made. You can try again to save it.";


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-3xl text-center">
            {title}
          </DialogTitle>
          <DialogDescription className="text-center">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <SummaryChart initialMetrics={initialMetrics} finalMetrics={finalMetrics} />

            <Card
              className="flex flex-col hover:bg-secondary hover:shadow-lg transition-all"
            >
              <CardHeader className="flex flex-row items-center gap-4">
                  {getAvatar(ENDGAME_ROLE) && (
                    <Image
                        src={getAvatar(ENDGAME_ROLE)!.imageUrl}
                        alt={`${ENDGAME_ROLE.name} avatar`}
                        width={64}
                        height={64}
                        className="rounded-full"
                        data-ai-hint={getAvatar(ENDGAME_ROLE)!.imageHint}
                    />
                )}
                <div>
                  <CardTitle className="font-headline text-xl">{isWin ? `New Role: ${ENDGAME_ROLE.name}` : "Game Over"}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <p className="text-muted-foreground text-sm mb-4">{isWin ? ENDGAME_ROLE.description : "Your journey has ended, but the world's story is not over."}</p>
                <Button onClick={onClose} className="w-full mt-auto">
                  {isWin ? "Accept New Role" : "Try Again"}
                </Button>
              </CardContent>
            </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
