
"use client";

import { useState, useMemo, useEffect, useCallback, useTransition } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  INITIAL_METRICS,
  ROLES,
  STORIES,
  ENDGAME_ROLE,
  type CityMetrics,
  type Role,
  type Choice,
  type Chapter,
  BADGES,
  Badge,
  QuizQuestion,
} from '@/lib/definitions';
import Header from '@/components/layout/header';
import RoleSelectionDialog from '@/components/game/role-selection-dialog';
import MetricsGrid from '@/components/game/metrics-grid';
import ActionPanel from '@/components/game/action-panel';
import PolicySuggestionTool from '@/components/game/policy-suggestion-tool';
import EndGameDialog from './end-game-dialog';
import { useGameState } from './game-state-provider';
import EarthGlobe from './earth-globe';
import DailyFactDialog from './daily-fact-dialog';
import { Sidebar, SidebarContent, SidebarTrigger, SidebarProvider, SidebarInset, SidebarHeader, useSidebar, SidebarRail, SidebarSeparator } from '@/components/ui/sidebar';
import { Button } from '../ui/button';
import { PanelLeft, AlertTriangle, Globe as GlobeIcon } from 'lucide-react';
import ChapterDisplay from './chapter-display';
import ChapterTimelineDialog from './chapter-timeline-dialog';
import { DecoLine } from './deco-line';
import BadgesDisplay from './badges-display';
import BadgeEarnedDialog from './badge-earned-dialog';
import QuizDialog from './quiz-dialog';
import quizzes from '@/lib/quizzes.json';
import { fetchAiCommentary } from '@/app/actions';
import { useLocalization } from '@/hooks/use-localization';

interface GameSaveState {
  metrics: CityMetrics;
  previousMetrics: CityMetrics;
  initialMetrics: CityMetrics;
  currentChapterKey: string;
  roleName: string;
  playerName: string;
  earnedBadges: string[];
  choiceHistory: string[];
}

