"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type CityMetrics, METRIC_DETAILS } from '@/lib/definitions';

interface MetricsGridProps {
  metrics: CityMetrics;
}

export default function MetricsGrid({ metrics }: MetricsGridProps) {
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

            return (
              <Card key={key} className="p-4">
                <div className="flex items-center gap-3">
                  <Icon className="w-6 h-6 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <p className="text-xl font-bold">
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
