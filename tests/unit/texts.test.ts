import { describe, it, expect } from "vitest";
import { getTextsFor, getRandomText, type TextCategory } from "@/lib/texts";

describe("texts", () => {
  it("should return English texts for common-words beginner", () => {
    const texts = getTextsFor("en", "common-words" as TextCategory, "beginner");
    expect(texts.length).toBeGreaterThan(0);
    expect(texts[0]).toContain("the");
  });

  it("should return Uzbek texts", () => {
    const texts = getTextsFor("uz", "common-words" as TextCategory, "beginner");
    expect(texts.length).toBeGreaterThan(0);
  });

  it("should return Russian texts", () => {
    const texts = getTextsFor("ru", "common-words" as TextCategory, "beginner");
    expect(texts.length).toBeGreaterThan(0);
  });

  it("should return empty array for non-existent category", () => {
    const texts = getTextsFor("en", "nonexistent" as TextCategory, "beginner");
    expect(texts.length).toBe(0);
  });

  it("should return a random text", () => {
    const text = getRandomText("en", "common-words" as TextCategory, "beginner");
    expect(text).toBeTruthy();
    expect(typeof text).toBe("string");
  });

  it("should return null for non-existent category", () => {
    const text = getRandomText("en", "nonexistent" as TextCategory, "beginner");
    expect(text).toBeNull();
  });
});
