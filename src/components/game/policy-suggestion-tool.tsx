"use client";

import { useState, useTransition } from 'react';
import { Lightbulb, Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { getPolicySuggestion } from '@/app/actions';
import type { CityMetrics } from '@/lib/definitions';
import type { SuggestPolicyOutput } from '@/ai/flows/policy-suggestion-tool';
import { Skeleton } from '../ui/skeleton';
import { useLocalization } from '@/hooks/use-localization';

interface PolicySuggestionToolProps {
  metrics: CityMetrics;
}

export default function PolicySuggestionTool({ metrics }: PolicySuggestionToolProps) {
  const [isPending, startTransition] = useTransition();
  const [suggestion, setSuggestion] = useState<SuggestPolicyOutput | null>(null);
  const { toast } = useToast();
  const { t } = useLocalization();

  const handleSuggestPolicy = () => {
    startTransition(async () => {
      setSuggestion(null); // Clear previous suggestion
      const input = {
        cityMetrics: metrics,
        playerGoals: t('policyAdvisor.goals'),
      };
      const result = await getPolicySuggestion(input);

      if (result.success && result.data) {
        setSuggestion(result.data);
      } else {
        toast({
          variant: 'destructive',
          title: t('error'),
          description: result.error || t('policyAdvisor.error'),
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg">{t('policyAdvisor.title')}</CardTitle>
        <CardDescription className="text-xs">
          {t('policyAdvisor.description')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleSuggestPolicy} disabled={isPending} className="w-full" size="sm">
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Lightbulb className="mr-2 h-4 w-4" />
          )}
          {t('policyAdvisor.button')}
        </Button>

        <div className="mt-4">
          {isPending && (
             <div className="space-y-2">
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
             </div>
          )}
          {suggestion && (
            <Alert>
              <Lightbulb className="h-4 w-4" />
              <AlertTitle className="font-headline text-base">{suggestion.policySuggestion}</AlertTitle>
              <AlertDescription className="mt-1 text-xs">
                <strong>{t('policyAdvisor.effects')}:</strong> {suggestion.likelyEffects}
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
