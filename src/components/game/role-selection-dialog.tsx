"use client";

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
import type { Role } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface RoleSelectionDialogProps {
  isOpen: boolean;
  roles: Role[];
  onRoleSelect: (role: Role) => void;
}

export default function RoleSelectionDialog({
  isOpen,
  roles,
  onRoleSelect,
}: RoleSelectionDialogProps) {

  const getAvatar = (role: Role) => {
    return PlaceHolderImages.find((img) => img.id === role.avatar);
  };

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
                <p className="text-muted-foreground text-sm mb-4">{role.description}</p>
                <Button onClick={() => onRoleSelect(role)} className="w-full mt-auto">
                  Select {role.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
