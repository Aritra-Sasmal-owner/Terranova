
"use client";

import { Globe, Languages } from 'lucide-react';
import { useGameState } from '../game/game-state-provider';
import { useLocalization } from '@/hooks/use-localization';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from '../ui/button';

export default function Header() {
  const { playerName, role } = useGameState();
  const { t, setLanguage, language } = useLocalization();

  return (
    <header className="p-4 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Globe className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-headline font-bold">{t('appName')}</h1>
        </div>
        <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Languages className="mr-2" />
                  {language.toUpperCase()}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setLanguage('en')}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('bn')}>বাংলা (Bengali)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('pa')}>ਪੰਜਾਬੀ (Punjabi)</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          {role && playerName && (
            <div className="text-right">
              <p className="font-bold text-lg">{playerName}</p>
              <p className="text-sm text-muted-foreground">{t(role.name as any)}</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
