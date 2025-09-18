
"use client";

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { HelpCircle, CheckCircle, XCircle } from 'lucide-react';
import type { QuizQuestion, CityMetrics } from '@/lib/definitions';
import { useLocalization } from '@/hooks/use-localization';

interface QuizDialogProps {
  quiz: QuizQuestion | null;
  isOpen: boolean;
  onClose: (correct: boolean, bonusMetric: keyof CityMetrics | null, bonusValue: number | undefined) => void;
}

export default function QuizDialog({ quiz, isOpen, onClose }: QuizDialogProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const { t } = useLocalization();
  
  useEffect(() => {
    if (isOpen) {
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  }, [isOpen]);

  if (!quiz) return null;

  const isCorrect = selectedAnswer === quiz.correctAnswer;

  const handleCheckAnswer = () => {
    if (selectedAnswer) {
      setIsAnswered(true);
    }
  };

  const handleContinue = () => {
      onClose(isCorrect, quiz.bonus.metric, quiz.bonus.value);
  }

  const renderResult = () => (
      <div className="mt-4 text-center p-4 rounded-lg bg-secondary">
          {isCorrect ? (
              <div className="flex flex-col items-center gap-2">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                  <h3 className="font-bold text-lg">{t('quiz.correct')}</h3>
                  <p className="text-sm text-muted-foreground">
                      {t('quiz.bonus', { metric: t(`metrics.${quiz.bonus.metric}.label`), value: quiz.bonus.value })}
                  </p>
              </div>
          ) : (
              <div className="flex flex-col items-center gap-2">
                  <XCircle className="w-12 h-12 text-destructive" />
                  <h3 className="font-bold text-lg">{t('quiz.incorrect')}</h3>
                  <p className="text-sm text-muted-foreground">
                      {t('quiz.correctAnswerWas')} "{quiz.answers.find(a => a.id === quiz.correctAnswer)?.text}"
                  </p>
              </div>
          )}
      </div>
  )

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleContinue()}>
      <DialogContent className="max-w-lg" hideCloseButton>
        <DialogHeader className="items-center text-center">
          <HelpCircle className="w-12 h-12 text-primary mb-4" />
          <DialogTitle className="font-headline text-2xl">
            {t('quiz.title')}
          </DialogTitle>
          <DialogDescription className="text-base pt-2">
            {t('quiz.description')}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <h3 className="font-bold text-lg text-accent text-center mb-4">{quiz.question}</h3>
          
          {isAnswered ? renderResult() : (
            <RadioGroup 
                onValueChange={setSelectedAnswer} 
                value={selectedAnswer ?? undefined}
                className="space-y-2"
            >
                {quiz.answers.map((answer) => (
                <div key={answer.id} className="flex items-center space-x-3 p-3 bg-background rounded-md border has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-all">
                    <RadioGroupItem value={answer.id} id={answer.id} />
                    <Label htmlFor={answer.id} className="flex-1 cursor-pointer">{answer.text}</Label>
                </div>
                ))}
            </RadioGroup>
          )}
        </div>

        <DialogFooter>
            {isAnswered ? (
                <Button onClick={handleContinue} className="w-full">{t('continueButton')}</Button>
            ) : (
                <Button onClick={handleCheckAnswer} disabled={!selectedAnswer} className="w-full">{t('quiz.checkAnswer')}</Button>
            )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
