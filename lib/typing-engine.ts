import type { TestMode, TestResult, TextCategory, Difficulty, Language } from "@/lib/types";

export function calculateWPM(correctChars: number, durationSeconds: number): number {
  if (durationSeconds <= 0) return 0;
  const words = correctChars / 5;
  const minutes = durationSeconds / 60;
  return Math.round((words / minutes) * 100) / 100;
}

export function calculateRawWPM(totalChars: number, durationSeconds: number): number {
  if (durationSeconds <= 0) return 0;
  const words = totalChars / 5;
  const minutes = durationSeconds / 60;
  return Math.round((words / minutes) * 100) / 100;
}

export function calculateAccuracy(correctChars: number, totalChars: number): number {
  if (totalChars === 0) return 100;
  return Math.round((correctChars / totalChars) * 10000) / 100;
}

export function calculateConsistency(wpmSamples: number[]): number {
  if (wpmSamples.length === 0) return 100;
  if (wpmSamples.length === 1) return 100;

  const mean = wpmSamples.reduce((sum, val) => sum + val, 0) / wpmSamples.length;
  const variance =
    wpmSamples.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / wpmSamples.length;
  const stdDev = Math.sqrt(variance);

  if (mean === 0) return 100;
  const cv = (stdDev / mean) * 100;
  return Math.round(Math.max(0, 100 - cv) * 100) / 100;
}

export function calculateResult(
  input: string,
  target: string,
  durationSeconds: number,
  category: TextCategory,
  difficulty: Difficulty,
  mode: TestMode,
  language: Language
): TestResult {
  let correctChars = 0;
  let incorrectChars = 0;

  const inputLen = input.length;
  const targetLen = target.length;

  for (let i = 0; i < Math.max(inputLen, targetLen); i++) {
    const inputChar = input[i];
    const targetChar = target[i];

    if (inputChar === undefined) {
      incorrectChars++;
    } else if (targetChar === undefined) {
      incorrectChars++;
    } else if (inputChar === targetChar) {
      correctChars++;
    } else {
      incorrectChars++;
    }
  }

  const totalChars = inputLen;
  const accuracy = calculateAccuracy(correctChars, totalChars);
  const wpm = calculateWPM(correctChars, durationSeconds);
  const rawWpm = calculateRawWPM(totalChars, durationSeconds);

  const inputWords = input.trim().split(/\s+/).filter(Boolean).length;
  const correctWords = Math.round((inputWords * accuracy) / 100);
  const incorrectWords = Math.max(0, inputWords - correctWords);

  const wpmSamples = [wpm];
  const consistency = calculateConsistency(wpmSamples);

  return {
    id: "",
    wpm,
    rawWpm,
    accuracy,
    correctChars,
    incorrectChars,
    totalChars,
    correctWords,
    incorrectWords,
    duration: Math.round(durationSeconds * 10) / 10,
    consistency,
    category,
    difficulty,
    mode,
    language,
    date: "",
  };
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return mins > 0 ? `${mins}:${secs.toString().padStart(2, "0")}` : `${secs}s`;
}

export function getModeLabel(mode: TestMode, lang: Language): string {
  const labels: Record<TestMode, Record<Language, string>> = {
    "15": { en: "15s", uz: "15s", ru: "15с" },
    "30": { en: "30s", uz: "30s", ru: "30с" },
    "60": { en: "60s", uz: "60s", ru: "60с" },
    "120": { en: "120s", uz: "120s", ru: "120с" },
    "180": { en: "3 min", uz: "3 daqiqa", ru: "3 мин" },
    "300": { en: "5 min", uz: "5 daqiqa", ru: "5 мин" },
    "600": { en: "10 min", uz: "10 daqiqa", ru: "10 мин" },
    unlimited: { en: "Unlimited", uz: "Cheklanmagan", ru: "Без лимита" },
  };
  return labels[mode][lang];
}

export function getTimeModeSeconds(mode: TestMode): number {
  return {
    "15": 15,
    "30": 30,
    "60": 60,
    "120": 120,
    "180": 180,
    "300": 300,
    "600": 600,
    unlimited: 0,
  }[mode];
}
