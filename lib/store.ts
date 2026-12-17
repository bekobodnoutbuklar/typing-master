import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AppState,
  TestResult,
  Language,
  Theme,
  TestMode,
  TextCategory,
  Difficulty,
  AchievementId,
  LessonProgress,
  DailyChallengeState,
} from "@/lib/types";
import { DEFAULT_APP_STATE } from "@/lib/types";

const STORAGE_KEY = "typing_master_v1";

function validateState(state: unknown): AppState {
  if (!state || typeof state !== "object") return { ...DEFAULT_APP_STATE };
  const s = state as Partial<AppState>;
  return {
    language: ["en", "uz", "ru"].includes(s.language as string) ? (s.language as Language) : DEFAULT_APP_STATE.language,
    theme: ["light", "dark", "system"].includes(s.theme as string) ? (s.theme as Theme) : DEFAULT_APP_STATE.theme,
    soundEnabled: typeof s.soundEnabled === "boolean" ? s.soundEnabled : DEFAULT_APP_STATE.soundEnabled,
    fontSize: typeof s.fontSize === "number" && s.fontSize > 0 ? s.fontSize : DEFAULT_APP_STATE.fontSize,
    caretStyle: ["block", "bar", "underline"].includes(s.caretStyle as string) ? (s.caretStyle as "block" | "bar" | "underline") : DEFAULT_APP_STATE.caretStyle,
    textDisplay: ["word", "line", "paragraph"].includes(s.textDisplay as string) ? (s.textDisplay as "word" | "line" | "paragraph") : DEFAULT_APP_STATE.textDisplay,
    testResults: Array.isArray(s.testResults) ? s.testResults : DEFAULT_APP_STATE.testResults,
    records: s.records || DEFAULT_APP_STATE.records,
    dailyChallenge: s.dailyChallenge || DEFAULT_APP_STATE.dailyChallenge,
    lessonProgress: s.lessonProgress || DEFAULT_APP_STATE.lessonProgress,
    achievements: s.achievements || DEFAULT_APP_STATE.achievements,
    settingsVersion: s.settingsVersion || DEFAULT_APP_STATE.settingsVersion,
  };
}

