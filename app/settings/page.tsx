"use client";

import * as React from "react";
import { useAppStore } from "@/lib/store";
import type { Language, Theme } from "@/lib/types";
import { t } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/misc";
import {
  Moon,
  Sun,
  Monitor,
  Languages,
  Volume2,
  VolumeX,
  Trash2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const {
    language,
    theme,
    soundEnabled,
    fontSize,
    caretStyle,
    textDisplay,
    setLanguage,
    setTheme,
    toggleSound,
    setFontSize,
    setCaretStyle,
    setTextDisplay,
    clearAllData,
    clearResults,
  } = useAppStore();
  const [deleting, setDeleting] = React.useState<"none" | "results" | "all">("none");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Customize your experience</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>General</CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Language</p>
              <p className="text-xs text-muted-foreground">
                {language === "en" ? "English" : language === "uz" ? "O&apos;zbek" : "Русский"}
              </p>
            </div>
            <div className="flex gap-2">
              {["en", "uz", "ru"].map((lang) => (
                <Button
                  key={lang}
                  variant={language === lang ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLanguage(lang as Language)}
                >
                  {lang === "en" ? "EN" : lang === "uz" ? "UZ" : "RU"}
                </Button>
              ))}
            </div>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Sound Effects</p>
                <p className="text-xs text-muted-foreground">Keyboard and notification sounds</p>
              </div>
            </div>
            <Switch checked={soundEnabled} onCheckedChange={toggleSound} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Theme</p>
            <div className="flex gap-2">
              {["light", "dark", "system"].map((t) => (
                <Button
                  key={t}
                  variant={theme === t ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTheme(t as Theme)}
                >
                  {t === "light" ? <Sun className="w-4 h-4 mr-1" /> : t === "dark" ? <Moon className="w-4 h-4 mr-1" /> : <Monitor className="w-4 h-4 mr-1" />}
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Button>
              ))}
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Font Size</p>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="12"
                max="32"
                step="2"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <span className="text-sm text-muted-foreground">{fontSize}px</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Test Settings</CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Caret Style</p>
            <div className="flex gap-2">
              {["block", "bar", "underline"].map((style) => (
                <Button
                  key={style}
                  variant={caretStyle === style ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCaretStyle(style as "block" | "bar" | "underline")}
                >
                  {style}
                </Button>
              ))}
            </div>
          </div>
          <Separator />
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Text Display</p>
            <div className="flex gap-2">
              {["line", "word", "paragraph"].map((disp) => (
                <Button
                  key={disp}
                  variant={textDisplay === disp ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTextDisplay(disp as "word" | "line" | "paragraph")}
                >
                  {disp}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Clear Test Results</p>
              <p className="text-xs text-muted-foreground">Remove all saved test results</p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              disabled={deleting === "results"}
              onClick={() => setDeleting("results")}
            >
              {deleting === "results" ? <Loader2 className="w-4 h-4" /> : "Clear Results"}
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Clear All Data</p>
              <p className="text-xs text-muted-foreground">Reset all settings, results, and progress</p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              disabled={deleting === "all"}
              onClick={() => setDeleting("all")}
            >
              {deleting === "all" ? <Loader2 className="w-4 h-4" /> : "Clear All Data"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {deleting === "results" && (
        <ConfirmDialog
          title="Clear Test Results"
          description="This will permanently delete all your test results. This action cannot be undone."
          onConfirm={() => {
            clearResults();
            setDeleting("none");
          }}
          onCancel={() => setDeleting("none")}
        />
      )}
      {deleting === "all" && (
        <ConfirmDialog
          title="Clear All Data"
          description="This will permanently delete all data including settings, results, and progress. This action cannot be undone."
          onConfirm={() => {
            clearAllData();
            setDeleting("none");
          }}
          onCancel={() => setDeleting("none")}
        />
      )}
    </div>
  );
}

function Separator() {
  return <div className="h-[1px] bg-border my-1" />;
}

function ConfirmDialog({
  title,
  description,
  onConfirm,
  onCancel,
}: {
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-background rounded-xl border border-border p-6 shadow-xl w-full max-w-md">
        <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-6">{description}</p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={onConfirm}>
            Confirm
          </Button>
        </div>
      </div>
    </div>
  );
}
