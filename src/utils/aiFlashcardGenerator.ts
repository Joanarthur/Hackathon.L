// Simulated AI flashcard generation
// In a real app, this would call Hugging Face API or similar

export interface FlashcardData {
  question: string;
  answer: string;
}

// Sample educational content for different subjects
const sampleFlashcards: Record<string, FlashcardData[]> = {
  science: [
    {
      question: "What is photosynthesis?",
      answer: "The process by which plants use sunlight, water, and carbon dioxide to create oxygen and energy in the form of sugar."
    },
    {
      question: "What are the main components needed for photosynthesis?",
      answer: "Sunlight, water (H2O), carbon dioxide (CO2), and chlorophyll in plant cells."
    },
    {
      question: "Where does photosynthesis occur in plants?",
      answer: "In the chloroplasts of plant cells, primarily in the leaves."
    }
  ],
  history: [
    {
      question: "When did World War II end?",
      answer: "World War II ended in 1945, with Germany surrendering in May and Japan in August."
    },
    {
      question: "What was the Marshall Plan?",
      answer: "A U.S. program providing economic aid to Western Europe after WWII to help rebuild their economies."
    }
  ],
  math: [
    {
      question: "What is the Pythagorean theorem?",
      answer: "In a right triangle, the square of the hypotenuse equals the sum of squares of the other two sides: a² + b² = c²"
    },
    {
      question: "What is the quadratic formula?",
      answer: "x = (-b ± √(b² - 4ac)) / 2a, used to solve quadratic equations of the form ax² + bx + c = 0"
    }
  ]
};

export function generateFlashcards(notes: string): Promise<FlashcardData[]> {
  return new Promise((resolve) => {
    // Simulate API delay
    setTimeout(() => {
      // Simple keyword detection to determine subject
      const lowerNotes = notes.toLowerCase();
      let flashcards: FlashcardData[] = [];

      if (lowerNotes.includes('photosynthesis') || lowerNotes.includes('plant') || lowerNotes.includes('chlorophyll')) {
        flashcards = sampleFlashcards.science;
      } else if (lowerNotes.includes('war') || lowerNotes.includes('history') || lowerNotes.includes('marshall')) {
        flashcards = sampleFlashcards.history;
      } else if (lowerNotes.includes('theorem') || lowerNotes.includes('equation') || lowerNotes.includes('formula')) {
        flashcards = sampleFlashcards.math;
      } else {
        // Generate general flashcards based on note content
        flashcards = generateGeneralFlashcards(notes);
      }

      resolve(flashcards);
    }, 2000); // 2 second delay to simulate AI processing
  });
}

function generateGeneralFlashcards(notes: string): FlashcardData[] {
  // Simple flashcard generation based on note structure
  const sentences = notes.split('.').filter(s => s.trim().length > 20);
  const flashcards: FlashcardData[] = [];

  // Generate questions from key sentences
  sentences.slice(0, 5).forEach((sentence, index) => {
    const trimmed = sentence.trim();
    if (trimmed.length > 30) {
      // Create question by replacing key terms
      const words = trimmed.split(' ');
      if (words.length > 5) {
        const keyWordIndex = Math.floor(words.length / 2);
        const keyWord = words[keyWordIndex];
        const question = trimmed.replace(keyWord, '____');
        
        flashcards.push({
          question: `Fill in the blank: ${question}?`,
          answer: `The missing word is: ${keyWord}`
        });
      }
    }
  });

  // Ensure we have at least 3 flashcards
  if (flashcards.length === 0) {
    flashcards.push(
      {
        question: "What is the main topic of your study notes?",
        answer: "Based on your notes, this covers the key concepts you've studied."
      },
      {
        question: "What are the key points mentioned in your notes?",
        answer: "Review the main ideas and supporting details from your study material."
      },
      {
        question: "How can you apply this knowledge?",
        answer: "Consider practical applications and connections to other topics you've learned."
      }
    );
  }

  return flashcards;
}