export const useAppStore = create<AppState & {
  addTestResult: (result: Omit<TestResult, "id" | "date">) => void;
  updateRecords: () => void;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: Theme) => void;
  toggleSound: () => void;
  setFontSize: (size: number) => void;
  setCaretStyle: (style: "block" | "bar" | "underline") => void;
  setTextDisplay: (display: "word" | "line" | "paragraph") => void;
  clearAllData: () => void;
  clearResults: () => void;
  updateDailyChallenge: (challenge: DailyChallengeState) => void;
  markLessonComplete: (lessonId: string, wpm: number, accuracy: number) => void;
  checkAchievements: () => void;
}>()(
  persist(
    (set, get) => ({
      ...DEFAULT_APP_STATE,

      addTestResult: (result) => {
        const state = get();
        const newResult: TestResult = {
          ...result,
          id: crypto.randomUUID?.() ?? Math.random().toString(36).slice(2),
          date: new Date().toISOString(),
        };
        const results = [newResult, ...state.testResults].slice(0, 1000);
        set({ testResults: results });
        get().updateRecords();
        get().checkAchievements();
      },

      updateRecords: () => {
        const state = get();
        const results = state.testResults;
        if (results.length === 0) {
          set({
            records: {
              highestWpm: 0,
              highestAccuracy: 0,
              longestTest: 0,
              bestDailyResult: state.records.bestDailyResult,
              totalPracticeTime: 0,
              totalTests: 0,
              totalWords: 0,
            },
          });
          return;
        }

        const highestWpm = Math.max(...results.map((r) => r.wpm));
        const highestAccuracy = Math.max(...results.map((r) => r.accuracy));
        const longestTest = Math.max(...results.map((r) => r.duration));
        const totalTests = results.length;
        const totalWords = results.reduce((sum, r) => sum + r.correctWords, 0);
        const totalPracticeTime = results.reduce((sum, r) => sum + r.duration, 0);

        let bestDailyResult = state.records.bestDailyResult;
        const today = new Date().toDateString();
        const todayResults = results.filter((r) => new Date(r.date).toDateString() === today);
        if (todayResults.length > 0) {
          const todayBestWpm = Math.max(...todayResults.map((r) => r.wpm));
          bestDailyResult = Math.max(bestDailyResult, todayBestWpm);
        }

        set({
          records: {
            highestWpm,
            highestAccuracy,
            longestTest,
            bestDailyResult,
            totalPracticeTime,
            totalTests,
            totalWords,
          },
        });
      },

      setLanguage: (lang) => set({ language: lang }),
      setTheme: (theme) => set({ theme }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      setFontSize: (size) => set({ fontSize: Math.max(12, Math.min(32, size)) }),
      setCaretStyle: (style) => set({ caretStyle: style }),
      setTextDisplay: (display) => set({ textDisplay: display }),

      clearAllData: () => {
        set({ ...DEFAULT_APP_STATE });
      },

      clearResults: () => {
        set({ testResults: [] });
        get().updateRecords();
      },

      updateDailyChallenge: (challenge) => set({ dailyChallenge: challenge }),

      markLessonComplete: (lessonId, wpm, accuracy) => {
        const state = get();
        const existing = state.lessonProgress[lessonId];
        const progress: LessonProgress = {
          lessonId,
          completed: true,
          bestWpm: existing ? Math.max(existing.bestWpm, wpm) : wpm,
          bestAccuracy: existing ? Math.max(existing.bestAccuracy, accuracy) : accuracy,
          attempts: existing ? existing.attempts + 1 : 1,
        };
        set({
          lessonProgress: { ...state.lessonProgress, [lessonId]: progress },
        });
        get().checkAchievements();
      },

      checkAchievements: () => {
        const state = get();
        const results = state.testResults;
        const achievements = { ...state.achievements };
        const now = new Date().toISOString();

        if (!achievements["first-test"].unlocked && results.length >= 1) {
          achievements["first-test"] = { ...achievements["first-test"], unlocked: true, unlockedAt: now, progress: 1, target: 1 };
        }

        const bestWpm = state.records.highestWpm;
        if (!achievements["wpm-50"].unlocked && bestWpm >= 50) {
          achievements["wpm-50"] = { ...achievements["wpm-50"], unlocked: true, unlockedAt: now, progress: bestWpm, target: 50 };
        }
        if (!achievements["wpm-80"].unlocked && bestWpm >= 80) {
          achievements["wpm-80"] = { ...achievements["wpm-80"], unlocked: true, unlockedAt: now, progress: bestWpm, target: 80 };
        }
        if (!achievements["wpm-100"].unlocked && bestWpm >= 100) {
          achievements["wpm-100"] = { ...achievements["wpm-100"], unlocked: true, unlockedAt: now, progress: bestWpm, target: 100 };
        }

        const bestAccuracy = state.records.highestAccuracy;
        if (!achievements["accuracy-95"].unlocked && bestAccuracy >= 95) {
          achievements["accuracy-95"] = { ...achievements["accuracy-95"], unlocked: true, unlockedAt: now, progress: bestAccuracy, target: 95 };
        }

        if (!achievements["tests-100"].unlocked && results.length >= 100) {
          achievements["tests-100"] = { ...achievements["tests-100"], unlocked: true, unlockedAt: now, progress: results.length, target: 100 };
        }

        const totalPracticeTime = state.records.totalPracticeTime;
        if (!achievements["practice-1hour"].unlocked && totalPracticeTime >= 3600) {
          achievements["practice-1hour"] = { ...achievements["practice-1hour"], unlocked: true, unlockedAt: now, progress: totalPracticeTime, target: 3600 };
        }

        set({ achievements });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
        soundEnabled: state.soundEnabled,
        fontSize: state.fontSize,
        caretStyle: state.caretStyle,
        textDisplay: state.textDisplay,
        testResults: state.testResults,
        records: state.records,
        dailyChallenge: state.dailyChallenge,
        lessonProgress: state.lessonProgress,
        achievements: state.achievements,
        settingsVersion: state.settingsVersion,
      }),
      migrate: (persistedState: unknown) => validateState(persistedState),
    }
  )
);
