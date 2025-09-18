
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type CityMetrics, METRIC_DETAILS } from '@/lib/definitions';
import { cn } from '@/lib/utils';
import { ArrowUp, ArrowDown, Users } from 'lucide-react';
import { MetricBar } from './metric-bar';
import { useLocalization } from '@/hooks/use-localization';

interface MetricsGridProps {
  metrics: CityMetrics;
  previousMetrics?: CityMetrics;
}

export default function MetricsGrid({ metrics, previousMetrics }: MetricsGridProps) {
  const [changedMetrics, setChangedMetrics] = useState<Map<string, number>>(new Map());
  const { t } = useLocalization();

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

  const renderChange = (key: string, value: number) => {
    const change = changedMetrics.get(key);
    const isChanged = change !== undefined;

    return (
        <div className="flex items-baseline gap-2">
            <p className="text-lg font-bold">
            {value.toLocaleString()}
            </p>
            {isChanged && (
            <span key={Math.random()} className={cn(
                "flex items-center text-xs font-bold animate-in fade-in slide-in-from-bottom-2 duration-500",
                change > 0 && "text-green-500",
                change < 0 && "text-red-500",
            )}>
                {change > 0 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                {Math.abs(change)}
            </span>
            )}
        </div>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{t('metrics.title')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
            <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-accent" />
                        <p className="text-sm font-medium text-foreground/90">{t('metrics.population.label')}</p>
                    </div>
                    {renderChange('population', metrics.population)}
                </div>
            </div>
          {(Object.keys(METRIC_DETAILS) as Array<keyof typeof METRIC_DETAILS>).map((key) => {
            const details = METRIC_DETAILS[key];
            if (!details) return null;
            const { Icon, label, range, higherIsBetter } = details;

            const value = metrics[key];
            const percentage = ((value - range[0]) / (range[1] - range[0])) * 100;

            return (
              <div key={key} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <Icon className="w-5 h-5 text-accent" />
                        <p className="text-sm font-medium text-foreground/90">{t(label)}</p>
                    </div>
                    {renderChange(key, value)}
                </div>
                <MetricBar value={percentage} higherIsBetter={higherIsBetter} />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
