import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { BookOpen, Sparkles, Brain } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface StudyNotesInputProps {
  onGenerateFlashcards: (notes: string) => void;
  isGenerating?: boolean;
}

export function StudyNotesInput({ onGenerateFlashcards, isGenerating = false }: StudyNotesInputProps) {
  const [notes, setNotes] = useState("");
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!notes.trim()) {
      toast({
        title: "No notes provided",
        description: "Please paste your study notes to generate flashcards.",
        variant: "destructive",
      });
      return;
    }

    if (notes.trim().length < 50) {
      toast({
        title: "Notes too short",
        description: "Please provide more detailed notes for better flashcard generation.",
        variant: "destructive",
      });
      return;
    }

    onGenerateFlashcards(notes);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className="p-3 bg-gradient-primary rounded-full">
            <Brain className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            AI Study Buddy
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Transform your study notes into smart flashcards instantly. 
          Supporting <span className="font-semibold text-accent">SDG 4 - Quality Education</span>
        </p>
      </div>

      {/* Input Card */}
      <Card className="p-8 bg-gradient-card border-card-border shadow-lg">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-semibold text-card-foreground">
              Paste Your Study Notes
            </h2>
          </div>
          
          <Textarea
            placeholder="Paste your study notes here... For example:

Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to create oxygen and energy in the form of sugar. This process occurs in the chloroplasts of plant cells and is essential for life on Earth..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[200px] resize-none text-base border-card-border focus:border-primary"
            disabled={isGenerating}
          />

          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              {notes.length} characters • Minimum 50 characters recommended
            </div>
            
            <Button
              onClick={handleGenerate}
              disabled={isGenerating || !notes.trim()}
              variant="default"
              size="lg"
              className="bg-gradient-primary hover:bg-primary-hover text-primary-foreground font-semibold px-8"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="mr-2 h-5 w-5 animate-spin" />
                  Generating Flashcards...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Flashcards
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 text-center bg-gradient-card border-card-border">
          <div className="p-3 bg-accent/10 rounded-full w-fit mx-auto mb-4">
            <Brain className="h-6 w-6 text-accent" />
          </div>
          <h3 className="font-semibold text-card-foreground mb-2">AI-Powered</h3>
          <p className="text-sm text-muted-foreground">
            Advanced AI analyzes your notes and creates targeted questions
          </p>
        </Card>

        <Card className="p-6 text-center bg-gradient-card border-card-border">
          <div className="p-3 bg-primary/10 rounded-full w-fit mx-auto mb-4">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-semibold text-card-foreground mb-2">Quality Education</h3>
          <p className="text-sm text-muted-foreground">
            Supporting SDG 4 with accessible, effective learning tools
          </p>
        </Card>

        <Card className="p-6 text-center bg-gradient-card border-card-border">
          <div className="p-3 bg-success/10 rounded-full w-fit mx-auto mb-4">
            <Sparkles className="h-6 w-6 text-success" />
          </div>
          <h3 className="font-semibold text-card-foreground mb-2">Instant Results</h3>
          <p className="text-sm text-muted-foreground">
            Get personalized flashcards in seconds, ready for study
          </p>
        </Card>
      </div>
    </div>
  );
}