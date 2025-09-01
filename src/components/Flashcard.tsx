import { useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FlashcardProps {
  question: string;
  answer: string;
  className?: string;
}

export function Flashcard({ question, answer, className }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className={cn(
        "relative w-full h-64 cursor-pointer preserve-3d",
        "transition-transform duration-600 ease-out",
        isFlipped && "rotate-y-180",
        className
      )}
      onClick={() => setIsFlipped(!isFlipped)}
      style={{ 
        transformStyle: 'preserve-3d',
        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
      }}
    >
      {/* Front of card - Question */}
      <Card 
        className={cn(
          "absolute inset-0 w-full h-full",
          "bg-gradient-card border-card-border",
          "flex items-center justify-center p-6",
          "backface-hidden shadow-lg",
          "hover:shadow-xl transition-shadow duration-300"
        )}
        style={{ backfaceVisibility: 'hidden' }}
      >
        <div className="text-center">
          <div className="text-sm font-medium text-muted-foreground mb-2">
            Question
          </div>
          <p className="text-lg font-semibold text-card-foreground leading-relaxed">
            {question}
          </p>
          <div className="mt-4 text-xs text-muted-foreground">
            Click to reveal answer
          </div>
        </div>
      </Card>

      {/* Back of card - Answer */}
      <Card 
        className={cn(
          "absolute inset-0 w-full h-full",
          "bg-gradient-primary border-primary/20",
          "flex items-center justify-center p-6",
          "backface-hidden shadow-lg rotate-y-180",
          "hover:shadow-xl transition-shadow duration-300"
        )}
        style={{ 
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)'
        }}
      >
        <div className="text-center">
          <div className="text-sm font-medium text-primary-foreground/80 mb-2">
            Answer
          </div>
          <p className="text-lg font-semibold text-primary-foreground leading-relaxed">
            {answer}
          </p>
          <div className="mt-4 text-xs text-primary-foreground/70">
            Click to see question
          </div>
        </div>
      </Card>
    </div>
  );
}