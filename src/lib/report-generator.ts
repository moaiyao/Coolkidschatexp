import {
  DailyEntry,
  DailyReport,
  EmotionalState,
  LearningObservation,
  Question,
  StudentResponse,
} from "./types";
import { generateId } from "./storage";
import { getDailyQuestions } from "./questions";

// Rule-based report generation

function inferEmotionalState(
  responses: StudentResponse[],
  questions: Question[]
): { state: EmotionalState; summary: string } {
  let positiveSignals = 0;
  let negativeSignals = 0;
  let lowEnergySignals = 0;

  for (const resp of responses) {
    const q = questions.find((qu) => qu.id === resp.questionId);
    if (!q || q.category !== "emotional") continue;

    const answer = resp.answer.toLowerCase();

    // Analyze mood question
    if (q.id === "emo-1") {
      if (answer === "great" || answer === "good") positiveSignals += 2;
      else if (answer === "okay") positiveSignals += 1;
      else if (answer === "tough") negativeSignals += 2;
    }

    // Analyze difficulty question
    if (q.id === "emo-3") {
      if (answer === "no") positiveSignals += 1;
      else negativeSignals += 1;
    }

    // Analyze energy question
    if (q.id === "emo-5") {
      if (answer === "high" || answer === "medium") positiveSignals += 1;
      else lowEnergySignals += 2;
    }

    // Analyze learning interest
    if (q.id === "emo-6") {
      if (answer === "yes_excited" || answer === "yes") positiveSignals += 1;
      else if (answer === "no") negativeSignals += 1;
    }

    // Open responses - check for positive/negative keywords
    if (q.type === "open_response" && resp.answer.length > 0) {
      const positiveWords = ["fun", "happy", "great", "love", "best", "awesome", "good", "friend", "play", "excited", "cool"];
      const negativeWords = ["sad", "hard", "difficult", "boring", "lonely", "tired", "scared", "worried", "bad", "upset"];

      for (const word of positiveWords) {
        if (answer.includes(word)) positiveSignals += 1;
      }
      for (const word of negativeWords) {
        if (answer.includes(word)) negativeSignals += 1;
      }
    }
  }

  if (lowEnergySignals >= 2) {
    return {
      state: "low_energy",
      summary:
        "Your child seemed a bit tired today. It might have been a long day at school. A calm evening and early bedtime could help them recharge.",
    };
  }

  if (negativeSignals > positiveSignals) {
    return {
      state: "neutral",
      summary:
        "Today had some ups and downs for your child. This is perfectly normal! They may have encountered some challenges but are working through them.",
    };
  }

  if (positiveSignals >= 3) {
    return {
      state: "positive",
      summary:
        "Your child had a great day! They showed enthusiasm and positive energy. Keep up the supportive environment at home.",
    };
  }

  return {
    state: "neutral",
    summary:
      "Your child had a steady day today. They engaged with their questions and seemed generally comfortable. A simple check-in about their day could be nice.",
  };
}

function inferLearningObservations(
  responses: StudentResponse[],
  questions: Question[]
): LearningObservation[] {
  const observations: LearningObservation[] = [];
  const subjectLabels: Record<string, string> = {
    math: "Math",
    language_arts: "Language Arts",
    geography: "Geography",
    general_knowledge: "General Knowledge",
  };

  for (const resp of responses) {
    const q = questions.find((qu) => qu.id === resp.questionId);
    if (!q || q.category !== "academic" || !q.subject) continue;

    const subjectName = subjectLabels[q.subject] || q.subject;
    const hasAnswer = resp.answer && resp.answer.trim().length > 0;

    if (q.type === "multiple_choice") {
      // Check if correct answer was given (simplified)
      const correctAnswers: Record<string, string> = {
        "math-g2-1": "b",
        "math-g2-2": "b",
        "math-g3-1": "c",
        "math-g3-2": "c",
        "math-g5-1": "b",
        "la-g2-2": "a",
        "la-g4-1": "a",
        "geo-g2-1": "c",
        "geo-g3-1": "c",
        "gk-g2-1": "b",
        "gk-g3-1": "c",
        "gk-g5-1": "b",
      };

      const correct = correctAnswers[q.id];
      if (correct) {
        if (resp.answer === correct) {
          observations.push({
            subject: subjectName,
            observation: `Showed good understanding in ${subjectName.toLowerCase()} today.`,
            smooth: true,
          });
        } else {
          observations.push({
            subject: subjectName,
            observation: `The ${subjectName.toLowerCase()} question involved some new concepts. This is a great area to explore together.`,
            smooth: false,
          });
        }
      } else {
        observations.push({
          subject: subjectName,
          observation: `Engaged with a ${subjectName.toLowerCase()} question today.`,
          smooth: true,
        });
      }
    } else if (q.type === "fill_blank") {
      if (hasAnswer) {
        observations.push({
          subject: subjectName,
          observation: `Worked through a ${subjectName.toLowerCase()} problem that required independent thinking.`,
          smooth: true,
        });
      } else {
        observations.push({
          subject: subjectName,
          observation: `Found a ${subjectName.toLowerCase()} problem challenging. Practicing similar problems at home could help build confidence.`,
          smooth: false,
        });
      }
    } else if (q.type === "open_response") {
      if (hasAnswer && resp.answer.trim().length > 10) {
        observations.push({
          subject: subjectName,
          observation: `Expressed themselves well in ${subjectName.toLowerCase()}, showing creativity and thought.`,
          smooth: true,
        });
      } else if (hasAnswer) {
        observations.push({
          subject: subjectName,
          observation: `Gave a brief response in ${subjectName.toLowerCase()}. Encouraging more detailed answers could strengthen communication skills.`,
          smooth: false,
        });
      }
    }
  }

  return observations;
}

