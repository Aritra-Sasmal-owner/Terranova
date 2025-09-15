"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { Role, GameAction } from '@/lib/definitions';

interface ActionPanelProps {
  role: Role;
  actions: GameAction[];
  onAction: (action: GameAction) => void;
}

export default function ActionPanel({ role, actions, onAction }: ActionPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-3">
          <role.Icon className="w-6 h-6 text-primary" />
          {role.name} Actions
        </CardTitle>
        <CardDescription>
          Use your influence to shape the world.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.length > 0 ? (
          actions.map((action) => (
            <TooltipProvider key={action.name} delayDuration={100}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left h-auto py-2"
                    onClick={() => onAction(action)}
                  >
                    {action.name}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{action.description}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            No specific actions available for the {role.name} role in this demo.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
