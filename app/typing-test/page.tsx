"use client";

import * as React from "react";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import {
  getTextsFor,
  getRandomText,
  calculateResult,
  TEST_MODES,
  DIFFICULTIES,
  CATEGORIES,
  type TestMode,
  type TextCategory,
  type Difficulty,
  type Language,
} from "@/lib";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/misc";
import {
  Keyboard,
  Layers,
  SlidersHorizontal,
  Clock,
  Play,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Zap,
  BarChart3,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function TypingTestPage() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 min-h-[calc(100vh-4rem)]">
      <aside className="w-full lg:w-1/4 flex flex-col gap-4 p-4 lg:p-6 border-b lg:border-b-0 lg:border-r border-border">
        <TestConfig />
      </aside>
      <main className="flex-1 flex flex-col min-w-0 p-4 lg:p-8">
        <TestRunner />
      </main>
    </div>
  );
}

function TestConfig() {
  const { language, setLanguage } = useAppStore();
  const [config, setConfig] = React.useState({
    language: language as Language,
    category: "common-words" as TextCategory,
    difficulty: "beginner" as Difficulty,
    mode: "60" as TestMode,
  });

  React.useEffect(() => {
    setConfig((prev) => ({ ...prev, language }));
  }, [language]);

  const textCount = getTextsFor(
    config.language,
    config.category,
    config.difficulty
  ).length;

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg">{t("test.select-category", language)}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {t("test.select-language", language)}
          </label>
          <div className="flex gap-2">
            {(["en", "uz", "ru"] as Language[]).map((lang) => (
              <Button
                key={lang}
                variant={config.language === lang ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setConfig({ ...config, language: lang });
                  setLanguage(lang);
                }}
              >
                {lang === "en" ? "English" : lang === "uz" ? "O&apos;zbek" : "Русский"}
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {t("test.select-category", language)}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(CATEGORIES).map(([key, cat]) => (
              <Button
                key={key}
                variant={config.category === key ? "default" : "outline"}
                size="sm"
                onClick={() => setConfig({ ...config, category: key as TextCategory })}
              >
                {t(cat.label, language)}
              </Button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            {textCount} texts available
          </p>
        </div>

        <Separator />

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {t("select-difficulty", language)}
          </label>
          <div className="flex flex-col gap-2">
            {Object.entries(DIFFICULTIES).map(([key, diff]) => (
              <Button
                key={key}
                variant={config.difficulty === key ? "default" : "outline"}
                size="sm"
                className="w-full text-left"
                onClick={() => setConfig({ ...config, difficulty: key as Difficulty })}
              >
                <span className="flex justify-between w-full">
                  {t(diff.label, language)}
                  <Badge className="h-5 w-5 px-1.5" variant="default">
                    {key.charAt(0).toUpperCase()}
                  </Badge>
                </span>
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            {t("select-mode", language)}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(TEST_MODES).map(([key, mode]) => (
              <Button
                key={key}
                variant={config.mode === key ? "default" : "outline"}
                size="sm"
                onClick={() => setConfig({ ...config, mode: key as TestMode })}
              >
                {mode.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <Button
            className="w-full py-3"
            onClick={() => {
              // Handled by parent
            }}
          >
            <Play className="w-4 h-4 mr-2" />
            Start Test
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function TestRunner() {
  const { language, addTestResult } = useAppStore();
  const storeLanguage = useAppStore((s) => s.language);
  const fontSize = useAppStore((s) => s.fontSize);
  const caretStyle = useAppStore((s) => s.caretStyle);
  const [phase, setPhase] = React.useState<"config" | "active" | "results">("config");
  const [config, setConfig] = React.useState({
    language: storeLanguage as Language,
    category: "common-words" as TextCategory,
    difficulty: "beginner" as Difficulty,
    mode: "60" as TestMode,
  });
  const [targetText, setTargetText] = React.useState("");
  const [input, setInput] = React.useState("");
  const [timeLeft, setTimeLeft] = React.useState(60);
  const [startTime, setStartTime] = React.useState(0);
  const [timerId, setTimerId] = React.useState<ReturnType<typeof setInterval> | null>(null);
  const [result, setResult] = React.useState<ReturnType<typeof calculateResult> | null>(null);
  const [isFocused, setIsFocused] = React.useState(false);

  React.useEffect(() => {
    setConfig((prev) => ({ ...prev, language: storeLanguage as Language }));
  }, [storeLanguage]);

  React.useEffect(() => {
    if (phase === "config") {
      const text = getRandomText(config.language, config.category, config.difficulty);
      if (text) setTargetText(text);
    }
  }, [config.category, config.difficulty, config.language, phase]);

  const startTest = () => {
    const text = getRandomText(config.language, config.category, config.difficulty);
    if (!text) return;
    setTargetText(text);
    setInput("");
    setResult(null);
    setStartTime(Date.now());
    setTimeLeft(TEST_MODES[config.mode].seconds);
    setIsFocused(true);
    setPhase("active");

    if (timerId) clearInterval(timerId);
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          setTimerId(null);
          finishTest();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    setTimerId(id);
  };

  const finishTest = () => {
    setPhase("results");
    setIsFocused(false);
    if (timerId) clearInterval(timerId);

    const now = Date.now();
    const duration = (now - startTime) / 1000;
    const res = calculateResult(
      input,
      targetText,
      duration,
      config.category,
      config.difficulty,
      config.mode,
      config.language
    );
    setResult(res);
    addTestResult({
      wpm: res.wpm,
      rawWpm: res.rawWpm,
      accuracy: res.accuracy,
      correctChars: res.correctChars,
      incorrectChars: res.incorrectChars,
      totalChars: res.totalChars,
      correctWords: res.correctWords,
      incorrectWords: res.incorrectWords,
      duration: res.duration,
      consistency: res.consistency,
      category: res.category,
      difficulty: res.difficulty,
      mode: res.mode,
      language: res.language,
    });
  };

  const restartTest = () => {
    setPhase("active");
    setResult(null);
    setInput("");
    const text = getRandomText(config.language, config.category, config.difficulty);
    if (text) setTargetText(text);
    setStartTime(Date.now());
    setTimeLeft(TEST_MODES[config.mode].seconds);
    setIsFocused(true);

    if (timerId) clearInterval(timerId);
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          setTimerId(null);
          finishTest();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    setTimerId(id);
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") e.preventDefault();
  };

  const elapsed =
    phase === "active" || phase === "results"
      ? (Date.now() - startTime) / 1000
      : 0;
  const currentWpm = calculateWPMFromInput(input, elapsed);
  const progress = targetText.length
    ? Math.min(100, (input.length / targetText.length) * 100)
    : 0;

  return (
    <div className="flex flex-col h-full gap-4">
      {phase === "config" && (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
            <Keyboard className="w-5 h-5" />
            <span className="font-semibold">{t("test.select-category", language)}</span>
          </div>
          <p className="text-muted-foreground mb-8 max-w-sm">
            Select your options and start typing
          </p>
          <div className="mt-8">
            <Button
              className="w-full py-3"
              onClick={startTest}
              disabled={!targetText}
            >
              <Play className="w-4 h-4 mr-2" />
              Start Test
            </Button>
          </div>
        </div>
      )}

      {phase === "active" && (
        <div className="flex flex-col h-full gap-4">
          <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/10">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="font-mono text-xl font-bold text-foreground">
                  {timeLeft}s
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <div className="w-2 h-2 rounded-full animate-pulse-ring" />
                <span className="text-muted-foreground">WPM</span>
                <span className="font-mono font-bold">{currentWpm.toFixed(0)}</span>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => setPhase("config")}>
              <ArrowLeft className="w-4 h-4 mr-1" />
              Cancel
            </Button>
          </div>

          <div className="flex-1 relative overflow-hidden rounded-xl border border-border bg-background min-h-[300px]">
            <TextDisplay
              targetText={targetText}
              input={input}
              fontSize={fontSize}
            />
            <TypingInput
              value={input}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              onBlur={() => setIsFocused(false)}
              onFocus={() => setIsFocused(true)}
              disabled={!isFocused}
              caretStyle={caretStyle}
            />
          </div>

          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={restartTest}>
              Restart
            </Button>
          </div>
        </div>
      )}

      {phase === "results" && result && (
        <TestResultScreen
          result={result}
          onRestart={restartTest}
          onNewTest={() => setPhase("config")}
          language={language}
        />
      )}
    </div>
  );
}

function calculateWPMFromInput(input: string, elapsedSeconds: number): number {
  if (elapsedSeconds <= 0) return 0;
  const words = input.length / 5;
  const minutes = elapsedSeconds / 60;
  return Math.round((words / minutes) * 100) / 100;
}

function TextDisplay({
  targetText,
  input,
  fontSize,
}: {
  targetText: string;
  input: string;
  fontSize: number;
}) {
  const lines = targetText.split("\n");
  const inputLines = input.split("\n");

  return (
    <div className="p-8 font-mono leading-relaxed whitespace-pre-wrap text-foreground">
      {lines.map((line, lineIdx) => (
        <div key={lineIdx} className="mb-2 last:mb-0">
          {line.split("").map((char, i) => {
            const globalIdx =
              lines.slice(0, lineIdx).reduce((sum, l) => sum + l.length + 1, 0) + i;
            const inputChar = input[globalIdx];
            const isCorrect = inputChar === char;
            const isCurrent = globalIdx === input.length;
            const isTyped = globalIdx < input.length;

            return (
              <span
                key={i}
                className={cn(
                  "relative inline-block",
                  isTyped
                    ? isCorrect
                      ? "typing-correct"
                      : "typing-incorrect"
                    : "typing-pending",
                  isCurrent && "typing-current"
                )}
              >
                {char === " " ? (
                  <span className="opacity-50">·</span>
                ) : (
                  char
                )}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function TypingInput({
  value,
  onChange,
  onKeyDown,
  onBlur,
  onFocus,
  disabled,
  caretStyle,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onBlur: () => void;
  onFocus: () => void;
  disabled: boolean;
  caretStyle: "block" | "bar" | "underline";
}) {
  const inputRef = React.useRef<HTMLTextAreaElement>(null);

  React.useEffect(() => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus();
    }
  }, [disabled]);

  return (
    <textarea
      ref={inputRef}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      onFocus={onFocus}
      disabled={disabled}
      className={cn(
        "absolute inset-0 w-full h-full p-8 font-mono text-lg leading-relaxed whitespace-pre-wrap",
        "transparent caret-primary",
        "opacity-0 resize-none outline-none scrollbar-none"
      )}
      spellCheck={false}
      autoCorrect="off"
      autoCapitalize="none"
    />
  );
}

function TestResultScreen({
  result,
  onRestart,
  onNewTest,
  language,
}: {
  result: ReturnType<typeof calculateResult>;
  onRestart: () => void;
  onNewTest: () => void;
  language: Language;
}) {
  const isNewRecord =
    result.wpm > (useAppStore.getState().records.highestWpm || 0);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">
            {isNewRecord ? "New Record!" : "Test Results"}
          </CardTitle>
          {isNewRecord && (
            <Badge variant="default" className="animate-pulse">
              🏆
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatItem
            label="WPM"
            value={result.wpm.toFixed(0)}
            icon={<Zap className="w-5 h-5 text-primary" />}
          />
          <StatItem
            label="Raw WPM"
            value={result.rawWpm.toFixed(0)}
            icon={<Clock className="w-5 h-5 text-blue-500" />}
          />
          <StatItem
            label="Accuracy"
            value={`${result.accuracy.toFixed(1)}%`}
            icon={<Target className="w-5 h-5 text-green-500" />}
          />
          <StatItem
            label="Consistency"
            value={`${result.consistency.toFixed(0)}%`}
            icon={<BarChart3 className="w-5 h-5 text-purple-500" />}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatItem
            label="Correct Chars"
            value={result.correctChars}
            icon={<CheckCircle2 className="w-5 h-5 text-green-500" />}
          />
          <StatItem
            label="Incorrect Chars"
            value={result.incorrectChars}
            icon={<XCircle className="w-5 h-5 text-destructive" />}
          />
          <StatItem
            label="Correct Words"
            value={result.correctWords}
            icon={<CheckCircle2 className="w-5 h-5 text-green-500" />}
          />
          <StatItem
            label="Incorrect Words"
            value={result.incorrectWords}
            icon={<XCircle className="w-5 h-5 text-destructive" />}
          />
        </div>

        <div className="space-y-3 mb-8">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Characters</span>
            <span className="font-medium">{result.totalChars}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Duration</span>
            <span className="font-medium">{result.duration}s</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={onRestart}>
            Restart
          </Button>
          <Button className="flex-1" onClick={onNewTest}>
            New Test
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function StatItem({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
}) {
  return (
    <div className="p-3 rounded-lg bg-muted text-center">
      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mx-auto mb-2">
        {icon}
      </div>
      <div className="text-lg font-bold text-foreground">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
