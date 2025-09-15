"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { StoryPhase, Choice } from '@/lib/definitions';
import { RefreshCw } from 'lucide-react';
import { useGameState } from './game-state-provider';

interface ActionPanelProps {
  storyPhase: StoryPhase;
  onAction: (choice: Choice) => void;
  onChangeRole: () => void;
}

export default function ActionPanel({ storyPhase, onAction, onChangeRole }: ActionPanelProps) {
  const { role } = useGameState();

  if (!role) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-3">
          <role.Icon className="w-6 h-6 text-primary" />
          {role.name}'s Story
        </CardTitle>
        <CardDescription>
          {storyPhase.story}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {storyPhase.choices.length > 0 ? (
          storyPhase.choices.map((choice) => (
            <TooltipProvider key={choice.text} delayDuration={100}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left h-auto py-2"
                    onClick={() => onAction(choice)}
                  >
                    {choice.text}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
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
      </CardContent>
      <CardFooter>
        <Button variant="secondary" className="w-full" onClick={onChangeRole}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Change Role
        </Button>
      </CardFooter>
    </Card>
  );
}
