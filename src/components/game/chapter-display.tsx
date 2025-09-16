
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Chapter } from "@/lib/definitions";

interface ChapterDisplayProps {
    chapter: Chapter;
}

export default function ChapterDisplay({ chapter }: ChapterDisplayProps) {
    return (
        <Card className="w-full text-center bg-card/80 border-primary/20 shadow-lg">
            <CardHeader>
                <CardDescription>Chapter {chapter.chapter}</CardDescription>
                <CardTitle className="font-headline text-4xl">{chapter.title}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{chapter.situation}</p>
            </CardContent>
        </Card>
    )
}
