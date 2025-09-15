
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
    resetGameState(selectedRole);
    setRoleDialogOpen(false);
  };

  const resetGameState = (newRole: Role) => {
    setMetrics(INITIAL_METRICS);
    setPreviousMetrics(INITIAL_METRICS);
    setInitialMetrics(INITIAL_METRICS);
    const roleStory = STORIES[newRole.name];
    setCurrentPhaseKey(roleStory ? roleStory.initialPhase : 'start');
    setIsEndGame(false);
  }

  const handleAction = (choice: Choice) => {
    // Play sound effect
    const audio = new Audio('/sounds/action-confirm.mp3');
    audio.play();

    setPreviousMetrics(metrics);
    setMetrics((prevMetrics) => choice.apply(prevMetrics));
    
    if (choice.newRole) {
      const newRole = ROLES.find(r => r.name === choice.newRole) ?? (choice.newRole === ENDGAME_ROLE.name ? ENDGAME_ROLE : null);
      if (newRole) {
        if(newRole.name === ENDGAME_ROLE.name) {
            setIsEndGame(true);
        } else {
            setRole(newRole);
            resetGameState(newRole);
        }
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
    if (currentPhaseKey === 'end' && role?.name !== ENDGAME_ROLE.name) {
      const win = earthHealth >= 90;
      if (win) {
        setIsEndGame(true);
      } else {
        setIsEndGame(true);
      }
    } else if (earthHealth <= 10) {
      setIsEndGame(true);
    }
  }, [earthHealth, currentPhaseKey, role?.name]);
  
  useEffect(() => {
    if (!role) {
      setRoleDialogOpen(true);
    }
  },[role]);

  const handleEndGameClose = () => {
    const win = earthHealth >= 90;
    setIsEndGame(false);
    if(win && role?.name !== ENDGAME_ROLE.name){
        setRole(ENDGAME_ROLE);
        resetGameState(ENDGAME_ROLE);
    }
    else if (earthHealth <= 10) {
        handleChangeRole();
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="h-full">
          {role && currentPhase ? (
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-0 min-h-[calc(100vh-65px)]">
              <div className="hidden xl:flex xl:col-span-1 bg-background/80 p-6 sm:p-8 items-center justify-center">
                 <Card className="bg-card/80 w-full">
                  <CardContent className="p-6 md:p-8">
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
              </div>

              <div className="xl:col-span-2 bg-card/40 flex flex-col justify-center p-6 sm:p-8 md:p-12">
                <ActionPanel
                  storyPhase={currentPhase}
                  onAction={handleAction}
                  onChangeRole={handleChangeRole}
                  earthHealth={earthHealth}
                />
              </div>

              <div className="xl:col-span-1 space-y-8 bg-background/80 p-6 sm:p-8">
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
        onClose={handleEndGameClose}
        isWin={earthHealth >= 90}
        finalMetrics={metrics}
        initialMetrics={initialMetrics}
        currentRole={role}
      />}
    </div>
  );
}
