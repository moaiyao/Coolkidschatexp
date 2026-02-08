import { Question } from "./types";

// Question bank organized by grade level
// Each day, 3 academic + 2 emotional questions are selected

const academicQuestions: Question[] = [
  // Grade 1-2 Math
  {
    id: "math-g2-1",
    category: "academic",
    subject: "math",
    type: "multiple_choice",
    story: "Emma went to the fruit stand. She bought 3 apples and 4 bananas.",
    prompt: "How many pieces of fruit did Emma buy in total?",
    options: [
      { id: "a", text: "5" },
      { id: "b", text: "7" },
      { id: "c", text: "6" },
      { id: "d", text: "8" },
    ],
    gradeLevel: 2,
  },
  {
    id: "math-g2-2",
    category: "academic",
    subject: "math",
    type: "multiple_choice",
    story: "There are 12 cookies on a plate. You and your two friends want to share them equally.",
    prompt: "How many cookies does each person get?",
    options: [
      { id: "a", text: "3" },
      { id: "b", text: "4" },
      { id: "c", text: "6" },
      { id: "d", text: "2" },
    ],
    gradeLevel: 2,
  },
  {
    id: "math-g2-3",
    category: "academic",
    subject: "math",
    type: "fill_blank",
    story: "A toy car costs 5 dollars. You have 20 dollars in your piggy bank.",
    prompt: "How many toy cars can you buy?",
    gradeLevel: 2,
  },
  // Grade 3-4 Math
  {
    id: "math-g3-1",
    category: "academic",
    subject: "math",
    type: "multiple_choice",
    story: "The school garden has 4 rows of tomato plants. Each row has 6 plants.",
    prompt: "How many tomato plants are there in total?",
    options: [
      { id: "a", text: "10" },
      { id: "b", text: "20" },
      { id: "c", text: "24" },
      { id: "d", text: "26" },
    ],
    gradeLevel: 3,
  },
  {
    id: "math-g3-2",
    category: "academic",
    subject: "math",
    type: "multiple_choice",
    story: "A recipe needs 3/4 cup of flour. You want to make double the recipe.",
    prompt: "How much flour do you need in total?",
    options: [
      { id: "a", text: "3/4 cup" },
      { id: "b", text: "1 cup" },
      { id: "c", text: "1 and 1/2 cups" },
      { id: "d", text: "2 cups" },
    ],
    gradeLevel: 4,
  },
  {
    id: "math-g4-1",
    category: "academic",
    subject: "math",
    type: "fill_blank",
    story: "Your family drove 156 miles on Saturday and 98 miles on Sunday during a road trip.",
    prompt: "How many miles did your family drive in total?",
    gradeLevel: 4,
  },
  // Grade 5-6 Math
  {
    id: "math-g5-1",
    category: "academic",
    subject: "math",
    type: "multiple_choice",
    story: "A store has a 25% off sale. A backpack originally costs $40.",
    prompt: "What is the sale price of the backpack?",
    options: [
      { id: "a", text: "$25" },
      { id: "b", text: "$30" },
      { id: "c", text: "$35" },
      { id: "d", text: "$15" },
    ],
    gradeLevel: 5,
  },
  {
    id: "math-g6-1",
    category: "academic",
    subject: "math",
    type: "fill_blank",
    story: "You are planning a pizza party. Each pizza has 8 slices and you expect 15 friends. Each person will eat about 3 slices.",
    prompt: "How many pizzas do you need to order (round up)?",
    gradeLevel: 6,
  },

  // Language Arts
  {
    id: "la-g2-1",
    category: "academic",
    subject: "language_arts",
    type: "open_response",
    story: "Imagine you found a tiny door at the bottom of a big tree in your backyard.",
    prompt: "What do you think is behind the door? Write 1-2 sentences.",
    gradeLevel: 2,
  },
  {
    id: "la-g2-2",
    category: "academic",
    subject: "language_arts",
    type: "multiple_choice",
    story: 'Read this sentence: "The cat sat on the ___ and looked out the window."',
    prompt: "Which word best fits in the blank?",
    options: [
      { id: "a", text: "mat" },
      { id: "b", text: "bat" },
      { id: "c", text: "hat" },
      { id: "d", text: "rat" },
    ],
    gradeLevel: 2,
  },
  {
    id: "la-g3-1",
    category: "academic",
    subject: "language_arts",
    type: "open_response",
    story: "Your best friend just moved to a new city and is feeling lonely.",
    prompt: "Write a short letter to cheer them up (2-3 sentences).",
    gradeLevel: 3,
  },
  {
    id: "la-g4-1",
    category: "academic",
    subject: "language_arts",
    type: "multiple_choice",
    story: '"The old house creaked and groaned in the wind, its shutters banging like restless hands."',
    prompt: "What literary device is used in this sentence?",
    options: [
      { id: "a", text: "Simile" },
      { id: "b", text: "Alliteration" },
      { id: "c", text: "Metaphor" },
      { id: "d", text: "Onomatopoeia" },
    ],
    gradeLevel: 4,
  },
  {
    id: "la-g5-1",
    category: "academic",
    subject: "language_arts",
    type: "open_response",
    story: "You just finished reading a book or watching a movie that you really liked.",
    prompt: "Describe your favorite character and explain why they stood out to you.",
    gradeLevel: 5,
  },

  // Geography
  {
    id: "geo-g2-1",
    category: "academic",
    subject: "geography",
    type: "multiple_choice",
    story: "Look at the world around you! Our planet has many different types of land and water.",
    prompt: "What is the largest ocean on Earth?",
    options: [
      { id: "a", text: "Atlantic Ocean" },
      { id: "b", text: "Indian Ocean" },
      { id: "c", text: "Pacific Ocean" },
      { id: "d", text: "Arctic Ocean" },
    ],
    gradeLevel: 2,
  },
  {
    id: "geo-g3-1",
    category: "academic",
    subject: "geography",
    type: "multiple_choice",
    story: "Different places on Earth have very different weather patterns throughout the year.",
    prompt: "Which continent is known for being the coldest?",
    options: [
      { id: "a", text: "Africa" },
      { id: "b", text: "Europe" },
      { id: "c", text: "Antarctica" },
      { id: "d", text: "Asia" },
    ],
    gradeLevel: 3,
  },
  {
    id: "geo-g4-1",
    category: "academic",
    subject: "geography",
    type: "fill_blank",
    story: "The Amazon Rainforest is one of the most important ecosystems on Earth. It is located in South America.",
    prompt: "Which country contains the largest part of the Amazon Rainforest?",
    gradeLevel: 4,
  },
  {
    id: "geo-g5-1",
    category: "academic",
    subject: "geography",
    type: "open_response",
    story: "If you could travel to any country in the world for a week...",
    prompt: "Where would you go and what would you want to see or learn about?",
    gradeLevel: 5,
  },

  // General Knowledge
  {
    id: "gk-g2-1",
    category: "academic",
    subject: "general_knowledge",
    type: "multiple_choice",
    story: "Animals are amazing! They come in all shapes and sizes and live in many different places.",
    prompt: "Which animal is known for carrying its home on its back?",
    options: [
      { id: "a", text: "Rabbit" },
      { id: "b", text: "Turtle" },
      { id: "c", text: "Fox" },
      { id: "d", text: "Owl" },
    ],
    gradeLevel: 2,
  },
  {
    id: "gk-g3-1",
    category: "academic",
    subject: "general_knowledge",
    type: "multiple_choice",
    story: "Plants need certain things to grow healthy and strong.",
    prompt: "Which of these do plants NOT need to grow?",
    options: [
      { id: "a", text: "Sunlight" },
      { id: "b", text: "Water" },
      { id: "c", text: "Darkness" },
      { id: "d", text: "Soil" },
    ],
    gradeLevel: 3,
  },
  {
    id: "gk-g4-1",
    category: "academic",
    subject: "general_knowledge",
    type: "fill_blank",
    story: "The water cycle is an important process. Water evaporates from oceans, forms clouds, and then falls back down.",
    prompt: "What is it called when water falls from clouds? (Hint: it starts with 'p')",
    gradeLevel: 4,
  },
  {
    id: "gk-g5-1",
    category: "academic",
    subject: "general_knowledge",
    type: "multiple_choice",
    story: "Our solar system has many fascinating objects orbiting the Sun.",
    prompt: "Which planet is known as the Red Planet?",
    options: [
      { id: "a", text: "Venus" },
      { id: "b", text: "Mars" },
      { id: "c", text: "Jupiter" },
      { id: "d", text: "Saturn" },
    ],
    gradeLevel: 5,
  },
  {
    id: "gk-g6-1",
    category: "academic",
    subject: "general_knowledge",
    type: "open_response",
    story: "Humans have invented many things that changed the world. Think about inventions from the last 200 years.",
    prompt: "What do you think is the most important invention and why?",
    gradeLevel: 6,
  },
];

