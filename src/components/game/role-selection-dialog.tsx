

"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Role } from '@/lib/definitions';
import { STORIES } from '@/lib/definitions';
import { ScrollArea } from '../ui/scroll-area';
import { X, ArrowLeft } from 'lucide-react';
import { useLocalization } from '@/hooks/use-localization';

interface RoleSelectionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  roles: Role[];
  onRoleSelect: (role: Role, name: string) => void;
}

export default function RoleSelectionDialog({
  isOpen,
  onClose,
  roles,
  onRoleSelect,
}: RoleSelectionDialogProps) {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [playerName, setPlayerName] = useState('');
  const [showIntro, setShowIntro] = useState(false);
  const { t } = useLocalization();

  const handleBack = () => {
    if (showIntro) {
      setShowIntro(false);
    } else if (selectedRole) {
      setSelectedRole(null);
    }
  };

  const handleSelectClick = (role: Role) => {
    setSelectedRole(role);
    setPlayerName('');
    setShowIntro(false);
  }

  const handleNameConfirm = () => {
    if(selectedRole && playerName.trim()){
      setShowIntro(true);
    }
  }

  const handleStartGame = () => {
    if (selectedRole && playerName.trim()) {
      onRoleSelect(selectedRole, playerName.trim());
      setSelectedRole(null);
      setPlayerName('');
      setShowIntro(false);
    }
  }

  const getRoleStory = (role: Role) => {
    const roleStory = STORIES[role.name];
    if (roleStory) {
      const initialChapterKey = role.name === 'Student' ? 'prologue' : 'chapter1';
      const initialChapter = roleStory.chapters[initialChapterKey];
      if (initialChapter) {
        return t(initialChapter.story);
      }
    }
    return t('stories.default.start.story');
  }

  const renderNameInput = () => {
    if (!selectedRole) return null;
    return (
      <div className="flex flex-col items-center gap-6 py-8">
          <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center ring-4 ring-primary shadow-lg">
              <selectedRole.Icon className="w-16 h-16 text-primary" />
          </div>
        <div className="text-center">
          <h3 className="font-headline text-3xl">{t(selectedRole.name as any)}</h3>
        </div>
        <div className="w-full max-w-sm space-y-2 text-center">
          <Label htmlFor="playerName" className="text-lg">{t('roleSelection.namePrompt')}</Label>
          <Input
            id="playerName"
            placeholder={t('roleSelection.namePlaceholder')}
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            className="text-center text-2xl h-14"
          />
        </div>
        <div className="flex gap-4 mt-4">
          <Button variant="outline" onClick={() => setSelectedRole(null)}>{t('backButton')}</Button>
          <Button size="lg" onClick={handleNameConfirm} disabled={!playerName.trim()}>{t('confirmButton')}</Button>
        </div>
      </div>
    )
  };

  const renderIntro = () => {
    if (!selectedRole) return null;
    return (
      <div className="flex flex-col items-center gap-8 py-8">
        <div className="text-center">
          <h3 className="font-headline text-4xl">{t('roleSelection.welcome', { playerName })}</h3>
          <p className="text-muted-foreground text-lg">{t('roleSelection.pathChosen', { roleName: t(selectedRole.name as any) })}</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-8 max-w-4xl text-center md:text-left">
            <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center ring-4 ring-primary shadow-lg flex-shrink-0">
                <selectedRole.Icon className="w-16 h-16 text-primary" />
            </div>
          <p className="text-muted-foreground text-xl leading-relaxed border-t-2 md:border-t-0 md:border-l-2 border-border pt-6 md:pt-0 md:pl-8">
            {getRoleStory(selectedRole)}
          </p>
        </div>
        <div className="flex gap-4 mt-6">
          <Button variant="outline" onClick={() => setShowIntro(false)}>{t('backButton')}</Button>
          <Button size="lg" onClick={handleStartGame}>{t('roleSelection.startButton')}</Button>
        </div>
      </div>
    )
  };
  
  const renderRoleSelection = () => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {roles.map((role) => {
            return (
              <Card
                  key={role.name}
                  className="flex flex-col hover:bg-secondary/50 hover:shadow-lg transition-all cursor-pointer text-center group"
                  onClick={() => handleSelectClick(role)}
              >
                  <CardContent className="flex flex-col items-center p-3 md:p-6 gap-3 md:gap-4">
                      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center group-hover:ring-4 ring-primary transition-all duration-300">
                          <role.Icon className="w-10 h-10 text-primary" />
                      </div>
                      <div className="flex-grow">
                          <CardTitle className="font-headline text-lg md:text-xl">{t(role.name as any)}</CardTitle>
                          <p className="text-muted-foreground text-xs md:text-sm mt-1 line-clamp-3">{t(role.description)}</p>
                      </div>
                  </CardContent>
              </Card>
            )
        })}
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-7xl w-full h-[95vh] flex flex-col">
        <DialogHeader className="p-4 md:p-6 flex-shrink-0 relative">
          <DialogTitle className="font-headline text-2xl md:text-4xl text-center">
            {!selectedRole ? t('roleSelection.title') : t('roleSelection.becoming', { roleName: t(selectedRole.name as any) })}
          </DialogTitle>
          {!selectedRole && <DialogDescription className="text-center text-sm md:text-base">
            {t('roleSelection.description')}
          </DialogDescription>}
          
          <div className="absolute top-4 right-4">
            {selectedRole ? (
                <Button variant="ghost" size="icon" onClick={handleBack}>
                    <ArrowLeft className="h-6 w-6" />
                    <span className="sr-only">{t('backButton')}</span>
                </Button>
            ) : (
                <DialogClose asChild>
                    <Button variant="ghost" size="icon">
                        <X className="h-6 w-6" />
                        <span className="sr-only">{t('closeButton')}</span>
                    </Button>
                </DialogClose>
            )}
          </div>
        </DialogHeader>
        
        <ScrollArea className="flex-1">
          {!selectedRole 
            ? renderRoleSelection() 
            : (showIntro ? renderIntro() : renderNameInput())
          }
        </ScrollArea>

      </DialogContent>
    </Dialog>
  );
}
