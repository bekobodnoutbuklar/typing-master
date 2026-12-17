"use client";

import * as React from "react";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Play, CheckCircle2, Clock, ArrowLeft } from "lucide-react";

const lessons = [
  {
    id: "home-row",
    title: "Home Row",
    description: "Learn the foundation of touch typing with ASDF and JKL;",
    level: "Beginner",
    duration: "5 min",
  },
  {
    id: "upper-row",
    title: "Upper Row",
    description: "Master the QWERTY row above home row",
    level: "Beginner",
    duration: "5 min",
  },
  {
    id: "bottom-row",
    title: "Bottom Row",
    description: "Learn the bottom row keys ZXCVBNM",
    level: "Beginner",
    duration: "5 min",
  },
  {
    id: "touch-typing",
    title: "Touch Typing",
    description: "Type without looking at the keyboard",
    level: "Intermediate",
    duration: "10 min",
  },
  {
    id: "speed",
    title: "Speed Building",
    description: "Increase your words per minute",
    level: "Intermediate",
    duration: "10 min",
  },
  {
    id: "accuracy",
    title: "Accuracy Improvement",
    description: "Reduce errors and improve precision",
    level: "Intermediate",
    duration: "10 min",
  },
  {
    id: "error-reduction",
    title: "Error Reduction",
    description: "Focus on eliminating common mistakes",
    level: "Advanced",
    duration: "10 min",
  },
  {
    id: "numbers",
    title: "Numbers & Symbols",
    description: "Master numbers and special characters",
    level: "Advanced",
    duration: "10 min",
  },
  {
    id: "programming",
    title: "Programming Practice",
    description: "Type code with proper syntax",
    level: "Professional",
    duration: "15 min",
  },
  {
    id: "advanced-paragraphs",
    title: "Advanced Paragraphs",
    description: "Long-form typing with complex vocabulary",
    level: "Professional",
    duration: "15 min",
  },
];

export default function LessonsPage() {
  const { language, lessonProgress } = useAppStore();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Learning Center</h1>
          <p className="text-muted-foreground">Master touch typing step by step</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {lessons.map((lesson) => {
          const progress = lessonProgress[lesson.id];
          const isCompleted = progress?.completed || false;
          return (
            <Card key={lesson.id} className="p-5 hover:shadow-md transition-shadow group">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="text-xs font-medium bg-muted px-2 py-0.5 rounded-full">
                      {lesson.level}
                    </span>
                  </div>
                  <Badge variant={isCompleted ? "default" : "secondary"} className="h-5 w-5 px-1.5">
                    {isCompleted ? "✓" : "○"}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{lesson.title}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4">{lesson.description}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{lesson.duration}</span>
                  <span>{progress ? `Best: ${progress.bestWpm.toFixed(0)} WPM` : "Not started"}</span>
                </div>
                <div className="mt-4">
                  <Button
                    variant={isCompleted ? "outline" : "default"}
                    className="w-full"
                    onClick={() => {}}
                    disabled={isCompleted}
                  >
                    {isCompleted ? "Completed" : "Start Lesson"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
