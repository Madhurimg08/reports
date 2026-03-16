export interface Chapter {
   id: string;
   name: string;
   ebookTitle: string;
   completionPercent: number;
   hoursSpent: number;
   learningResourceUsage?: string;
   assessmentUsage?: string;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  chapters: Chapter[];
}

export interface Student {
  name: string;
  class: string;
  rollNumber: string;
  subjects: Subject[];
}

export const studentData: Student = {
  name: "Aarav Sharma",
  class: "III",
  rollNumber: "2024-III-017",
  subjects: [
    {
      id: "english",
      name: "English",
      color: "hsl(220, 70%, 55%)",
      chapters: [
        { id: "eng-1", name: "The Magic Garden", ebookTitle: "Magic Garden Stories", completionPercent: 100, hoursSpent: 3.5, learningResourceUsage: "12 hours", assessmentUsage: "3 hours" },
         { id: "eng-2", name: "My Best Friend", ebookTitle: "Friendship Tales", completionPercent: 85, hoursSpent: 2.8, learningResourceUsage: "9 hours", assessmentUsage: "2 hours" },
         { id: "eng-3", name: "The Little Train", ebookTitle: "Adventures on Rails", completionPercent: 60, hoursSpent: 1.9, learningResourceUsage: "6 hours", assessmentUsage: "1 hour" },
         { id: "eng-4", name: "A Rainy Day", ebookTitle: "Weather Wonders", completionPercent: 40, hoursSpent: 1.2, learningResourceUsage: "4 hours", assessmentUsage: "1 hour" },
         { id: "eng-5", name: "The Clever Fox", ebookTitle: "Animal Fables", completionPercent: 10, hoursSpent: 0.4, learningResourceUsage: "1 hour", assessmentUsage: "0 hours" },
      ],
    },
    {
      id: "evs",
      name: "EVS",
      color: "hsl(145, 60%, 42%)",
      chapters: [
        { id: "evs-1", name: "My Family", ebookTitle: "Family & Community", completionPercent: 100, hoursSpent: 2.5, learningResourceUsage: "10 hours", assessmentUsage: "3 hours" },
         { id: "evs-2", name: "Plants Around Us", ebookTitle: "Green World Explorer", completionPercent: 90, hoursSpent: 3.1, learningResourceUsage: "8 hours", assessmentUsage: "2 hours" },
         { id: "evs-3", name: "Water & Air", ebookTitle: "Elements of Nature", completionPercent: 75, hoursSpent: 2.2, learningResourceUsage: "7 hours", assessmentUsage: "2 hours" },
         { id: "evs-4", name: "Animals & Birds", ebookTitle: "Wildlife Wonders", completionPercent: 55, hoursSpent: 1.8, learningResourceUsage: "5 hours", assessmentUsage: "1 hour" },
         { id: "evs-5", name: "Our Earth", ebookTitle: "Planet Earth Guide", completionPercent: 20, hoursSpent: 0.7, learningResourceUsage: "2 hours", assessmentUsage: "0 hours" },
      ],
    },
    {
      id: "mathematics",
      name: "Mathematics",
      color: "hsl(35, 85%, 52%)",
      chapters: [
        { id: "math-1", name: "Numbers up to 1000", ebookTitle: "Number Fun 1000", completionPercent: 100, hoursSpent: 4.0, learningResourceUsage: "15 hours", assessmentUsage: "4 hours" },
         { id: "math-2", name: "Addition & Subtraction", ebookTitle: "Add & Subtract Master", completionPercent: 95, hoursSpent: 3.5, learningResourceUsage: "11 hours", assessmentUsage: "3 hours" },
         { id: "math-3", name: "Multiplication", ebookTitle: "Times Table Adventures", completionPercent: 70, hoursSpent: 2.8, learningResourceUsage: "8 hours", assessmentUsage: "2 hours" },
         { id: "math-4", name: "Division", ebookTitle: "Division Made Easy", completionPercent: 45, hoursSpent: 1.5, learningResourceUsage: "5 hours", assessmentUsage: "1 hour" },
         { id: "math-5", name: "Shapes & Patterns", ebookTitle: "Geometry for Kids", completionPercent: 30, hoursSpent: 1.0, learningResourceUsage: "3 hours", assessmentUsage: "1 hour" },
         { id: "math-6", name: "Measurement", ebookTitle: "Measure It All", completionPercent: 0, hoursSpent: 0.0, learningResourceUsage: "0 hours", assessmentUsage: "0 hours" },
      ],
    },
    {
      id: "computer-science",
      name: "Computer Science",
      color: "hsl(280, 60%, 55%)",
      chapters: [
        { id: "cs-1", name: "Parts of Computer", ebookTitle: "Know Your Computer", completionPercent: 100, hoursSpent: 2.0, learningResourceUsage: "8 hours", assessmentUsage: "2 hours" },
         { id: "cs-2", name: "Using a Keyboard", ebookTitle: "Keyboard Skills", completionPercent: 80, hoursSpent: 2.5, learningResourceUsage: "7 hours", assessmentUsage: "2 hours" },
         { id: "cs-3", name: "Introduction to Paint", ebookTitle: "Digital Art Basics", completionPercent: 50, hoursSpent: 1.8, learningResourceUsage: "4 hours", assessmentUsage: "1 hour" },
         { id: "cs-4", name: "Fun with Scratch", ebookTitle: "Scratch Jr Guide", completionPercent: 15, hoursSpent: 0.6, learningResourceUsage: "1 hour", assessmentUsage: "0 hours" },
      ],
    },
  ],
};

// Helper functions
export function getSubjectCompletion(subject: Subject): number {
  if (subject.chapters.length === 0) return 0;
  return Math.round(
    subject.chapters.reduce((sum, ch) => sum + ch.completionPercent, 0) / subject.chapters.length
  );
}

export function getSubjectHours(subject: Subject): number {
  return parseFloat(subject.chapters.reduce((sum, ch) => sum + ch.hoursSpent, 0).toFixed(1));
}

export function getOverallCompletion(student: Student): number {
  const allChapters = student.subjects.flatMap((s) => s.chapters);
  if (allChapters.length === 0) return 0;
  return Math.round(
    allChapters.reduce((sum, ch) => sum + ch.completionPercent, 0) / allChapters.length
  );
}

export function getTotalHours(student: Student): number {
  return parseFloat(
    student.subjects
      .flatMap((s) => s.chapters)
      .reduce((sum, ch) => sum + ch.hoursSpent, 0)
      .toFixed(1)
  );
}

export function getCompletedEbooks(student: Student): { completed: number; total: number } {
  const allChapters = student.subjects.flatMap((s) => s.chapters);
  return {
    completed: allChapters.filter((ch) => ch.completionPercent === 100).length,
    total: allChapters.length,
  };
}
