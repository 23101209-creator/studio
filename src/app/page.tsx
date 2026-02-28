'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { AIResponse } from '@/lib/types';
import InputPanel from '@/components/gear-pilot/input-panel';
import OutputPanel from '@/components/gear-pilot/output-panel';
import { getPurchasePlan } from '@/app/actions';
import { Logo } from '@/components/gear-pilot/logo';

export default function Home() {
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (prompt: string) => {
    setIsLoading(true);
    setAiResponse(null);

    const { data, error } = await getPurchasePlan(prompt);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error,
      });
      setAiResponse(null);
    } else {
      setAiResponse(data);
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body flex flex-col">
      <header className="sticky top-0 z-10 p-4 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto">
          <Logo />
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8 flex-grow">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="flex flex-col gap-6">
            <InputPanel onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
          <div className="flex flex-col gap-6">
            <OutputPanel response={aiResponse} isLoading={isLoading} />
          </div>
        </div>
      </main>
      <footer className="p-4 border-t border-border/50 mt-8">
          <div className="container mx-auto text-center text-muted-foreground text-sm">
              Powered by GearPilot AI
          </div>
      </footer>
    </div>
  );
}
