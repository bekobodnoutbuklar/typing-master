"use client";

import * as React from "react";
import { useAppStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Keyboard, Type, Hash, StopCircle, Shuffle, Code, ShieldAlert } from "lucide-react";

const practiceModes = [
  { id: "letters", label: "Letters Practice", icon: Type, desc: "Practice individual letters" },
  { id: "words", label: "Words Practice", icon: Type, desc: "Practice common words" },
  { id: "hard-words", label: "Hard Words Practice", icon: ShieldAlert, desc: "Practice difficult words" },
  { id: "numbers", label: "Numbers Practice", icon: Hash, desc: "Practice numbers and digits" },
  { id: "punctuation", label: "Punctuation Practice", icon: StopCircle, desc: "Practice punctuation marks" },
  { id: "special-combos", label: "Special Combinations", icon: Shuffle, desc: "Practice special character combos" },
  { id: "code-symbols", label: "Code Symbols", icon: Code, desc: "Practice programming symbols" },
];

export default function PracticePage() {
  const { language } = useAppStore();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Practice Mode</h1>
          <p className="text-muted-foreground">Sharpen your typing skills with focused exercises</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {practiceModes.map((mode) => (
          <Card key={mode.id} className="p-5 hover:shadow-md transition-shadow cursor-pointer group">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{mode.label}</CardTitle>
                  <p className="text-sm text-muted-foreground">{mode.desc}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <mode.icon className="w-5 h-5" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" onClick={() => {}}>
                Start Practice
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Virtual Keyboard</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground">
              <Keyboard className="w-8 h-8 mx-auto mb-2" />
              <p>Virtual keyboard practice coming soon</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
