"use client";

import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface MetricBarProps {
  value: number;
  higherIsBetter: boolean;
}

export function MetricBar({ value, higherIsBetter }: MetricBarProps) {
  const getHealthColor = () => {
    const isGood = higherIsBetter ? value > 70 : value < 30;
    const isMid = (higherIsBetter && value <= 70 && value > 40) || (!higherIsBetter && value >= 30 && value < 60);

    if (isGood) return higherIsBetter ? 'bg-green-500' : 'bg-red-500';
    if (isMid) return 'bg-yellow-500';
    return higherIsBetter ? 'bg-red-500' : 'bg-green-500';
  };
  
  const indicatorColor = getHealthColor();

  return (
    <Progress value={value} indicatorClassName={cn("transition-all duration-500", indicatorColor)} className="h-2" />
  );
}
