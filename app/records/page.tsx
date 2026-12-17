"use client";

import * as React from "react";
import { useAppStore } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, Zap, Target, Clock, FileText, Users, Zap as ZapIcon } from "lucide-react";

export default function RecordsPage() {
  const { records, testResults } = useAppStore();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Records & Statistics</h1>
          <p className="text-muted-foreground">Track your typing progress over time</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Highest WPM"
          value={records.highestWpm.toFixed(0)}
          icon={<Zap className="w-5 h-5 text-primary" />}
          trend="Personal best"
        />
        <StatCard
          title="Highest Accuracy"
          value={records.highestAccuracy.toFixed(1) + "%"}
          icon={<Target className="w-5 h-5 text-green-500" />}
          trend="Best accuracy"
        />
        <StatCard
          title="Longest Test"
          value={records.longestTest.toFixed(0) + "s"}
          icon={<Clock className="w-5 h-5 text-blue-500" />}
          trend="Max duration"
        />
        <StatCard
          title="Best Daily Result"
          value={records.bestDailyResult.toFixed(0)}
          icon={<TrophyIcon className="w-5 h-5 text-yellow-500" />}
          trend="Daily best"
        />
        <StatCard
          title="Total Practice Time"
          value={formatTime(records.totalPracticeTime)}
          icon={<Clock className="w-5 h-5 text-purple-500" />}
          trend="All time"
        />
        <StatCard
          title="Total Tests"
          value={records.totalTests.toString()}
          icon={<FileText className="w-5 h-5 text-muted-foreground" />}
          trend="Completed"
        />
        <StatCard
          title="Total Words"
          value={records.totalWords.toString()}
          icon={<Users className="w-5 h-5 text-indigo-500" />}
          trend="Typed"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>WPM Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <WPMChart results={testResults} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Accuracy Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <AccuracyChart results={testResults} />
            </div>
          </CardContent>
        </Card>
      </div>

      {testResults.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Test History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="pb-3 font-medium">Date</th>
                    <th className="pb-3 font-medium text-right">WPM</th>
                    <th className="pb-3 font-medium text-right">Accuracy</th>
                    <th className="pb-3 font-medium text-right">Duration</th>
                    <th className="pb-3 font-medium">Category</th>
                  </tr>
                </thead>
                <tbody>
                  {testResults.slice(0, 10).map((r) => (
                    <tr key={r.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-3 text-muted-foreground">
                        {new Date(r.date).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="py-3 text-right font-mono">{r.wpm.toFixed(0)}</td>
                      <td className="py-3 text-right">{r.accuracy.toFixed(1)}%</td>
                      <td className="py-3 text-right font-mono">{r.duration.toFixed(0)}s</td>
                      <td className="py-3">{r.category}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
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
  value: string;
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

function TrophyIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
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

function WPMChart({ results }: { results: any[] }) {
  if (results.length === 0) {
    return <div className="flex h-full items-center justify-center text-muted-foreground">No data yet</div>;
  }
  const data = results
    .slice(-10)
    .reverse()
    .map((r, i) => ({ wpm: Math.round(r.wpm), test: `Test ${i + 1}` }));
  return (
    <div className="flex h-full items-end gap-1 p-2">
      {data.map((d) => (
        <div
          key={d.test}
          className="flex flex-col items-center gap-1"
          style={{ height: `${Math.min(100, (d.wpm / 150) * 100)}%` }}
        >
          <div
            className="w-full bg-primary rounded-t"
            style={{ height: `${Math.min(100, (d.wpm / 150) * 100)}%` }}
          />
          <span className="text-xs text-muted-foreground">{d.wpm}</span>
        </div>
      ))}
    </div>
  );
}

function AccuracyChart({ results }: { results: any[] }) {
  if (results.length === 0) {
    return <div className="flex h-full items-center justify-center text-muted-foreground">No data yet</div>;
  }
  const data = results
    .slice(-10)
    .reverse()
    .map((r, i) => ({ acc: Math.round(r.accuracy), test: `Test ${i + 1}` }));
  return (
    <div className="flex h-full items-end gap-1 p-2">
      {data.map((d) => (
        <div
          key={d.test}
          className="flex flex-col items-center gap-1"
          style={{ height: `${d.acc}%` }}
        >
          <div
            className="w-full bg-green-500 rounded-t"
            style={{ height: `${d.acc}%` }}
          />
          <span className="text-xs text-muted-foreground">{d.acc}%</span>
        </div>
      ))}
    </div>
  );
}
