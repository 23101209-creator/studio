import { Cpu } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-primary p-2 rounded-lg">
        <Cpu className="h-6 w-6 text-primary-foreground" />
      </div>
      <h1 className="text-2xl font-bold font-headline tracking-tighter text-foreground">
        GearPilot AI
      </h1>
    </div>
  );
}
