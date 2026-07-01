export type QuestionType = 'translate_en' | 'translate_kn' | 'listening' | 'speaking' | 'grammar';

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string; // The question text or Kannada text
  audioText?: string; // Text to speak aloud (for listening exercises)
  options?: string[]; // For multiple choice
  correctAnswer: string; // The actual answer (for options it's the string itself)
  explanation: string; // Kannada explanation of grammar/vocab
  difficulty: number; // 1 to 10
  tags: string[]; // e.g., ['present-tense', 'greetings']
}

// A mock 90-day curriculum pool
export const curriculumPool: Question[] = [
  // Day 1-2: Basics
  {
    id: 'q1',
    type: 'translate_en',
    prompt: 'ನಮಸ್ಕಾರ',
    options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
    correctAnswer: 'Hello',
    explanation: '"Hello" ಎಂದರೆ ನಮಸ್ಕಾರ.',
    difficulty: 1,
    tags: ['greetings', 'basics']
  },
  {
    id: 'q2',
    type: 'translate_kn',
    prompt: 'How are you?',
    options: ['ನೀವು ಹೇಗಿದ್ದೀರಿ?', 'ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ', 'ನಿಮ್ಮ ಹೆಸರೇನು?', 'ಶುಭೋದಯ'],
    correctAnswer: 'ನೀವು ಹೇಗಿದ್ದೀರಿ?',
    explanation: '"How" ಎಂದರೆ ಹೇಗೆ, "are you" ಎಂದರೆ ಇದ್ದೀರಿ.',
    difficulty: 2,
    tags: ['greetings', 'basics']
  },
  {
    id: 'q3',
    type: 'translate_en',
    prompt: 'ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತೇನೆ',
    options: ['I go to school', 'I am going to school', 'I went to school', 'He goes to school'],
    correctAnswer: 'I go to school',
    explanation: 'ಇದು Simple Present Tense. "ಹೋಗುತ್ತೇನೆ" ಎಂದರೆ "go".',
    difficulty: 3,
    tags: ['present-tense', 'daily-routine']
  },
  {
    id: 'q4',
    type: 'grammar',
    prompt: 'I ___ a student. (ನಾನು ಒಬ್ಬ ವಿದ್ಯಾರ್ಥಿ)',
    options: ['is', 'am', 'are', 'was'],
    correctAnswer: 'am',
    explanation: '"I" ಜೊತೆಗೆ ಯಾವಾಗಲೂ "am" ಬಳಸಬೇಕು.',
    difficulty: 2,
    tags: ['grammar', 'verb-to-be']
  },
  {
    id: 'q5',
    type: 'listening',
    prompt: 'Listen and select the correct translation',
    audioText: 'Good morning',
    options: ['ಶುಭ ರಾತ್ರಿ', 'ಶುಭ ಮುಂಜಾನೆ', 'ಹೇಗಿದ್ದೀರಿ?', 'ನಮಸ್ಕಾರ'],
    correctAnswer: 'ಶುಭ ಮುಂಜಾನೆ',
    explanation: '"Good morning" ಎಂದರೆ "ಶುಭ ಮುಂಜಾನೆ". "Good night" ಎಂದರೆ "ಶುಭ ರಾತ್ರಿ".',
    difficulty: 1,
    tags: ['greetings', 'listening']
  },
  {
    id: 'q6',
    type: 'translate_en',
    prompt: 'ಅವಳು ಪುಸ್ತಕ ಓದುತ್ತಿದ್ದಾಳೆ',
    options: ['She read a book', 'She reads a book', 'She is reading a book', 'He is reading a book'],
    correctAnswer: 'She is reading a book',
    explanation: 'Present continuous tense ("-ತ್ತಿದ್ದಾಳೆ") ಬಳಸುವಾಗ verb ಗೆ "ing" ಸೇರಿಸಬೇಕು.',
    difficulty: 4,
    tags: ['present-continuous', 'grammar']
  },
  {
    id: 'q7',
    type: 'speaking',
    prompt: 'ಮನೆ', // Meaning in Kannada
    correctAnswer: 'This is my house', // Expected spoken phrase
    explanation: '"House" ಎಂದರೆ ಮನೆ. "This is my house" ಎಂದರೆ "ಇದು ನನ್ನ ಮನೆ".',
    difficulty: 2,
    tags: ['speaking', 'vocabulary', 'house']
  },
  {
    id: 'q8',
    type: 'speaking',
    prompt: 'ನನ್ನ ಬಳಿ ಪೆನ್ ಇದೆ', // Meaning in Kannada
    correctAnswer: 'I have a pen', // Expected spoken phrase
    explanation: '"Have" ಎಂದರೆ "ಬಳಿ ಇದೆ".',
    difficulty: 2,
    tags: ['speaking', 'grammar', 'have']
  },
  // ADDED FOR VARIETY
  {
    id: 'q9',
    type: 'translate_en',
    prompt: 'ನಾನು ನೀರು ಕುಡಿಯುತ್ತಿದ್ದೇನೆ',
    options: ['I drank water', 'I drink water', 'I am drinking water', 'He is drinking water'],
    correctAnswer: 'I am drinking water',
    explanation: 'Continuous action, so we use "am drinking".',
    difficulty: 3,
    tags: ['present-continuous', 'daily-routine']
  },
  {
    id: 'q10',
    type: 'translate_kn',
    prompt: 'Where are you going?',
    options: ['ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತಿದ್ದೀರಿ?', 'ನೀವು ಏನು ಮಾಡುತ್ತಿದ್ದೀರಿ?', 'ನೀವು ಎಲ್ಲಿ ಇದ್ದೀರಿ?', 'ಯಾರು ಹೋಗುತ್ತಿದ್ದಾರೆ?'],
    correctAnswer: 'ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತಿದ್ದೀರಿ?',
    explanation: '"Where" ಎಂದರೆ ಎಲ್ಲಿಗೆ, "are you going" ಎಂದರೆ ಹೋಗುತ್ತಿದ್ದೀರಿ.',
    difficulty: 2,
    tags: ['questions', 'directions']
  },
  {
    id: 'q11',
    type: 'grammar',
    prompt: 'She ___ a beautiful dress. (ಅವಳು ಸುಂದರವಾದ ಉಡುಪನ್ನು ಹೊಂದಿದ್ದಾಳೆ)',
    options: ['have', 'has', 'is', 'are'],
    correctAnswer: 'has',
    explanation: 'He/She/It ಜೊತೆಗೆ "has" ಬಳಸಬೇಕು.',
    difficulty: 3,
    tags: ['grammar', 'has/have']
  },
  {
    id: 'q12',
    type: 'listening',
    prompt: 'Listen and select the correct translation',
    audioText: 'What is your name?',
    options: ['ನಿನ್ನ ಹೆಸರೇನು?', 'ನನ್ನ ಹೆಸರು...', 'ನೀವು ಹೇಗಿದ್ದೀರಿ?', 'ಎಲ್ಲಿ ಹೋಗುತ್ತಿದ್ದೀರಿ?'],
    correctAnswer: 'ನಿನ್ನ ಹೆಸರೇನು?',
    explanation: '"What is your name?" ಎಂದರೆ "ನಿನ್ನ ಹೆಸರೇನು?".',
    difficulty: 1,
    tags: ['listening', 'basics']
  },
  {
    id: 'q13',
    type: 'speaking',
    prompt: 'ನಿಮ್ಮನ್ನು ಭೇಟಿಯಾಗಿದ್ದು ಸಂತೋಷ',
    correctAnswer: 'Nice to meet you',
    explanation: '"Nice to meet you" ಎಂದರೆ ಭೇಟಿಯಾಗಿದ್ದು ಸಂತೋಷ.',
    difficulty: 2,
    tags: ['speaking', 'greetings']
  },
  {
    id: 'q14',
    type: 'translate_en',
    prompt: 'ನಾವು ನಾಳೆ ಬರುತ್ತೇವೆ',
    options: ['We came yesterday', 'We will come tomorrow', 'They are coming', 'We go today'],
    correctAnswer: 'We will come tomorrow',
    explanation: 'Future tense ("ನಾಳೆ" = tomorrow, "ಬರುತ್ತೇವೆ" = will come).',
    difficulty: 4,
    tags: ['future-tense', 'time']
  },
  {
    id: 'q15',
    type: 'grammar',
    prompt: 'I ___ to the market yesterday. (ನಾನು ನಿನ್ನೆ ಮಾರುಕಟ್ಟೆಗೆ ಹೋದೆ)',
    options: ['go', 'goes', 'went', 'going'],
    correctAnswer: 'went',
    explanation: 'Past tense of "go" is "went" (ಹೋದೆ).',
    difficulty: 4,
    tags: ['past-tense', 'verbs']
  },
  {
    id: 'q16',
    type: 'speaking',
    prompt: 'ಇದು ತುಂಬಾ ದುಬಾರಿಯಾಗಿದೆ',
    correctAnswer: 'This is very expensive',
    explanation: '"Expensive" ಎಂದರೆ ದುಬಾರಿ.',
    difficulty: 3,
    tags: ['speaking', 'shopping']
  },
  {
    id: 'q17',
    type: 'listening',
    prompt: 'Listen and select the correct translation',
    audioText: 'I am hungry',
    options: ['ನನಗೆ ಹಸಿವಾಗಿದೆ', 'ನನಗೆ ಬಾಯಾರಿಕೆಯಾಗಿದೆ', 'ನನಗೆ ಸುಸ್ತಾಗಿದೆ', 'ನಾನು ಊಟ ಮಾಡುತ್ತಿದ್ದೇನೆ'],
    correctAnswer: 'ನನಗೆ ಹಸಿವಾಗಿದೆ',
    explanation: '"Hungry" ಎಂದರೆ ಹಸಿವು.',
    difficulty: 2,
    tags: ['listening', 'feelings']
  },
  {
    id: 'q18',
    type: 'translate_kn',
    prompt: 'Can you help me?',
    options: ['ನೀವು ನನಗೆ ಸಹಾಯ ಮಾಡುವಿರಾ?', 'ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಹುದೇ?', 'ನೀವು ಎಲ್ಲಿರುವಿರಿ?', 'ಇದು ಏನು?'],
    correctAnswer: 'ನೀವು ನನಗೆ ಸಹಾಯ ಮಾಡುವಿರಾ?',
    explanation: '"Can you help me" ಎಂದರೆ ಸಹಾಯ ಮಾಡುವಿರಾ ಎಂದು ಕೇಳುವುದು.',
    difficulty: 3,
    tags: ['questions', 'help']
  },
  {
    id: 'q19',
    type: 'translate_en',
    prompt: 'ಅವನು ನನ್ನ ಸಹೋದರ',
    options: ['He is my father', 'He is my brother', 'She is my sister', 'He is my friend'],
    correctAnswer: 'He is my brother',
    explanation: '"Brother" ಎಂದರೆ ಸಹೋದರ.',
    difficulty: 1,
    tags: ['family', 'basics']
  },
  {
    id: 'q20',
    type: 'grammar',
    prompt: 'They ___ playing football. (ಅವರು ಫುಟ್‌ಬಾಲ್ ಆಡುತ್ತಿದ್ದಾರೆ)',
    options: ['is', 'am', 'are', 'was'],
    correctAnswer: 'are',
    explanation: '"They" ಜೊತೆಗೆ plural "are" ಬಳಸಬೇಕು.',
    difficulty: 2,
    tags: ['grammar', 'verb-to-be']
  }
];

// Helper to get N random questions, strictly avoiding strictExcludeIds, and preferably avoiding softExcludeIds
export const getRandomQuestions = (count: number, strictExcludeIds: string[] = [], softExcludeIds: string[] = []): Question[] => {
  // First filter out strict exclusions
  let available = curriculumPool.filter(q => !strictExcludeIds.includes(q.id));
  
  // Try to find questions we haven't seen (not in softExcludeIds)
  const unseen = available.filter(q => !softExcludeIds.includes(q.id));
  
  let selected: Question[] = [];
  
  // If we have enough unseen, shuffle and take count
  if (unseen.length >= count) {
    selected = [...unseen].sort(() => 0.5 - Math.random()).slice(0, count);
  } else {
    // Take all unseen
    selected = [...unseen];
    // We need more, so take from the seen ones (that are not strictly excluded)
    const seen = available.filter(q => softExcludeIds.includes(q.id));
    const shuffledSeen = [...seen].sort(() => 0.5 - Math.random());
    selected = [...selected, ...shuffledSeen].slice(0, count);
    
    // Shuffle the final selection so unseen aren't always first
    selected.sort(() => 0.5 - Math.random());
  }
  
  return selected;
};
