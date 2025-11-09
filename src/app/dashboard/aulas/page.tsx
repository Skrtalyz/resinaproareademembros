import { LessonList } from "@/components/lessons/lesson-list";
import { lessons } from "@/lib/lessons";
import { BookOpen } from "lucide-react";

export default function AulasPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <BookOpen className="h-10 w-10 text-primary" />
        <h1 className="font-headline text-4xl md:text-5xl">Aulas do Curso</h1>
      </div>
      <LessonList lessons={lessons} />
    </div>
  );
}
