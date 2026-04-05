import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock } from "lucide-react";
import { Lesson, LessonProgress } from "@/types";
import { formatDate } from "@/lib/utils";

interface LessonCardProps {
  lesson: Lesson;
  progress?: LessonProgress;
  href: string;
}

export function LessonCard({ lesson, progress, href }: LessonCardProps) {
  const subjectColors: Record<string, string> = {
    Matematika: "bg-blue-100 text-blue-700",
    "Bahasa Indonesia": "bg-green-100 text-green-700",
    IPA: "bg-teal-100 text-teal-700",
    IPS: "bg-orange-100 text-orange-700",
    default: "bg-gray-100 text-gray-700",
  };

  const colorClass = subjectColors[lesson.subject] || subjectColors.default;

  return (
    <Link href={href}>
      <Card className="hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group cursor-pointer">
        {/* Thumbnail */}
        <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-100 rounded-t-2xl flex items-center justify-center">
          <BookOpen size={32} className="text-blue-400" />
        </div>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colorClass}`}>
              {lesson.subject}
            </span>
            <span className="text-xs text-gray-400">{lesson.class_level}</span>
          </div>
          <h3 className="font-semibold text-gray-900 text-sm leading-tight group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
            {lesson.title}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-2 mb-3">{lesson.description}</p>

          {progress !== undefined && (
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-gray-500">Progres</span>
                <span className="text-xs font-medium text-gray-700">{progress.progress_percent}%</span>
              </div>
              <Progress value={progress.progress_percent} className="h-1.5" />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Clock size={12} />
              {formatDate(lesson.created_at)}
            </div>
            {progress?.completed && (
              <Badge variant="success" className="text-xs">Selesai</Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
