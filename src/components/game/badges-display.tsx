
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { BADGES, BADGE_ICONS } from '@/lib/definitions';
import { Award } from 'lucide-react';

interface BadgesDisplayProps {
  earnedBadges: string[];
}

export default function BadgesDisplay({ earnedBadges }: BadgesDisplayProps) {
  const allBadges = BADGES;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg">Achievements</CardTitle>
        <CardDescription className="text-xs">
          Badges earned for your choices.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {allBadges.length === 0 ? (
          <p className="text-sm text-muted-foreground">No achievements yet.</p>
        ) : (
            <TooltipProvider>
                <div className="grid grid-cols-5 gap-3">
                {allBadges.map((badge) => {
                    const isEarned = earnedBadges.includes(badge.id);
                    const Icon = BADGE_ICONS[badge.icon] || Award;
                    return (
                    <Tooltip key={badge.id}>
                        <TooltipTrigger asChild>
                        <div
                            className={`p-2 rounded-lg flex items-center justify-center aspect-square ${
                            isEarned ? 'bg-primary/20 text-primary ring-2 ring-primary' : 'bg-muted text-muted-foreground opacity-50'
                            }`}
                        >
                            <Icon className="w-6 h-6" />
                        </div>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="max-w-xs text-center p-3">
                            <p className="font-bold">{badge.title}</p>
                            <p className="text-sm">{badge.description}</p>
                            {!isEarned && <p className="text-xs text-destructive mt-1">(Not yet earned)</p>}
                        </TooltipContent>
                    </Tooltip>
                    );
                })}
                </div>
            </TooltipProvider>
        )}
      </CardContent>
    </Card>
  );
}