const emotionalQuestions: Question[] = [
  {
    id: "emo-1",
    category: "emotional",
    type: "multiple_choice",
    prompt: "How did you feel at school today?",
    options: [
      { id: "great", text: "Great! I had a wonderful day" },
      { id: "good", text: "Pretty good" },
      { id: "okay", text: "It was okay" },
      { id: "tough", text: "It was a bit tough today" },
    ],
    gradeLevel: 0, // applies to all
  },
  {
    id: "emo-2",
    category: "emotional",
    type: "open_response",
    prompt: "What was the best part of your day?",
    gradeLevel: 0,
  },
  {
    id: "emo-3",
    category: "emotional",
    type: "multiple_choice",
    prompt: "Was anything a little hard today?",
    options: [
      { id: "no", text: "Nope, everything was fine!" },
      { id: "class", text: "Something in class was tricky" },
      { id: "friend", text: "Something with friends" },
      { id: "other", text: "Something else" },
    ],
    gradeLevel: 0,
  },
  {
    id: "emo-4",
    category: "emotional",
    type: "open_response",
    prompt: "If you could tell your family one thing about today, what would it be?",
    gradeLevel: 0,
  },
  {
    id: "emo-5",
    category: "emotional",
    type: "multiple_choice",
    prompt: "How much energy do you feel right now?",
    options: [
      { id: "high", text: "Super energetic!" },
      { id: "medium", text: "Normal energy" },
      { id: "low", text: "A little tired" },
      { id: "very_low", text: "Very tired" },
    ],
    gradeLevel: 0,
  },
  {
    id: "emo-6",
    category: "emotional",
    type: "multiple_choice",
    prompt: "Did you learn something new and interesting today?",
    options: [
      { id: "yes_excited", text: "Yes! And I want to learn more" },
      { id: "yes", text: "Yes, it was interesting" },
      { id: "maybe", text: "Maybe a little" },
      { id: "no", text: "Not really today" },
    ],
    gradeLevel: 0,
  },
  {
    id: "emo-7",
    category: "emotional",
    type: "open_response",
    prompt: "What are you looking forward to tomorrow?",
    gradeLevel: 0,
  },
  {
    id: "emo-8",
    category: "emotional",
    type: "multiple_choice",
    prompt: "Did you help someone or did someone help you today?",
    options: [
      { id: "helped", text: "I helped someone!" },
      { id: "was_helped", text: "Someone helped me" },
      { id: "both", text: "Both!" },
      { id: "neither", text: "Not today" },
    ],
    gradeLevel: 0,
  },
];

