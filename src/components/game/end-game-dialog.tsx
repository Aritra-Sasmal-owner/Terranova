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

interface EndGameDialogProps {
  isOpen: boolean;
  onClose: () => void;
  isWin: boolean;
  role: Role;
}

export default function EndGameDialog({
  isOpen,
  onClose,
  isWin,
  role,
}: EndGameDialogProps) {

  const getAvatar = (role: Role) => {
    return PlaceHolderImages.find((img) => img.id === role.avatar);
  };

  const title = isWin ? "Congratulations! You've saved the world!" : "The world has collapsed...";
  const description = isWin
    ? "Your wise decisions have led to a sustainable future. You can now take on a new role."
    : "The world couldn't recover. You can try again to save it.";


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline text-3xl text-center">
            {title}
          </DialogTitle>
          <DialogDescription className="text-center">
            {description}
          </DialogDescription>
        </DialogHeader>
        <Card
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
              <CardTitle className="font-headline text-xl">New Role: {role.name}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col justify-between">
            <p className="text-muted-foreground text-sm mb-4">{role.description}</p>
            <Button onClick={onClose} className="w-full mt-auto">
              {isWin ? "Accept New Role" : "Try Again"}
            </Button>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}

    