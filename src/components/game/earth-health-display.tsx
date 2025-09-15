"use client";

import { Progress } from '@/components/ui/progress';

interface EarthHealthDisplayProps {
  health: number;
}

export default function EarthHealthDisplay({ health }: EarthHealthDisplayProps) {
  const getHealthColor = () => {
    if (health > 70) return 'bg-green-500';
    if (health > 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-headline text-2xl">Earth Health Index</h3>
        <span className="text-2xl font-bold">{health.toFixed(0)}%</span>
      </div>
      <Progress value={health} indicatorClassName={getHealthColor()} />
    </div>
  );
}