function generateSuggestions(
  emotionalState: EmotionalState,
  observations: LearningObservation[],
  responses: StudentResponse[],
  questions: Question[]
): string[] {
  const suggestions: string[] = [];

  // Emotional suggestions
  if (emotionalState === "low_energy") {
    suggestions.push(
      "Consider a relaxing activity tonight, like reading together or a short walk. Rest can make a big difference!"
    );
  }

  if (emotionalState === "neutral") {
    suggestions.push(
      "Try asking your child an open-ended question about their day, like 'What made you smile today?' This can open up meaningful conversations."
    );
  }

  // Learning suggestions based on friction areas
  const frictionAreas = observations.filter((o) => !o.smooth);
  if (frictionAreas.length > 0) {
    const area = frictionAreas[0];
    if (area.subject === "Math") {
      suggestions.push(
        "You could practice math together using real-life situations, like counting items at the grocery store or measuring ingredients while cooking."
      );
    } else if (area.subject === "Language Arts") {
      suggestions.push(
        "Reading a short story together before bed and asking your child to retell it in their own words is a great way to build language skills."
      );
    } else if (area.subject === "Geography") {
      suggestions.push(
        "Looking at a map or globe together and finding places from today's questions can make geography fun and memorable."
      );
    } else {
      suggestions.push(
        "Ask your child to explain what they learned today in their own words. Teaching back is one of the best ways to reinforce understanding."
      );
    }
  }

  // Check emotional responses for specific suggestions
  for (const resp of responses) {
    const q = questions.find((qu) => qu.id === resp.questionId);
    if (!q) continue;

    if (q.id === "emo-3" && resp.answer === "friend") {
      suggestions.push(
        "Your child mentioned something about friends today. A gentle check-in about friendships can show them you care and are there to support them."
      );
    }

    if (q.id === "emo-6" && (resp.answer === "yes_excited" || resp.answer === "yes")) {
      suggestions.push(
        "Your child showed curiosity about something new today! Ask them what they found interesting and explore it together."
      );
    }
  }

  // Positive reinforcement
  if (emotionalState === "positive" && suggestions.length === 0) {
    suggestions.push(
      "Your child had a great day! You might celebrate by letting them choose a fun family activity tonight."
    );
  }

  return suggestions.slice(0, 2);
}

export function generateDailyReport(
  entry: DailyEntry,
  childNickname: string,
  grade: number
): DailyReport {
  const questions = getDailyQuestions(grade, entry.date);
  const { state, summary } = inferEmotionalState(entry.responses, questions);
  const observations = inferLearningObservations(entry.responses, questions);
  const suggestions = generateSuggestions(
    state,
    observations,
    entry.responses,
    questions
  );

  return {
    id: generateId(),
    childId: entry.childId,
    childNickname,
    date: entry.date,
    emotionalState: state,
    emotionalSummary: summary,
    learningObservations: observations,
    suggestions:
      suggestions.length > 0
        ? suggestions
        : [
            "Spend a few minutes talking about the day. Even small conversations build connection and trust.",
          ],
    generatedAt: Date.now(),
  };
}
