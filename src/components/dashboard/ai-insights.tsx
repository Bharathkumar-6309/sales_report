'use client';

import { useState, useTransition } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';
import { generateInsightsAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type AiInsightsProps = {
  salesDataSummary: string;
};

export default function AiInsights({ salesDataSummary }: AiInsightsProps) {
  const [isPending, startTransition] = useTransition();
  const [summary, setSummary] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = () => {
    startTransition(async () => {
      const result = await generateInsightsAction({
        salesDataSummary,
      });

      if (result.success) {
        setSummary(result.summary);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="text-accent" />
          Automated Insights
        </CardTitle>
        <CardDescription>
          Let AI generate an executive summary of your sales performance.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[10rem]">
        {summary ? (
          <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
            {summary}
          </div>
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            {isPending
              ? 'Generating summary, please wait...'
              : 'Click the button to generate your insights.'}
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerate} disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Insights
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
