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

interface PolicySuggestionToolProps {
  metrics: CityMetrics;
}

export default function PolicySuggestionTool({ metrics }: PolicySuggestionToolProps) {
  const [isPending, startTransition] = useTransition();
  const [suggestion, setSuggestion] = useState<SuggestPolicyOutput | null>(null);
  const { toast } = useToast();

  const handleSuggestPolicy = () => {
    startTransition(async () => {
      setSuggestion(null); // Clear previous suggestion
      const input = {
        cityMetrics: metrics,
        playerGoals: 'reduce pollution, increase happiness, ensure stability',
      };
      const result = await getPolicySuggestion(input);

      if (result.success && result.data) {
        setSuggestion(result.data);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error || 'Could not fetch policy suggestion.',
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Policy Advisor</CardTitle>
        <CardDescription>
          Get an AI-powered policy suggestion based on your current city metrics.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleSuggestPolicy} disabled={isPending} className="w-full">
          {isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Lightbulb className="mr-2 h-4 w-4" />
          )}
          Suggest a New Policy
        </Button>

        <div className="mt-6">
          {isPending && (
             <div className="space-y-4">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
             </div>
          )}
          {suggestion && (
            <Alert>
              <Lightbulb className="h-4 w-4" />
              <AlertTitle className="font-headline text-lg">{suggestion.policySuggestion}</AlertTitle>
              <AlertDescription className="mt-2">
                <strong>Likely Effects:</strong> {suggestion.likelyEffects}
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
