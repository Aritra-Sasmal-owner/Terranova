
"use client";

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import {
  INITIAL_METRICS,
  ROLES,
  STORIES,
  ENDGAME_ROLE,
  type CityMetrics,
  type Role,
  type Choice,
  type StoryPhase,
} from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Header from '@/components/layout/header';
import RoleSelectionDialog from '@/components/game/role-selection-dialog';
import MetricsGrid from '@/components/game/metrics-grid';
import EarthHealthDisplay from '@/components/game/earth-health-display';
import ActionPanel from '@/components/game/action-panel';
import PolicySuggestionTool from '@/components/game/policy-suggestion-tool';
import { Card, CardContent } from '@/components/ui/card';
import EndGameDialog from './end-game-dialog';
import { useGameState } from './game-state-provider';

export default function GamePage() {
  const [metrics, setMetrics] = useState<CityMetrics>(INITIAL_METRICS);
  const [previousMetrics, setPreviousMetrics] = useState<CityMetrics>(INITIAL_METRICS);
  const [initialMetrics, setInitialMetrics] = useState<CityMetrics>(INITIAL_METRICS);
  const { role, setRole, setPlayerName } = useGameState();
  const [isRoleDialogOpen, setRoleDialogOpen] = useState(true);
  const [isEndGame, setIsEndGame] = useState(false);
  const [currentPhaseKey, setCurrentPhaseKey] = useState<string>('start');

  const handleRoleSelect = (selectedRole: Role, name: string) => {
    setRole(selectedRole);
    setPlayerName(name);
    setMetrics(INITIAL_METRICS);
    setPreviousMetrics(INITIAL_METRICS);
    setInitialMetrics(INITIAL_METRICS);
    const roleStory = STORIES[selectedRole.name];
    setCurrentPhaseKey(roleStory ? roleStory.initialPhase : 'start');
    setRoleDialogOpen(false);
  };

  const handleAction = (choice: Choice) => {
    // Play sound effect
    const audio = new Audio('/sounds/action-confirm.mp3');
    audio.play();

    setPreviousMetrics(metrics);
    setMetrics((prevMetrics) => choice.apply(prevMetrics));
    
    if (choice.newRole) {
      const newRole = ROLES.find(r => r.name === choice.newRole);
      if (newRole) {
        setRole(newRole);
        // Reset to the start of the new role's story
        const newRoleStory = STORIES[newRole.name];
        setCurrentPhaseKey(newRoleStory.initialPhase);
        // We can add a transition screen or dialog here later
      }
    } else {
      setCurrentPhaseKey(choice.nextPhase);
    }
  };

  const handleChangeRole = () => {
    setRole(null);
    setPlayerName('');
    setRoleDialogOpen(true);
  };
  
  const earthHealth = useMemo(() => {
    const { pollution, happiness, biodiversity, climateStability, healthcareCost } = metrics;
    const healthScore = (happiness + biodiversity + climateStability - pollution - healthcareCost) / 4;
    return Math.max(0, Math.min(100, 50 + healthScore)); // Base 50, scale, clamp 0-100
  }, [metrics]);

  const earthImage = useMemo(() => {
    const imageName = earthHealth > 40 ? 'earth-healthy' : 'earth-polluted';
    return PlaceHolderImages.find((img) => img.id === imageName);
  }, [earthHealth]);

  const currentPhase: StoryPhase | null = useMemo(() => {
    if (!role) return null;
    const roleStory = STORIES[role.name];
    if (!roleStory) return null;
    return roleStory.phases[currentPhaseKey] || null;
  }, [role, currentPhaseKey]);

  useEffect(() => {
    if (earthHealth >= 90 || earthHealth <= 10 || currentPhaseKey === 'end') {
      setIsEndGame(true);
    }
  }, [earthHealth, currentPhaseKey]);
  
  useEffect(() => {
    if (!role) {
      setRoleDialogOpen(true);
    }
  },[role]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="h-full">
          {role && currentPhase ? (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-0 min-h-[calc(100vh-65px)]">
              <div className="xl:col-span-2 bg-card/40 flex flex-col justify-center p-6 sm:p-8 md:p-12">
                <ActionPanel
                  storyPhase={currentPhase}
                  onAction={handleAction}
                  onChangeRole={handleChangeRole}
                />
              </div>

              <div className="xl:col-span-1 space-y-8 bg-background/80 p-6 sm:p-8">
                <Card className="bg-card/80">
                  <CardContent className="p-6 md:p-8">
                    <EarthHealthDisplay health={earthHealth} />
                    {earthImage && (
                      <div className="mt-6 aspect-square relative max-w-[300px] mx-auto">
                        <Image
                          src={earthImage.imageUrl}
                          alt={earthImage.description}
                          fill
                          className="rounded-lg object-cover shadow-lg"
                          data-ai-hint={earthImage.imageHint}
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
                <MetricsGrid metrics={metrics} previousMetrics={previousMetrics} />
                 <PolicySuggestionTool metrics={metrics} />
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
               <RoleSelectionDialog
                isOpen={isRoleDialogOpen}
                roles={ROLES}
                onRoleSelect={handleRoleSelect}
              />
            </div>
          )}
        </div>
      </main>

      {role && <EndGameDialog
        isOpen={isEndGame}
        onClose={() => setIsEndGame(false)}
        isWin={earthHealth >= 90}
        role={ENDGAME_ROLE}
        initialMetrics={initialMetrics}
        finalMetrics={metrics}
      />}
    </div>
  );
}
