
"use client";

import { useState } from 'react';
import Image from 'next/image';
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
import placeholderData from '@/lib/placeholder-images.json';

const PlaceHolderImages = placeholderData.placeholderImages;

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

  const getAvatar = (role: Role) => {
    return PlaceHolderImages.find((img) => img.id === role.avatar);
  };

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
      const initialChapter = roleStory.chapters['chapter1'] || roleStory.chapters['prologue'];
      if (initialChapter) {
        return initialChapter.story;
      }
    }
    return 'A new story awaits...';
  }

  const renderNameInput = () => {
    const avatar = getAvatar(selectedRole!);
    return (
      <div className="flex flex-col items-center gap-6 py-8">
        {avatar && (
          <Image
            src={avatar.imageUrl}
            alt={`${selectedRole!.name} avatar`}
            width={128}
            height={128}
            className="rounded-full ring-4 ring-primary shadow-lg"
            data-ai-hint={avatar.imageHint}
          />
        )}
        <div className="text-center">
          <h3 className="font-headline text-3xl">{selectedRole!.name}</h3>
        </div>
        <div className="w-full max-w-sm space-y-2 text-center">
          <Label htmlFor="playerName" className="text-lg">What is your name?</Label>
          <Input
            id="playerName"
            placeholder="E.g., Alex"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            className="text-center text-2xl h-14"
          />
        </div>
        <div className="flex gap-4 mt-4">
          <Button variant="outline" onClick={() => setSelectedRole(null)}>Back to Roles</Button>
          <Button size="lg" onClick={handleNameConfirm} disabled={!playerName.trim()}>Confirm Name</Button>
        </div>
      </div>
    )
  };

  const renderIntro = () => {
    const avatar = getAvatar(selectedRole!);
    return (
      <div className="flex flex-col items-center gap-8 py-8">
        <div className="text-center">
          <h3 className="font-headline text-4xl">Welcome, {playerName}</h3>
          <p className="text-muted-foreground text-lg">You have chosen the path of the {selectedRole!.name}.</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-8 max-w-4xl text-center md:text-left">
          {avatar && (
            <Image
              src={avatar.imageUrl}
              alt={`${selectedRole!.name} avatar`}
              width={128}
              height={128}
              className="rounded-full ring-4 ring-primary shadow-lg flex-shrink-0"
              data-ai-hint={avatar.imageHint}
            />
          )}
          <p className="text-muted-foreground text-xl leading-relaxed border-t-2 md:border-t-0 md:border-l-2 border-border pt-6 md:pt-0 md:pl-8">
            {getRoleStory(selectedRole!)}
          </p>
        </div>
        <div className="flex gap-4 mt-6">
          <Button variant="outline" onClick={() => setShowIntro(false)}>Back</Button>
          <Button size="lg" onClick={handleStartGame}>Start Your Story</Button>
        </div>
      </div>
    )
  };
  
  const renderRoleSelection = () => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {roles.map((role) => {
            const avatar = getAvatar(role);
            return (
              <Card
                  key={role.name}
                  className="flex flex-col hover:bg-secondary/50 hover:shadow-lg transition-all cursor-pointer text-center group"
                  onClick={() => handleSelectClick(role)}
              >
                  <CardContent className="flex flex-col items-center p-3 md:p-6 gap-3 md:gap-4">
                      {avatar && (
                          <Image
                              src={avatar.imageUrl}
                              alt={`${role.name} avatar`}
                              width={80}
                              height={80}
                              className="rounded-full group-hover:ring-4 ring-primary transition-all duration-300"
                              data-ai-hint={avatar.imageHint}
                          />
                      )}
                      <div className="flex-grow">
                          <CardTitle className="font-headline text-lg md:text-xl">{role.name}</CardTitle>
                          <p className="text-muted-foreground text-xs md:text-sm mt-1 line-clamp-3">{role.description}</p>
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
            {!selectedRole ? 'Your Journey Begins: Who Will You Become?' : `Becoming the ${selectedRole.name}`}
          </DialogTitle>
          {!selectedRole && <DialogDescription className="text-center text-sm md:text-base">
            Your choice will determine your perspective and influence on the world.
          </DialogDescription>}
          
          <div className="absolute top-4 right-4">
            {selectedRole ? (
                <Button variant="ghost" size="icon" onClick={handleBack}>
                    <ArrowLeft className="h-6 w-6" />
                    <span className="sr-only">Back</span>
                </Button>
            ) : (
                <DialogClose asChild>
                    <Button variant="ghost" size="icon">
                        <X className="h-6 w-6" />
                        <span className="sr-only">Close</span>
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
