'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  prompt: z.string().min(10, 'Please describe your budget and needs in at least 10 characters.'),
});

type InputPanelProps = {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
};

const DEFAULT_PROMPT = 'I have 10000 pesos. I want to buy 4 for normal edition and the rest is the premium edition.';

export default function InputPanel({ onSubmit, isLoading }: InputPanelProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: DEFAULT_PROMPT,
    },
  });

  function handleFormSubmit(values: z.infer<typeof formSchema>) {
    onSubmit(values.prompt);
  }

  return (
    <Card className="bg-card/50 border-border">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Describe Your Budget</CardTitle>
        <CardDescription>
          Enter your budget and requirements in plain language. Our AI will find the optimal purchase plan for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Your Prompt</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I have 10,000 pesos to spend..."
                      className="min-h-[120px] resize-none text-base"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading} size="lg">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Optimizing...
                </>
              ) : (
                'Generate Plan'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
