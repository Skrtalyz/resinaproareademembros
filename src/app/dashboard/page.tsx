"use client";

import { useAuth } from "@/hooks/use-auth";
import { ProgressCard } from "@/components/dashboard/progress-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { lessons } from "@/lib/lessons";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const storedProgress = sessionStorage.getItem("lessonProgress");
    if (storedProgress) {
      const progress = JSON.parse(storedProgress);
      const uniqueLessons = new Set(progress);
      setCompletedCount(uniqueLessons.size || 0);
    }
  }, []);

  return (
    <div className="space-y-8">
      <div className="p-8 rounded-lg bg-card border border-primary/20 shadow-lg shadow-primary/5">
        <h1 className="font-headline text-4xl md:text-5xl text-primary">
          Bem-vindo(a), {user?.displayName || "Aluno(a)"}!
        </h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl">
          Continue de onde parou e transforme sua paixão em arte. Estamos felizes em ter você aqui.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
            <ProgressCard completed={completedCount} total={lessons.length} />
        </div>
        <div className="bg-card rounded-lg flex flex-col items-center justify-center p-8 border border-primary/20 shadow-lg shadow-primary/5">
             <h3 className="font-headline text-2xl text-center mb-4">Pronto para começar?</h3>
             <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 group">
                <a href="https://www.youtube.com/playlist?list=PLo6LBSqCDWdpsErLw53Liq_jhARrRb2GZ" target="_blank" rel="noopener noreferrer">
                    Ver Aulas
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
             </Button>
        </div>
      </div>
    </div>
  );
}
