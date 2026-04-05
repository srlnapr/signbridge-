import { DEMO_LESSONS, DEMO_QUIZZES } from "@/lib/demo-data";
import { QuizClient } from "@/components/quiz/QuizClient";

export default function StudentQuizPage() {
  return <QuizClient lessons={DEMO_LESSONS} quizzes={DEMO_QUIZZES} />;
}
