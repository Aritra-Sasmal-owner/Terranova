"use client"

import * as React from "react"
import { Pie, PieChart, Cell, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
} from "@/components/ui/chart"
import { CityMetrics, METRIC_DETAILS } from "@/lib/definitions"
import { useLocalization } from "@/hooks/use-localization"

interface SummaryChartProps {
    initialMetrics: CityMetrics;
    finalMetrics: CityMetrics;
}

const COLORS = {
    'pollution': '#ef4444',
    'resources': '#22c55e',
    'happiness': '#3b82f6',
    'biodiversity': '#10b981',
    'climateStability': '#84cc16',
    'healthcareCost': '#f97316',
};

export default function SummaryChart({ initialMetrics, finalMetrics }: SummaryChartProps) {
  const { t } = useLocalization();

  const chartData = React.useMemo(() => {
    const data = (Object.keys(finalMetrics) as Array<keyof CityMetrics>)
      .filter(key => key !== 'population')
      .map(key => {
        const initialValue = initialMetrics[key];
        const finalValue = finalMetrics[key];
        const details = METRIC_DETAILS[key];
        let change = finalValue - initialValue;
        
        // If lower is better (like pollution), a decrease is a positive change
        if (!details.higherIsBetter) {
            change = -change;
        }

        return {
          name: t(details.label),
          value: change,
          fill: COLORS[key as keyof typeof COLORS] || '#8884d8'
        };
      }).filter(item => item.value !== 0);
    
      if (data.every(d => d.value <= 0)) {
        return [{ name: t('summaryChart.noPositiveChanges'), value: 1, fill: '#6b7280' }];
      }

      return data.filter(d => d.value > 0);

  }, [initialMetrics, finalMetrics, t]);

  const chartConfig = Object.fromEntries(
    chartData.map(item => [item.name, { label: item.name, color: item.fill }])
  );

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>{t('summaryChart.title')}</CardTitle>
        <CardDescription>{t('summaryChart.description')}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[250px]"
        >
          <PieChart>
            <Tooltip
              cursor={false}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  const value = payload[0].value;
                  return (
                    <div className="min-w-[8rem] rounded-lg border bg-background p-2 text-sm shadow-lg">
                      <p className="font-bold" style={{color: data.fill}}>{data.name}</p>
                      <p>{t('summaryChart.change')}: {value > 0 ? '+' : ''}{value}</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              labelLine={false}
              label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
                const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                return (
                  <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" className="text-xs font-bold">
                    {`${(percent * 100).toFixed(0)}%`}
                  </text>
                );
              }}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
