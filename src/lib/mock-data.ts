import { ClassContext } from "./types";

// Mock classmate data for class context view
const mockClassmates = [
  { nickname: "Alex", completed: true },
  { nickname: "Bella", completed: true },
  { nickname: "Charlie", completed: false },
  { nickname: "Daisy", completed: true },
  { nickname: "Ethan", completed: false },
  { nickname: "Fiona", completed: true },
  { nickname: "George", completed: true },
  { nickname: "Hannah", completed: false },
  { nickname: "Isaac", completed: true },
  { nickname: "Jade", completed: true },
  { nickname: "Kevin", completed: false },
  { nickname: "Luna", completed: true },
  { nickname: "Max", completed: true },
  { nickname: "Nora", completed: false },
  { nickname: "Oliver", completed: true },
];

export function getMockClassContext(): ClassContext {
  // Randomize slightly each time but keep it consistent-ish
  const seed = new Date().getDate();
  const classmates = mockClassmates.map((c, i) => ({
    ...c,
    completed: (i + seed) % 3 !== 0, // roughly 2/3 completed
  }));

  const totalStudents = classmates.length;
  const completedToday = classmates.filter((c) => c.completed).length;

  return {
    totalStudents,
    completedToday,
    classmates,
    answerDistribution: [
      {
        questionIndex: 0,
        summary: `Most students found this question interesting. ${Math.floor(completedToday * 0.7)} out of ${completedToday} gave similar answers.`,
      },
      {
        questionIndex: 1,
        summary: `This question had a wide variety of answers! Everyone thought about it differently.`,
      },
      {
        questionIndex: 2,
        summary: `About half the class found this one a bit tricky, while the other half breezed through it.`,
      },
      {
        questionIndex: 3,
        summary: `Most students shared something positive about their day.`,
      },
      {
        questionIndex: 4,
        summary: `Everyone had different perspectives on this one - that's what makes a class special!`,
      },
    ],
  };
}

// Avatar emoji options for child profiles
export const avatarEmojis = [
  "🦊", "🐱", "🐶", "🐰", "🦁", "🐼", "🐨", "🦄",
  "🐸", "🦋", "🐢", "🐙", "🦖", "🐳", "🦜", "🐝",
];
