import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Flashcard } from "./Flashcard";
import { ChevronLeft, ChevronRight, RotateCcw, BookOpen, ArrowLeft } from "lucide-react";

interface FlashcardData {
  question: string;
  answer: string;
}

interface FlashcardDeckProps {
  flashcards: FlashcardData[];
  onBackToInput: () => void;
}

export function FlashcardDeck({ flashcards, onBackToInput }: FlashcardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const resetDeck = () => {
    setCurrentIndex(0);
  };

  const progress = ((currentIndex + 1) / flashcards.length) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button
          onClick={onBackToInput}
          variant="outline"
          className="flex items-center gap-2 border-card-border hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Input
        </Button>
        
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">Study Session</h2>
          <p className="text-muted-foreground">
            Card {currentIndex + 1} of {flashcards.length}
          </p>
        </div>

        <Button
          onClick={resetDeck}
          variant="outline"
          className="flex items-center gap-2 border-card-border hover:bg-muted"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
      </div>

      {/* Progress */}
      <Card className="p-4 bg-gradient-card border-card-border">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium text-card-foreground">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </Card>

      {/* Flashcard */}
      <div className="flex justify-center">
        <Flashcard
          question={flashcards[currentIndex].question}
          answer={flashcards[currentIndex].answer}
          className="w-full max-w-2xl"
        />
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <Button
          onClick={prevCard}
          variant="outline"
          size="lg"
          disabled={flashcards.length <= 1}
          className="flex items-center gap-2 border-card-border hover:bg-muted"
        >
          <ChevronLeft className="h-5 w-5" />
          Previous
        </Button>

        <div className="text-center">
          <div className="text-sm text-muted-foreground">
            Click card to flip
          </div>
        </div>

        <Button
          onClick={nextCard}
          variant="outline"
          size="lg"
          disabled={flashcards.length <= 1}
          className="flex items-center gap-2 border-card-border hover:bg-muted"
        >
          Next
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Stats */}
      <Card className="p-6 bg-gradient-card border-card-border">
        <div className="flex items-center justify-center gap-8">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">
              {flashcards.length}
            </div>
            <div className="text-sm text-muted-foreground">
              Total Cards
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">
              {currentIndex + 1}
            </div>
            <div className="text-sm text-muted-foreground">
              Current Card
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-success">
              {Math.round(progress)}%
            </div>
            <div className="text-sm text-muted-foreground">
              Progress
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}