import { useState } from "react";
import { StudyNotesInput } from "@/components/StudyNotesInput";
import { FlashcardDeck } from "@/components/FlashcardDeck";
import { generateFlashcards, FlashcardData } from "@/utils/aiFlashcardGenerator";
import { useToast } from "@/hooks/use-toast";

type AppState = 'input' | 'generating' | 'studying';

const Index = () => {
  const [appState, setAppState] = useState<AppState>('input');
  const [flashcards, setFlashcards] = useState<FlashcardData[]>([]);
  const { toast } = useToast();

  const handleGenerateFlashcards = async (notes: string) => {
    setAppState('generating');
    
    try {
      const generatedFlashcards = await generateFlashcards(notes);
      setFlashcards(generatedFlashcards);
      setAppState('studying');
      
      toast({
        title: "Flashcards generated!",
        description: `Created ${generatedFlashcards.length} flashcards from your notes.`,
      });
    } catch (error) {
      console.error('Error generating flashcards:', error);
      setAppState('input');
      
      toast({
        title: "Generation failed",
        description: "Sorry, there was an error generating your flashcards. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleBackToInput = () => {
    setAppState('input');
    setFlashcards([]);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {appState === 'input' && (
          <StudyNotesInput 
            onGenerateFlashcards={handleGenerateFlashcards}
            isGenerating={false}
          />
        )}
        
        {appState === 'generating' && (
          <StudyNotesInput 
            onGenerateFlashcards={handleGenerateFlashcards}
            isGenerating={true}
          />
        )}
        
        {appState === 'studying' && (
          <FlashcardDeck 
            flashcards={flashcards}
            onBackToInput={handleBackToInput}
          />
        )}
      </div>
      
      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            Supporting <span className="font-semibold text-primary">SDG 4 - Quality Education</span> through AI-powered learning tools
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Empowering students with personalized, accessible education technology
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;