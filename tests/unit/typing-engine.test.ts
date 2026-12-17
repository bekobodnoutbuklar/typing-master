import { describe, it, expect } from "vitest";
import {
  calculateWPM,
  calculateRawWPM,
  calculateAccuracy,
  calculateConsistency,
  calculateResult,
} from "@/lib/typing-engine";

describe("calculateWPM", () => {
  it("should calculate WPM correctly", () => {
    // 300 correct chars = 60 words, 60 seconds = 1 minute => 60 WPM
    expect(calculateWPM(300, 60)).toBe(60);
  });

  it("should return 0 for zero duration", () => {
    expect(calculateWPM(100, 0)).toBe(0);
  });

  it("should return 0 for negative duration", () => {
    expect(calculateWPM(100, -1)).toBe(0);
  });

  it("should calculate fractional WPM", () => {
    // 100 correct chars = 20 words, 30 seconds = 0.5 minutes => 40 WPM
    expect(calculateWPM(100, 30)).toBe(40);
  });
});

describe("calculateRawWPM", () => {
  it("should calculate raw WPM correctly", () => {
    // 300 total chars = 60 words, 60 seconds => 60 raw WPM
    expect(calculateRawWPM(300, 60)).toBe(60);
  });

  it("should return 0 for zero duration", () => {
    expect(calculateRawWPM(100, 0)).toBe(0);
  });
});

describe("calculateAccuracy", () => {
  it("should return 100% when all correct", () => {
    expect(calculateAccuracy(100, 100)).toBe(100);
  });

  it("should return 0% when all incorrect", () => {
    expect(calculateAccuracy(0, 100)).toBe(0);
  });

  it("should return 100% for zero total chars", () => {
    expect(calculateAccuracy(0, 0)).toBe(100);
  });

  it("should calculate partial accuracy", () => {
    expect(calculateAccuracy(80, 100)).toBe(80);
  });
});

describe("calculateConsistency", () => {
  it("should return 100 for single sample", () => {
    expect(calculateConsistency([60])).toBe(100);
  });

  it("should return 100 for empty array", () => {
    expect(calculateConsistency([])).toBe(100);
  });

  it("should return 100 for identical samples", () => {
    expect(calculateConsistency([60, 60, 60])).toBe(100);
  });
});

describe("calculateResult", () => {
  it("should calculate correct metrics for perfect typing", () => {
    const result = calculateResult(
      "hello world",
      "hello world",
      60,
      "common-words",
      "beginner",
      "60",
      "en"
    );
    expect(result.wpm).toBe(2.2);
    expect(result.accuracy).toBe(100);
    expect(result.correctChars).toBe(11);
    expect(result.incorrectChars).toBe(0);
    expect(result.totalChars).toBe(11);
  });

  it("should calculate incorrect chars for wrong input", () => {
    const result = calculateResult("hella world", "hello world", 60, "common-words", "beginner", "60", "en");
    expect(result.incorrectChars).toBeGreaterThan(0);
    expect(result.accuracy).toBeLessThan(100);
  });

  it("should handle extra input characters", () => {
    const result = calculateResult("hello world extra", "hello world", 60, "common-words", "beginner", "60", "en");
    expect(result.totalChars).toBe(17);
    expect(result.incorrectChars).toBeGreaterThan(0);
  });
});
