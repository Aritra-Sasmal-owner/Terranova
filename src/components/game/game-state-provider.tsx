"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import type { Role } from '@/lib/definitions';

interface GameState {
  playerName: string;
  setPlayerName: (name: string) => void;
  role: Role | null;
  setRole: (role: Role | null) => void;
}

const GameStateContext = createContext<GameState | undefined>(undefined);

export function GameStateProvider({ children }: { children: ReactNode }) {
  const [playerName, setPlayerName] = useState('');
  const [role, setRole] = useState<Role | null>(null);

  const value = {
    playerName,
    setPlayerName,
    role,
    setRole,
  };

  return (
    <GameStateContext.Provider value={value}>
      {children}
    </GameStateContext.Provider>
  );
}

export function useGameState() {
  const context = useContext(GameStateContext);
  if (context === undefined) {
    throw new Error('useGameState must be used within a GameStateProvider');
  }
  return context;
}
