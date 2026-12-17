export type Language = "en" | "uz" | "ru";

export type Theme = "light" | "dark" | "system";

export type TestMode = "15" | "30" | "60" | "120" | "180" | "300" | "600" | "unlimited";

export type TextCategory =
  | "common-words"
  | "sentences"
  | "paragraphs"
  | "articles"
  | "programming"
  | "numbers"
  | "punctuation"
  | "mixed";

export type Difficulty = "beginner" | "easy" | "intermediate" | "advanced" | "professional";

export type TestStatus = "idle" | "active" | "completed" | "paused";

export type AchievementId =
  | "first-test"
  | "wpm-50"
  | "wpm-80"
  | "wpm-100"
  | "accuracy-95"
  | "tests-100"
  | "practice-1hour";

export type TestResult = {
  id: string;
  wpm: number;
  rawWpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  correctWords: number;
  incorrectWords: number;
  duration: number;
  consistency: number;
  category: TextCategory;
  difficulty: Difficulty;
  mode: TestMode;
  language: Language;
  date: string;
};

export type DailyChallengeState = {
  id: string;
  date: string;
  completed: boolean;
  bestWpm: number;
  bestAccuracy: number;
  targetWpm: number;
  targetAccuracy: number;
  reward: string;
};

export type LessonProgress = {
  lessonId: string;
  completed: boolean;
  bestWpm: number;
  bestAccuracy: number;
  attempts: number;
};

export type AchievementState = {
  id: AchievementId;
  unlocked: boolean;
  unlockedAt: string | null;
  progress: number;
  target: number;
};

export type AppState = {
  language: Language;
  theme: Theme;
  soundEnabled: boolean;
  fontSize: number;
  caretStyle: "block" | "bar" | "underline";
  textDisplay: "word" | "line" | "paragraph";
  testResults: TestResult[];
  records: {
    highestWpm: number;
    highestAccuracy: number;
    longestTest: number;
    bestDailyResult: number;
    totalPracticeTime: number;
    totalTests: number;
    totalWords: number;
  };
  dailyChallenge: DailyChallengeState | null;
  lessonProgress: Record<string, LessonProgress>;
  achievements: Record<AchievementId, AchievementState>;
  settingsVersion: number;
};

export type LanguageTranslations = Record<string, Record<Language, string>>;

export const DEFAULT_APP_STATE: AppState = {
  language: "en",
  theme: "system",
  soundEnabled: true,
  fontSize: 18,
  caretStyle: "block",
  textDisplay: "line",
  testResults: [],
  records: {
    highestWpm: 0,
    highestAccuracy: 0,
    longestTest: 0,
    bestDailyResult: 0,
    totalPracticeTime: 0,
    totalTests: 0,
    totalWords: 0,
  },
  dailyChallenge: null,
  lessonProgress: {},
  achievements: {
    "first-test": { id: "first-test", unlocked: false, unlockedAt: null, progress: 0, target: 1 },
    "wpm-50": { id: "wpm-50", unlocked: false, unlockedAt: null, progress: 0, target: 50 },
    "wpm-80": { id: "wpm-80", unlocked: false, unlockedAt: null, progress: 0, target: 80 },
    "wpm-100": { id: "wpm-100", unlocked: false, unlockedAt: null, progress: 0, target: 100 },
    "accuracy-95": { id: "accuracy-95", unlocked: false, unlockedAt: null, progress: 0, target: 95 },
    "tests-100": { id: "tests-100", unlocked: false, unlockedAt: null, progress: 0, target: 100 },
    "practice-1hour": { id: "practice-1hour", unlocked: false, unlockedAt: null, progress: 0, target: 3600 },
  },
  settingsVersion: 1,
};

export const TEST_MODES: Record<TestMode, { label: string; seconds: number }> = {
  "15": { label: "15s", seconds: 15 },
  "30": { label: "30s", seconds: 30 },
  "60": { label: "60s", seconds: 60 },
  "120": { label: "120s", seconds: 120 },
  "180": { label: "3 min", seconds: 180 },
  "300": { label: "5 min", seconds: 300 },
  "600": { label: "10 min", seconds: 600 },
  unlimited: { label: "Unlimited", seconds: 0 },
};

export const DIFFICULTIES: Record<Difficulty, { label: string; color: string }> = {
  beginner: { label: "Beginner", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
  easy: { label: "Easy", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400" },
  intermediate: { label: "Intermediate", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
  advanced: { label: "Advanced", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
  professional: { label: "Professional", color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
};

export const CATEGORIES: Record<TextCategory, { label: string; icon: string }> = {
  "common-words": { label: "Common Words", icon: "Type" },
  sentences: { label: "Sentences", icon: "Quote" },
  paragraphs: { label: "Paragraphs", icon: "FileText" },
  articles: { label: "Articles", icon: "Newspaper" },
  programming: { label: "Programming", icon: "Code" },
  numbers: { label: "Numbers", icon: "Hash" },
  punctuation: { label: "Punctuation", icon: "StopCircle" },
  mixed: { label: "Mixed", icon: "Shuffle" },
};
