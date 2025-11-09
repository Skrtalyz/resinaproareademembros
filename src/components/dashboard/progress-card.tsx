"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Award } from "lucide-react";

interface ProgressCardProps {
  completed: number;
  total: number;
}

export function ProgressCard({ completed, total }: ProgressCardProps) {
  const progressPercentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <Card className="h-full border-primary/20 bg-card shadow-lg shadow-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Award className="h-7 w-7 text-primary" />
          <span className="font-headline text-2xl">Seu Progresso</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">
          Você completou{" "}
          <span className="font-bold text-primary">{completed}</span> de{" "}
          <span className="font-bold text-primary">{total}</span> aulas.
        </p>
        <Progress value={progressPercentage} className="h-3 [&>*]:bg-primary" />
        <p className="text-right font-bold text-lg text-primary">{Math.round(progressPercentage)}% completo</p>
      </CardContent>
    </Card>
  );
}
