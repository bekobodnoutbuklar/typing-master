"use client";

import * as React from "react";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target, Clock, Play, Trophy, RefreshCw, CheckCircle2 } from "lucide-react";

export default function DailyChallengePage() {
  const { dailyChallenge, updateDailyChallenge } = useAppStore();
  const [todayChallenge, setTodayChallenge] = React.useState<{
    targetWpm: number;
    targetAccuracy: number;
    reward: string;
    completed: boolean;
  } | null>(null);

  React.useEffect(() => {
    const today = new Date().toDateString();
    if (dailyChallenge && dailyChallenge.date === today) {
      setTodayChallenge({
        targetWpm: dailyChallenge.targetWpm,
        targetAccuracy: dailyChallenge.targetAccuracy,
        reward: dailyChallenge.reward,
        completed: dailyChallenge.completed,
      });
    } else {
      const newChallenge = {
        id: "daily-" + today,
        date: today,
        completed: false,
        bestWpm: 0,
        bestAccuracy: 0,
        targetWpm: 50,
        targetAccuracy: 90,
        reward: "Bronze Badge",
      };
      setTodayChallenge({
        targetWpm: newChallenge.targetWpm,
        targetAccuracy: newChallenge.targetAccuracy,
        reward: newChallenge.reward,
        completed: newChallenge.completed,
      });
      updateDailyChallenge(newChallenge);
    }
  }, [dailyChallenge, updateDailyChallenge]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Daily Challenge</h1>
          <p className="text-muted-foreground">A new challenge every day</p>
        </div>
      </div>

      <Card className="p-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Today&apos;s Challenge</CardTitle>
              <p className="text-muted-foreground">Complete within 60 seconds</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-muted border border-border">
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Target WPM</div>
                <div className="text-2xl font-bold text-foreground">{todayChallenge?.targetWpm}</div>
              </div>
              <div className="p-4 rounded-xl bg-muted border border-border">
                <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Target Accuracy</div>
                <div className="text-2xl font-bold text-foreground">{todayChallenge?.targetAccuracy}%</div>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-accent/50 border border-accent/30">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span className="font-medium text-foreground">Reward: {todayChallenge?.reward}</span>
              </div>
            </div>
            <div className="flex gap-2">
              {todayChallenge?.completed ? (
                <Button variant="outline" disabled className="flex-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>Completed</span>
                  </div>
                </Button>
              ) : (
                <Button className="flex-1" onClick={() => {}}>
                  <Play className="w-4 h-4 mr-2" />
                  Start Challenge
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => {}}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Resets daily at midnight. Challenge can only be completed once per day.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
