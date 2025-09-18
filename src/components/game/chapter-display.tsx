
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Chapter } from "@/lib/definitions";
import { Button } from "../ui/button";
import { BookOpen } from "lucide-react";
import { useLocalization } from "@/hooks/use-localization";

interface ChapterDisplayProps {
    chapter: Chapter;
    onViewStory: () => void;
}

export default function ChapterDisplay({ chapter, onViewStory }: ChapterDisplayProps) {
    const { t } = useLocalization();
    return (
        <Card className="w-full text-center bg-card/80 border-primary/20 shadow-lg relative">
            <CardHeader>
                <CardDescription>{t('chapter')} {chapter.chapter}</CardDescription>
                <CardTitle className="font-headline text-4xl">{t(chapter.title)}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{t(chapter.situation)}</p>
            </CardContent>
            <Button size="sm" variant="ghost" className="absolute top-4 right-4" onClick={onViewStory}>
                <BookOpen className="mr-2" />
                {t('viewStoryButton')}
            </Button>
        </Card>
    )
}