// Seeded random for daily consistency
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function dateSeed(date: string): number {
  let hash = 0;
  for (let i = 0; i < date.length; i++) {
    hash = (hash << 5) - hash + date.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getDailyQuestions(grade: number, date?: string): Question[] {
  const today = date || new Date().toISOString().split("T")[0];
  const rng = seededRandom(dateSeed(today + "-" + grade));

  // Filter academic questions appropriate for grade
  const gradeQuestions = academicQuestions.filter(
    (q) => Math.abs(q.gradeLevel - grade) <= 1
  );

  // Ensure diversity of subjects
  const bySubject = new Map<string, Question[]>();
  for (const q of gradeQuestions) {
    const subj = q.subject || "other";
    if (!bySubject.has(subj)) bySubject.set(subj, []);
    bySubject.get(subj)!.push(q);
  }

  const selectedAcademic: Question[] = [];
  const subjects = shuffle(Array.from(bySubject.keys()), rng);

  // Pick from different subjects first
  for (const subj of subjects) {
    if (selectedAcademic.length >= 3) break;
    const qs = shuffle(bySubject.get(subj)!, rng);
    selectedAcademic.push(qs[0]);
  }

  // If we don't have 3 yet, fill from remaining
  while (selectedAcademic.length < 3) {
    const remaining = gradeQuestions.filter(
      (q) => !selectedAcademic.includes(q)
    );
    if (remaining.length === 0) break;
    const shuffled = shuffle(remaining, rng);
    selectedAcademic.push(shuffled[0]);
  }

  // Select 2 emotional questions
  const selectedEmotional = shuffle(emotionalQuestions, rng).slice(0, 2);

  // Interleave: academic first, then emotional
  return [...selectedAcademic, ...selectedEmotional];
}
