"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type CityMetrics, METRIC_DETAILS } from '@/lib/definitions';
import { cn } from '@/lib/utils';

interface MetricsGridProps {
  metrics: CityMetrics;
  previousMetrics?: CityMetrics;
}

export default function MetricsGrid({ metrics, previousMetrics }: MetricsGridProps) {
  const [changedMetrics, setChangedMetrics] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (previousMetrics) {
      const changed = new Set<string>();
      for (const key in metrics) {
        const metricKey = key as keyof CityMetrics;
        if (metrics[metricKey] !== previousMetrics[metricKey]) {
          changed.add(metricKey);
        }
      }
      setChangedMetrics(changed);
      const timer = setTimeout(() => setChangedMetrics(new Set()), 1500); // Animation duration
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

            const isChanged = changedMetrics.has(key);
            const isIncreased = previousMetrics && value > previousMetrics[key as keyof CityMetrics];
            const isDecreased = previousMetrics && value < previousMetrics[key as keyof CityMetrics];

            return (
              <Card key={key} className={cn("p-4 transition-all duration-300", isChanged && "shadow-lg ring-2 ring-primary")}>
                <div className="flex items-center gap-3">
                  <Icon className="w-6 h-6 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <p className={cn(
                        "text-xl font-bold transition-colors duration-1000",
                        isChanged && isIncreased && "text-green-500",
                        isChanged && isDecreased && "text-red-500",
                      )}>
                      {value.toLocaleString()}
                    </p>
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
