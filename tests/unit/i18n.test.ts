import { describe, it, expect } from "vitest";
import { t } from "@/lib/i18n";

describe("i18n translations", () => {
  it("should return English translation", () => {
    expect(t("app.name", "en")).toBe("Typing Master");
  });

  it("should return Uzbek translation", () => {
    expect(t("app.name", "uz")).toBe("Typing Master");
  });

  it("should return Russian translation", () => {
    expect(t("app.name", "ru")).toBe("Typing Master");
  });

  it("should fall back to English for missing keys", () => {
    expect(t("nonexistent.key", "uz")).toBe("nonexistent.key");
  });

  it("should return the key itself when no translation exists", () => {
    expect(t("nonexistent.key", "en")).toBe("nonexistent.key");
  });
});
