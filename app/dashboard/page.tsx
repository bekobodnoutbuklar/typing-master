"use client";

import * as React from "react";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { TEST_MODES } from "@/lib/types";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Zap, Clock, CheckCircle, Target, Play, Languages } from "lucide-react";

export default function DashboardPage() {
  const {
    language,
    testResults,
    records,
    addTestResult,
    checkAchievements,
  } = useAppStore();

  const avgWpm =
    testResults.length > 0
      ? Math.round(
          (testResults.reduce((sum, r) => sum + r.wpm, 0) /
            testResults.length) *
            100
        ) / 100
      : 0;
  const avgAccuracy =
    testResults.length > 0
      ? Math.round(
          (testResults.reduce((sum, r) => sum + r.accuracy, 0) /
            testResults.length) *
            100
        ) / 100
      : 0;
  const totalPracticeTime = records.totalPracticeTime;
  const totalWords = records.totalWords;
  const recentTests = testResults.slice(0, 5);

  const dailyGoal = 60;
  const dailyProgress = Math.min(100, (totalPracticeTime / dailyGoal) * 100);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("dashboard.welcome", language)}</h1>
          <p className="text-muted-foreground">{t("app.tagline", language)}</p>
        </div>
        <Link href="/typing-test">
          <Button variant="default" className="flex items-center gap-2">
            <Play className="w-4 h-4" /> {t("dashboard.start-quick-test", language)}
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title={t("dashboard.avg-wpm", language)}
          value={avgWpm}
          icon={<Zap className="w-5 h-5 text-primary" />}
          trend="+12%"
        />
        <StatCard
          title={t("dashboard.best-wpm", language)}
          value={records.highestWpm}
          icon={<CheckCircle className="w-5 h-5 text-green-500" />}
          trend="Personal Best"
        />
        <StatCard
          title={t("dashboard.total-practice-time", language)}
          value={formatTime(totalPracticeTime)}
          icon={<Clock className="w-5 h-5 text-blue-500" />}
          trend="This week"
        />
        <StatCard
          title={t("dashboard.total-words", language)}
          value={totalWords}
          icon={<BarChart3 className="w-5 h-5 text-purple-500" />}
          trend="All time"
        />
        <StatCard
          title={t("dashboard.avg-accuracy", language)}
          value={`${avgAccuracy}%`}
          icon={<Target className="w-5 h-5 text-orange-500" />}
          trend="Average"
        />
        <StatCard
          title={t("dashboard.daily-goal", language)}
          value={`${dailyProgress}%`}
          icon={<Languages className="w-5 h-5 text-pink-500" />}
          trend="Goal: ${dailyGoal} min"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>{t("dashboard.recent-tests", language)}</CardTitle>
            </CardHeader>
            <CardContent>
              {recentTests.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">
                    {t("dashboard.no-tests-yet", language)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t("dashboard.complete-first-test", language)}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground">
                        <th className="pb-3 font-medium">{t("test.results", language)}</th>
                        <th className="pb-3 font-medium text-right">{t("common.wpm", language)}</th>
                        <th className="pb-3 font-medium text-right">{t("common.accuracy", language)}</th>
                        <th className="pb-3 font-medium text-right">{t("common.duration", language)}</th>
                        <th className="pb-3 font-medium">{t("common.date", language)}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentTests.map((r) => (
                        <tr key={r.id} className="border-b border-border hover:bg-muted/50">
                          <td className="py-3 text-foreground">
                            {r.category} {r.difficulty}
                          </td>
                          <td className="py-3 text-right font-mono">{r.wpm}</td>
                          <td className="py-3 text-right">{r.accuracy}%</td>
                          <td className="py-3 text-right font-mono">{r.duration}s</td>
                          <td className="py-3 text-muted-foreground">
                            {new Date(r.date).toLocaleDateString(undefined, {
                              month: "short",
                              day: "numeric",
                            })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>{t("dashboard.daily-challenge", language)}</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
              <h3 className="font-semibold text-foreground mb-2">
                {t("challenge.today", language)}
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("challenge.target-wpm", language)}</span>
                  <span className="font-medium text-primary">50 WPM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t("challenge.target-accuracy", language)}</span>
                  <span className="font-medium text-primary">90%</span>
                </div>
              </div>
              <div className="mt-4">
                <Link href="/typing-test">
                  <Button variant="outline" className="w-full">
                    Start Challenge
                  </Button>
                </Link>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                {t("challenge.daily-reset", language)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  trend,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  trend: string;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          <p className="text-xs text-success mt-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-success" /> {trend}
          </p>
        </div>
        <div className="p-2 rounded-lg bg-muted">{icon}</div>
      </div>
    </Card>
  );
}

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}