function MainContent() {
  const [metrics, setMetrics] = useState<CityMetrics>(INITIAL_METRICS);
  const [previousMetrics, setPreviousMetrics] = useState<CityMetrics>(INITIAL_METRICS);
  const [initialMetrics, setInitialMetrics] = useState<CityMetrics>(INITIAL_METRICS);
  const { role, setRole, playerName, setPlayerName } = useGameState();
  const [isRoleDialogOpen, setRoleDialogOpen] = useState(false);
  const [isEndGame, setIsEndGame] = useState(false);
  const [currentChapterKey, setCurrentChapterKey] = useState<string>('prologue');
  const [isFactDialogOpen, setFactDialogOpen] = useState(false);
  const [isChapterTimelineOpen, setChapterTimelineOpen] = useState(false);
  const [isCriticalState, setIsCriticalState] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);
  const [earnedBadgeInfo, setEarnedBadgeInfo] = useState<Badge | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestion | null>(null);
  const [aiCommentary, setAiCommentary] = useState<string | null>(null);
  const [isCommentaryPending, startCommentaryTransition] = useTransition();
  const [choiceHistory, setChoiceHistory] = useState<string[]>([]);
  const [isGameStarted, setIsGameStarted] = useState(false);

  const sidebar = useSidebar();
  const { t, language } = useLocalization();
  
  const handleStartGame = () => {
    setIsGameStarted(true);
    const savedState = localStorage.getItem('terranova-save');
    if (savedState) {
      try {
        const data: GameSaveState = JSON.parse(savedState);
        const savedRole = ROLES.find(r => r.name === data.roleName) ?? (data.roleName === ENDGAME_ROLE.name ? ENDGAME_ROLE : null);

        if (savedRole) {
            setMetrics(data.metrics);
            setPreviousMetrics(data.previousMetrics);
            setInitialMetrics(data.initialMetrics);
            setCurrentChapterKey(data.currentChapterKey);
            setRole(savedRole);
            setPlayerName(data.playerName);
            setEarnedBadges(data.earnedBadges || []);
            setChoiceHistory(data.choiceHistory || []);
            setRoleDialogOpen(false);
        } else {
             setRoleDialogOpen(true);
        }
      } catch (error) {
        console.error("Failed to parse saved state:", error);
        localStorage.removeItem('terranova-save');
        setRoleDialogOpen(true);
      }
    } else {
        setRoleDialogOpen(true);
    }
    setIsLoaded(true);

    const lastVisit = localStorage.getItem('lastTerraNovaVisit');
    const today = new Date().toDateString();
    if (lastVisit !== today) {
      setFactDialogOpen(true);
      localStorage.setItem('lastTerraNovaVisit', today);
    }
  };

  useEffect(() => {
    if (isLoaded && role) {
      const saveState: GameSaveState = {
        metrics,
        previousMetrics,
        initialMetrics,
        currentChapterKey,
        roleName: role.name,
        playerName,
        earnedBadges,
        choiceHistory,
      };
      localStorage.setItem('terranova-save', JSON.stringify(saveState));
    }
  }, [metrics, previousMetrics, initialMetrics, currentChapterKey, role, playerName, isLoaded, earnedBadges, choiceHistory]);

  const handleRoleSelect = (selectedRole: Role, name: string) => {
    setRole(selectedRole);
    setPlayerName(name);
    resetGameState(selectedRole, true);
    setRoleDialogOpen(false);
  };

  const resetGameState = useCallback((newRole?: Role, fullReset: boolean = false) => {
    localStorage.removeItem('terranova-save');
    setMetrics(INITIAL_METRICS);
    setPreviousMetrics(INITIAL_METRICS);
    setInitialMetrics(INITIAL_METRICS);
    const startChapter = newRole?.name === 'Student' ? 'prologue' : 'chapter1';
    setCurrentChapterKey(startChapter);
    setIsEndGame(false);
    setIsCriticalState(false);
    setAiCommentary(null);
    setChoiceHistory([]);
    if (fullReset) {
      setEarnedBadges([]);
    }
    if(newRole) {
      setRole(newRole);
    }
  }, [setRole]);

  const handleAction = (choice: Choice) => {
    const currentMetrics = { ...metrics };
    setPreviousMetrics(currentMetrics);
    
    const newMetrics = choice.apply(metrics);
    setMetrics(newMetrics);
    setChoiceHistory(prev => [...prev, t(choice.text)]);

    startCommentaryTransition(async () => {
        const result = await fetchAiCommentary({ previousMetrics: currentMetrics, currentMetrics: newMetrics, choiceText: t(choice.text) });
        if(result.success && result.data) {
            setAiCommentary(result.data.commentary);
        } else {
            setAiCommentary(null);
        }
    });

    if (choice.badge) {
      const badge = BADGES.find(b => b.id === choice.badge);
      if (badge && !earnedBadges.includes(badge.id)) {
        setEarnedBadges(prev => [...prev, badge.id]);
        setEarnedBadgeInfo(badge);
      }
    }

    // Random chance to trigger a quiz
    if (Math.random() < 0.25) { // 25% chance
      const quizzesData = quizzes as any;
      const randomQuiz = quizzesData[language][Math.floor(Math.random() * quizzesData[language].length)];
      setActiveQuiz(randomQuiz as QuizQuestion);
    }
    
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
      setCurrentChapterKey(choice.nextChapter);
    }
  };

  const handleQuizComplete = (correct: boolean, bonusMetric: keyof CityMetrics | null, bonusValue: number | undefined) => {
    if (correct && bonusMetric && bonusValue) {
      setMetrics(prevMetrics => ({
        ...prevMetrics,
        [bonusMetric]: Math.min(100, Math.max(0, prevMetrics[bonusMetric] + bonusValue))
      }));
    }
    setActiveQuiz(null);
  }

  const handleChangeRole = () => {
    setRole(null);
    setPlayerName('');
    setEarnedBadges([]);
    localStorage.removeItem('terranova-save');
    setRoleDialogOpen(true);
  };
  
  const earthHealth = useMemo(() => {
    const { pollution, happiness, biodiversity, climateStability, healthcareCost } = metrics;
    const positiveScore = happiness + biodiversity + climateStability;
    const negativeScore = pollution + healthcareCost;
    const currentScore = positiveScore - negativeScore;
    const maxScore = 300; // Sum of max positive scores
    const minScore = -200; // Sum of max negative scores

    const healthPercentage = ((currentScore - minScore) / (maxScore - minScore)) * 100;

    return Math.max(0, Math.min(100, healthPercentage));
}, [metrics]);


 const currentChapter: Chapter | null = useMemo(() => {
    if (!role) return null;
    const roleStory = STORIES[role.name];
    if (!roleStory) return STORIES['default'].chapters['start'];
    
    let chapter = roleStory.chapters[currentChapterKey];

    if(!chapter) {
        const startChapter = role.name === 'Student' ? 'prologue' : 'chapter1';
        chapter = roleStory.chapters[startChapter];
    }

    // Check unlock conditions for choices
    const processedChoices = chapter.choices.map(choice => {
      let isAvailable = true;
      let unlockConditionText = "";

      if(typeof choice.unlockCondition === 'function') {
        isAvailable = choice.unlockCondition(metrics);
        unlockConditionText = t('unlockConditions.metric'); 
      } else if (typeof choice.unlockCondition === 'string') {
        isAvailable = false;
        unlockConditionText = t(choice.unlockCondition);
      }
      
      const lockedText = choice.lockedText ? t(choice.lockedText) : t(choice.text);

      return { ...choice, isAvailable, unlockCondition: unlockConditionText, lockedText };
    });

    return { ...chapter, choices: processedChoices };
  }, [role, currentChapterKey, metrics, t]);

   // Auto-advance for non-interactive chapters
   useEffect(() => {
    if (currentChapter && currentChapter.choices.length === 0 && currentChapter.nextChapter) {
      const timer = setTimeout(() => {
        setCurrentChapterKey(currentChapter.nextChapter!);
      }, 3000); // 3-second delay for reading
      return () => clearTimeout(timer);
    }
  }, [currentChapter]);


  useEffect(() => {
    if (earthHealth < 20 && !isCriticalState) {
      setIsCriticalState(true);
    }

    if (currentChapterKey === 'end' && role?.name !== ENDGAME_ROLE.name) {
      setIsEndGame(true);
    } else if (earthHealth <= 5) {
      setIsEndGame(true);
    }
  }, [earthHealth, currentChapterKey, role?.name, isCriticalState]);
  
  useEffect(() => {
    if (isLoaded && !role && isGameStarted) {
      setRoleDialogOpen(true);
    }
  }, [isLoaded, role, isGameStarted]);

  const handleEndGameClose = () => {
    const win = earthHealth >= 80;
    setIsEndGame(false);
    if(win && role?.name !== ENDGAME_ROLE.name){
        setRole(ENDGAME_ROLE);
        resetGameState(ENDGAME_ROLE);
    }
    else {
        handleChangeRole();
    }
  }

  const roleChapters = useMemo(() => {
    if (!role) return [];
    const roleStory = STORIES[role.name];
    if (!roleStory) return [];
    
    return Object.values(roleStory.chapters)
      .filter(c => c.chapter > 0 && c.chapter < 100) // Filter out special chapters
      .sort((a, b) => a.chapter - b.chapter);
  }, [role]);

  if (!isGameStarted) {
    return (
        <div className="flex flex-col items-center justify-center flex-grow text-center p-4">
            <GlobeIcon className="w-24 h-24 text-primary animate-pulse" />
            <h1 className="font-headline text-6xl md:text-7xl mt-4">{t('appName')}</h1>
            <p className="text-muted-foreground text-lg md:text-xl mt-2 max-w-2xl">{t('roleSelection.description')}</p>
            <Button size="lg" onClick={handleStartGame} className="mt-8">
                Start Game
            </Button>
        </div>
    )
  }

  if (!isLoaded || (!role || !currentChapter)) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <RoleSelectionDialog
          isOpen={isRoleDialogOpen}
          onClose={() => {
            if (role) setRoleDialogOpen(false);
          }}
          roles={ROLES}
          onRoleSelect={handleRoleSelect}
        />
      </div>
    );
  }

  return (
    <>
      <div className="flex h-full">
        <Sidebar>
          <SidebarHeader>
            <DecoLine className="w-24 text-primary" />
            <div className="flex justify-between items-center">
              <h2 className="font-headline text-2xl">{t('vitalsTitle')}</h2>
              <SidebarTrigger asChild>
                <Button variant="ghost" size="icon"><PanelLeft /></Button>
              </SidebarTrigger>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <div className="p-2 space-y-4">
              <MetricsGrid metrics={metrics} previousMetrics={previousMetrics} />
              <PolicySuggestionTool metrics={metrics} />
              <SidebarSeparator />
              <BadgesDisplay earnedBadges={earnedBadges} />
            </div>
          </SidebarContent>
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="p-4 md:p-6 lg:p-8 flex flex-col">
          {(!sidebar.open || sidebar.isMobile) && (
            <div className="flex items-center mb-4">
              <SidebarTrigger asChild>
                 <Button variant="outline" size="sm">
                  <PanelLeft className="mr-2" /> {t('showVitalsButton')}
                </Button>
              </SidebarTrigger>
            </div>
          )}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 w-full h-full items-center">
            <div className="flex flex-col items-center justify-center gap-4">
              <ChapterDisplay chapter={currentChapter} onViewStory={() => setChapterTimelineOpen(true)} />
              <div className="w-full max-w-sm aspect-square relative">
                <EarthGlobe health={earthHealth} pollution={metrics.pollution} population={metrics.population} happiness={metrics.happiness} />
              </div>
            </div>
            <div className="flex items-center justify-center">
              <ActionPanel
                chapter={currentChapter}
                onAction={handleAction}
                onChangeRole={handleChangeRole}
                onResetProgress={() => {
                  resetGameState(undefined, true);
                  setRole(null);
                  setPlayerName('');
                  setRoleDialogOpen(true);
                }}
                aiCommentary={aiCommentary}
                isCommentaryLoading={isCommentaryPending}
              />
            </div>
          </div>
        </SidebarInset>
      </div>

      <DailyFactDialog isOpen={isFactDialogOpen} onClose={() => setFactDialogOpen(false)} />
        
      {role && currentChapter && (
          <ChapterTimelineDialog 
              isOpen={isChapterTimelineOpen}
              onClose={() => setChapterTimelineOpen(false)}
              chapters={roleChapters}
              currentChapter={currentChapter.chapter}
              roleName={role.name}
          />
      )}

      <QuizDialog
        quiz={activeQuiz}
        isOpen={!!activeQuiz}
        onClose={handleQuizComplete}
      />

      <BadgeEarnedDialog 
        badge={earnedBadgeInfo}
        isOpen={!!earnedBadgeInfo}
        onClose={() => setEarnedBadgeInfo(null)}
      />

      {role && <EndGameDialog
        isOpen={isEndGame}
        onClose={handleEndGameClose}
        isWin={earthHealth >= 80}
        finalMetrics={metrics}
        initialMetrics={initialMetrics}
        currentRole={role}
        choiceHistory={choiceHistory}
      />}

      <AlertDialog open={isCriticalState} onOpenChange={setIsCriticalState}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center">
              <AlertTriangle className="w-12 h-12 text-destructive" />
            </div>
            <AlertDialogTitle className="text-center font-headline text-2xl">
              {t('criticalState.title')}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              {t('criticalState.description')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setIsCriticalState(false)}>
              {t('criticalState.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}


export default function GamePage() {
  return (
    <SidebarProvider>
      <div className="flex flex-col min-h-screen">
        <Header />
        <div className="flex-1 flex flex-col flex-grow">
          <MainContent />
        </div>
      </div>
    </SidebarProvider>
  );
}
    

    

    

    