import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { useAppStore } from "@/lib/store";

const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
  writable: true,
});

describe("Zustand store", () => {
  beforeEach(() => {
    localStorageMock.clear();
    useAppStore.setState({
      language: "en",
      theme: "light",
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
    });
  });

  afterEach(() => {
    localStorageMock.clear();
  });

  it("should set language", () => {
    useAppStore.setState({ language: "uz" });
    expect(useAppStore.getState().language).toBe("uz");
  });

  it("should set theme", () => {
    useAppStore.setState({ theme: "dark" });
    expect(useAppStore.getState().theme).toBe("dark");
  });

  it("should toggle sound", () => {
    useAppStore.setState({ soundEnabled: true });
    useAppStore.getState().toggleSound?.();
    expect(useAppStore.getState().soundEnabled).toBe(false);
    useAppStore.getState().toggleSound?.();
    expect(useAppStore.getState().soundEnabled).toBe(true);
  });

  it("should add test result and update records", () => {
    useAppStore.getState().addTestResult({
      wpm: 50,
      rawWpm: 55,
      accuracy: 95,
      correctChars: 250,
      incorrectChars: 10,
      totalChars: 260,
      correctWords: 45,
      incorrectWords: 5,
      duration: 60,
      consistency: 90,
      category: "common-words",
      difficulty: "beginner",
      mode: "60",
      language: "en",
    });

    const state = useAppStore.getState();
    expect(state.testResults.length).toBe(1);
    expect(state.records.highestWpm).toBe(50);
    expect(state.records.totalTests).toBe(1);
  });

  it("should clear results", () => {
    useAppStore.getState().addTestResult({
      wpm: 50,
      rawWpm: 55,
      accuracy: 95,
      correctChars: 250,
      incorrectChars: 10,
      totalChars: 260,
      correctWords: 45,
      incorrectWords: 5,
      duration: 60,
      consistency: 90,
      category: "common-words",
      difficulty: "beginner",
      mode: "60",
      language: "en",
    });

    useAppStore.getState().clearResults();
    expect(useAppStore.getState().testResults.length).toBe(0);
    expect(useAppStore.getState().records.totalTests).toBe(0);
  });

  it("should check achievements", () => {
    useAppStore.getState().addTestResult({
      wpm: 50,
      rawWpm: 55,
      accuracy: 95,
      correctChars: 250,
      incorrectChars: 10,
      totalChars: 260,
      correctWords: 45,
      incorrectWords: 5,
      duration: 60,
      consistency: 90,
      category: "common-words",
      difficulty: "beginner",
      mode: "60",
      language: "en",
    });

    const state = useAppStore.getState();
    expect(state.achievements["first-test"].unlocked).toBe(true);
    expect(state.achievements["wpm-50"].unlocked).toBe(true);
    expect(state.achievements["accuracy-95"].unlocked).toBe(true);
  });
});
