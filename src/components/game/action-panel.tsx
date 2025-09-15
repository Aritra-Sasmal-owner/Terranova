
"use client";

import Image from 'next/image';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { StoryPhase, Choice } from '@/lib/definitions';
import { RefreshCw } from 'lucide-react';
import { useGameState } from './game-state-provider';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import EarthHealthDisplay from './earth-health-display';

interface ActionPanelProps {
  storyPhase: StoryPhase;
  onAction: (choice: Choice) => void;
  onChangeRole: () => void;
  earthHealth: number;
}

export default function ActionPanel({ storyPhase, onAction, onChangeRole, earthHealth }: ActionPanelProps) {
  const { role, playerName } = useGameState();
  
  if (!role) return null;
  
  const avatar = PlaceHolderImages.find((img) => img.id === role.avatar);

  return (
    <div className="flex flex-col items-center gap-8 max-w-4xl mx-auto w-full">
      <div className="w-full max-w-3xl">
          <EarthHealthDisplay health={earthHealth} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[128px_1fr] items-start gap-8 w-full">
        {avatar && (
          <div className="relative mx-auto md:mx-0">
            <Image
              src={avatar.imageUrl}
              alt={`${role.name} avatar`}
              width={128}
              height={128}
              className="rounded-full ring-4 ring-primary shadow-lg"
              data-ai-hint={avatar.imageHint}
            />
             <div className="absolute bottom-0 right-0 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold shadow-md">
              {playerName}
            </div>
          </div>
        )}
        <Card className="w-full bg-card/80 border-primary/20 shadow-lg">
          <CardContent className="text-left p-6">
            <div className="flex items-start gap-4">
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90 flex-1">
                {storyPhase.story}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="w-full space-y-3 max-w-lg">
        {storyPhase.choices.length > 0 ? (
          storyPhase.choices.map((choice) => (
            <TooltipProvider key={choice.text} delayDuration={100}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-center text-center h-auto py-3 text-base"
                    onClick={() => onAction(choice)}
                  >
                    {choice.text}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-xs text-center">
                  <p>{choice.consequence}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            The story continues...
          </p>
        )}
      </div>

      <div className="mt-4">
        <Button variant="ghost" className="text-muted-foreground" onClick={onChangeRole}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Change Role
        </Button>
      </div>
    </div>
  );
}
