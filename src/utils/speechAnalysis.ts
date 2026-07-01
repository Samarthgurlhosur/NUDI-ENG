export type WordStatus = 'correct' | 'incorrect' | 'missing' | 'extra';

export interface WordAnalysis {
  word: string;
  status: WordStatus;
}

export interface SpeechAnalysisResult {
  accuracy: number;
  fluency: number;
  grammar: number;
  overallScore: number;
  wordAnalysis: WordAnalysis[];
  feedback: string;
  kannadaExplanation: string;
}

const normalize = (text: string) => {
  return text
    .toLowerCase()
    .replace(/[.,?!;:"]/g, '')
    .trim();
};

export const analyzeSpeech = (expected: string, spoken: string): SpeechAnalysisResult => {
  const expectedWords = normalize(expected).split(/\s+/).filter(w => w.length > 0);
  const spokenWords = normalize(spoken).split(/\s+/).filter(w => w.length > 0);

  let correctCount = 0;
  const wordAnalysis: WordAnalysis[] = [];
  
  // A simple greedy algorithm to match spoken words to expected words
  let spokenIdx = 0;
  
  for (let i = 0; i < expectedWords.length; i++) {
    const expectedWord = expectedWords[i];
    
    // Look ahead in spoken words to find a match (allowing for some extra/skipped words)
    let foundMatchIdx = -1;
    for (let j = spokenIdx; j < Math.min(spokenWords.length, spokenIdx + 3); j++) {
      if (spokenWords[j] === expectedWord) {
        foundMatchIdx = j;
        break;
      }
    }

    if (foundMatchIdx !== -1) {
      // Mark any skipped words as 'extra'
      for (let j = spokenIdx; j < foundMatchIdx; j++) {
        wordAnalysis.push({ word: spokenWords[j], status: 'extra' });
      }
      wordAnalysis.push({ word: expectedWord, status: 'correct' });
      correctCount++;
      spokenIdx = foundMatchIdx + 1;
    } else {
      // If we didn't find the expected word, check if the current spoken word is close (mispronounced)
      if (spokenIdx < spokenWords.length) {
        // Just mark the expected word as missing, and we'll deal with the spoken word next
        wordAnalysis.push({ word: expectedWord, status: 'missing' });
      } else {
        wordAnalysis.push({ word: expectedWord, status: 'missing' });
      }
    }
  }

  // Any remaining spoken words are extra
  for (let j = spokenIdx; j < spokenWords.length; j++) {
    wordAnalysis.push({ word: spokenWords[j], status: 'extra' });
  }

  // Calculate scores
  const totalWords = Math.max(expectedWords.length, spokenWords.length);
  const accuracy = Math.round((correctCount / expectedWords.length) * 100);
  
  // Penalize fluency for too many extra or missing words
  const extraWordsCount = wordAnalysis.filter(w => w.status === 'extra').length;
  const missingWordsCount = wordAnalysis.filter(w => w.status === 'missing').length;
  
  const fluency = Math.max(0, 100 - (extraWordsCount * 10) - (missingWordsCount * 5));
  
  // Grammar score (mock based on exact correctness of key structural words, here just tied to accuracy)
  const grammar = accuracy > 80 ? 100 : accuracy + 10;
  
  const overallScore = Math.round((accuracy * 0.5) + (fluency * 0.3) + (grammar * 0.2));

  // Generate feedback
  let feedback = '';
  let kannadaExplanation = '';

  if (accuracy === 100) {
    feedback = 'Perfect pronunciation!';
    kannadaExplanation = 'ಅತ್ಯುತ್ತಮ! ನೀವು ಸರಿಯಾಗಿ ಉಚ್ಚರಿಸಿದ್ದೀರಿ.';
  } else if (missingWordsCount > 0) {
    const missingExample = wordAnalysis.find(w => w.status === 'missing')?.word;
    feedback = `You missed the word '${missingExample}'.`;
    kannadaExplanation = `ನೀವು '${missingExample}' ಪದವನ್ನು ಬಿಟ್ಟಿದ್ದೀರಿ. ದಯವಿಟ್ಟು ವಾಕ್ಯವನ್ನು ಪೂರ್ಣವಾಗಿ ಹೇಳಿ.`;
  } else if (extraWordsCount > 0) {
    feedback = `You added extra words. Try to read exactly what is shown.`;
    kannadaExplanation = `ನೀವು ಹೆಚ್ಚಿನ ಪದಗಳನ್ನು ಸೇರಿಸಿದ್ದೀರಿ. ವಾಕ್ಯದಲ್ಲಿರುವಷ್ಟೇ ಪದಗಳನ್ನು ಹೇಳಿ.`;
  } else {
    feedback = `Good try, but check your pronunciation.`;
    kannadaExplanation = `ಉತ್ತಮ ಪ್ರಯತ್ನ! ಕೆಲವು ಪದಗಳ ಉಚ್ಚಾರಣೆಯನ್ನು ಸರಿಪಡಿಸಿಕೊಳ್ಳಿ.`;
  }

  return {
    accuracy,
    fluency,
    grammar,
    overallScore,
    wordAnalysis,
    feedback,
    kannadaExplanation
  };
};
