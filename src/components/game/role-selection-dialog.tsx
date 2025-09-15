"use client";

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Role } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { STORIES } from '@/lib/definitions';

interface RoleSelectionDialogProps {
  isOpen: boolean;
  roles: Role[];
  onRoleSelect: (role: Role, name: string) => void;
}

export default function RoleSelectionDialog({
  isOpen,
  roles,
  onRoleSelect,
}: RoleSelectionDialogProps) {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [playerName, setPlayerName] = useState('');

  const getAvatar = (role: Role) => {
    return PlaceHolderImages.find((img) => img.id === role.avatar);
  };

  const handleSelectClick = (role: Role) => {
    setSelectedRole(role);
    setPlayerName('');
  }

  const handleConfirm = () => {
    if (selectedRole && playerName.trim()) {
      onRoleSelect(selectedRole, playerName.trim());
      setSelectedRole(null);
      setPlayerName('');
    }
  }

  const getRoleDescription = (role: Role) => {
    const roleStory = STORIES[role.name];
    if (roleStory) {
      const initialPhase = roleStory.phases[roleStory.initialPhase];
      if (initialPhase) {
        return initialPhase.story;
      }
    }
    return 'A new story awaits...';
  }

  return (
    <Dialog open={isOpen}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-3xl text-center">
            Choose Your Role in TerraNova
          </DialogTitle>
          <DialogDescription className="text-center">
            Your choice will determine your abilities and influence on the world.
          </DialogDescription>
        </DialogHeader>
        
        {selectedRole ? (
          <div className="flex flex-col items-center gap-6 py-8">
             {getAvatar(selectedRole) && (
              <Image
                src={getAvatar(selectedRole)!.imageUrl}
                alt={`${selectedRole.name} avatar`}
                width={128}
                height={128}
                className="rounded-full ring-4 ring-primary"
                data-ai-hint={getAvatar(selectedRole)!.imageHint}
              />
            )}
            <div className="text-center">
              <h3 className="font-headline text-2xl">{selectedRole.name}</h3>
              <p className="text-muted-foreground max-w-2xl">{getRoleDescription(selectedRole)}</p>
            </div>
            <div className="w-full max-w-sm space-y-2">
              <Label htmlFor="playerName" className="text-lg">Enter Your Name</Label>
              <Input
                id="playerName"
                placeholder="E.g., Alex"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="text-center text-lg h-12"
              />
            </div>
            <div className="flex gap-4 mt-4">
              <Button variant="outline" onClick={() => setSelectedRole(null)}>Back to Roles</Button>
              <Button onClick={handleConfirm} disabled={!playerName.trim()}>Confirm Role & Name</Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-4 max-h-[70vh] overflow-y-auto">
            {roles.map((role) => (
              <Card
                key={role.name}
                className="flex flex-col hover:bg-secondary hover:shadow-lg transition-all"
              >
                <CardHeader className="flex flex-row items-center gap-4">
                  {getAvatar(role) && (
                      <Image
                          src={getAvatar(role)!.imageUrl}
                          alt={`${role.name} avatar`}
                          width={64}
                          height={64}
                          className="rounded-full"
                          data-ai-hint={getAvatar(role)!.imageHint}
                      />
                  )}
                  <div>
                    <CardTitle className="font-headline text-xl">{role.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between">
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-4">{getRoleDescription(role)}</p>
                  <Button onClick={() => handleSelectClick(role)} className="w-full mt-auto">
                    Select {role.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

      </DialogContent>
    </Dialog>
  );
}
