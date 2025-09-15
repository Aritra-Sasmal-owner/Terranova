"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type CityMetrics, METRIC_DETAILS } from '@/lib/definitions';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface MetricsGridProps {
  metrics: CityMetrics;
  previousMetrics?: CityMetrics;
}

export default function MetricsGrid({ metrics, previousMetrics }: MetricsGridProps) {
  const [changedMetrics, setChangedMetrics] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    if (previousMetrics) {
      const changed = new Map<string, number>();
      for (const key in metrics) {
        const metricKey = key as keyof CityMetrics;
        const diff = metrics[metricKey] - previousMetrics[metricKey];
        if (diff !== 0) {
          changed.set(metricKey, diff);
        }
      }
      setChangedMetrics(changed);
      const timer = setTimeout(() => setChangedMetrics(new Map()), 2500); // Animation duration
      return () => clearTimeout(timer);
    }
  }, [metrics, previousMetrics]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">City Metrics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(metrics).map(([key, value]) => {
            const details = METRIC_DETAILS[key as keyof CityMetrics];
            if (!details) return null;
            const { Icon, label } = details;

            const change = changedMetrics.get(key);
            const isChanged = change !== undefined;

            return (
              <Card key={key} className={cn("p-4 transition-all duration-300", isChanged && "shadow-lg ring-2 ring-primary/80")}>
                <div className="flex items-center gap-3">
                  <Icon className="w-6 h-6 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <div className="flex items-baseline gap-2">
                       <p className="text-xl font-bold">
                        {value.toLocaleString()}
                      </p>
                      {isChanged && (
                        <span key={Math.random()} className={cn(
                          "flex items-center text-sm font-bold animate-in fade-in slide-in-from-bottom-2 duration-500",
                          change > 0 && "text-green-500",
                          change < 0 && "text-red-500",
                        )}>
                          {change > 0 ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                          {Math.abs(change)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
