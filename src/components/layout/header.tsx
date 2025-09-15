"use client";

import { Globe } from 'lucide-react';
import { useGameState } from '../game/game-state-provider';

export default function Header() {
  const { playerName, role } = useGameState();

  return (
    <header className="p-4 border-b">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Globe className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-headline font-bold">TerraNova</h1>
        </div>
        <div className="flex items-center gap-4">
          {role && playerName && (
            <div className="text-right">
              <p className="font-bold text-lg">{playerName}</p>
              <p className="text-sm text-muted-foreground">{role.name}</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
