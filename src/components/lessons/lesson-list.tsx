"use client";

import { useState, useEffect } from "react";
import type { Lesson } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { VideoPlayer } from "@/components/lessons/video-player";

interface LessonListProps {
  lessons: Lesson[];
}

export function LessonList({ lessons }: LessonListProps) {
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const storedProgress = sessionStorage.getItem("lessonProgress");
    if (storedProgress) {
        try {
            const progress = JSON.parse(storedProgress);
            // Ensure it's an array before setting state
            if(Array.isArray(progress)) {
                setCompletedLessons(progress);
            }
        } catch (e) {
            console.error("Failed to parse lesson progress from sessionStorage", e);
            setCompletedLessons([]);
        }
    }
  }, []);

  const handleToggleComplete = (lessonId: string) => {
    setCompletedLessons((prevCompleted) => {
        const newCompletedLessons = prevCompleted.includes(lessonId)
        ? prevCompleted.filter((id) => id !== lessonId)
        : [...prevCompleted, lessonId];
        sessionStorage.setItem("lessonProgress", JSON.stringify(newCompletedLessons));
        return newCompletedLessons;
    });
  };
  
  const openModal = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setIsModalOpen(true);
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {lessons.map((lesson) => {
          const isCompleted = completedLessons.includes(lesson.id);
          return (
            <Card
              key={lesson.id}
              className="flex flex-col overflow-hidden border-primary/20 bg-card shadow-lg shadow-primary/5 transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50"
            >
              <CardHeader className="p-0">
                <div className="relative aspect-video">
                  <Image
                    src={lesson.thumbnail}
                    alt={`Thumbnail for ${lesson.title}`}
                    fill
                    className="object-cover"
                  />
                   <div className="absolute inset-0 bg-black/30" />
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-4">
                <CardTitle className="font-body font-bold text-lg leading-tight text-foreground">
                  {lesson.title}
                </CardTitle>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-4 p-4 pt-0">
                <Button 
                  onClick={() => openModal(lesson)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 group"
                >
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Assistir Aula
                </Button>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={`complete-${lesson.id}`}
                    checked={isCompleted}
                    onCheckedChange={() => handleToggleComplete(lesson.id)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground border-primary"
                  />
                  <Label
                    htmlFor={`complete-${lesson.id}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-muted-foreground"
                  >
                    Marcar como concluída
                  </Label>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl bg-background border-primary/30">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary">{selectedLesson?.title}</DialogTitle>
             <DialogDescription>
                Aproveite a aula! Marque como concluída ao terminar.
            </DialogDescription>
          </DialogHeader>
          <div className="aspect-video overflow-hidden rounded-lg mt-4">
            {selectedLesson && <VideoPlayer videoId={selectedLesson.id} />}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
