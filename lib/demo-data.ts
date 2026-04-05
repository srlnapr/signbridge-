import { User, Lesson, QuizResult, StudentProgress } from '@/types'

export const demoUsers: User[] = [
  { id: 'admin-1', email: 'admin@signbridge.com', full_name: 'Admin SignBridge', role: 'admin', avatar_url: undefined, created_at: '2024-01-01T00:00:00Z' },
  { id: 'teacher-1', email: 'teacher1@signbridge.com', full_name: 'Budi Santoso', role: 'teacher', avatar_url: undefined, created_at: '2024-01-02T00:00:00Z' },
  { id: 'teacher-2', email: 'teacher2@signbridge.com', full_name: 'Siti Rahayu', role: 'teacher', avatar_url: undefined, created_at: '2024-01-03T00:00:00Z' },
  { id: 'student-1', email: 'student1@signbridge.com', full_name: 'Andi Pratama', role: 'student', avatar_url: undefined, created_at: '2024-01-04T00:00:00Z' },
  { id: 'student-2', email: 'student2@signbridge.com', full_name: 'Dewi Anggraini', role: 'student', avatar_url: undefined, created_at: '2024-01-05T00:00:00Z' },
  { id: 'student-3', email: 'student3@signbridge.com', full_name: 'Rizki Firmansyah', role: 'student', avatar_url: undefined, created_at: '2024-01-06T00:00:00Z' },
  { id: 'student-4', email: 'student4@signbridge.com', full_name: 'Putri Wulandari', role: 'student', avatar_url: undefined, created_at: '2024-01-07T00:00:00Z' },
]

export const demoLessons: Lesson[] = [
  {
    id: 'lesson-1', title: 'Introduction to Fractions', description: 'Learn the basics of fractions including numerator, denominator, and simple operations.', subject: 'Mathematics', class_level: 'Grade 4',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail_url: undefined, teacher_id: 'teacher-1', teacher_name: 'Budi Santoso', duration: 1800, is_published: true, created_at: '2024-02-01T00:00:00Z',
    ai_summary: 'This lesson covers the fundamental concepts of fractions. Students will learn what fractions represent, how to identify the numerator and denominator, and how to perform simple fraction operations.',
    subtitles: [
      { id: 's1', lesson_id: 'lesson-1', start_time: 0, end_time: 5, text: 'Welcome to Introduction to Fractions.' },
      { id: 's2', lesson_id: 'lesson-1', start_time: 5, end_time: 12, text: 'A fraction represents a part of a whole.' },
      { id: 's3', lesson_id: 'lesson-1', start_time: 12, end_time: 20, text: 'The top number is called the numerator.' },
      { id: 's4', lesson_id: 'lesson-1', start_time: 20, end_time: 28, text: 'The bottom number is called the denominator.' },
    ],
    vocabulary: [
      { id: 'v1', lesson_id: 'lesson-1', word: 'Fraction', definition: 'A number that represents part of a whole, written as one number over another.' },
      { id: 'v2', lesson_id: 'lesson-1', word: 'Numerator', definition: 'The top number in a fraction that shows how many parts are taken.' },
      { id: 'v3', lesson_id: 'lesson-1', word: 'Denominator', definition: 'The bottom number in a fraction that shows the total number of equal parts.' },
    ],
    quiz_questions: [
      { id: 'q1', lesson_id: 'lesson-1', question: 'In the fraction 3/4, what is the numerator?', options: ['4', '3', '7', '1'], correct_answer: 1, explanation: 'The numerator is the top number in a fraction, which is 3.' },
      { id: 'q2', lesson_id: 'lesson-1', question: 'What does the denominator represent?', options: ['Parts taken', 'Total equal parts', 'The whole number', 'The fraction value'], correct_answer: 1, explanation: 'The denominator is the total number of equal parts.' },
      { id: 'q3', lesson_id: 'lesson-1', question: 'Which fraction is equal to one half?', options: ['2/4', '1/3', '3/4', '2/3'], correct_answer: 0, explanation: '2/4 simplifies to 1/2 since both numerator and denominator are divisible by 2.' },
    ],
  },
  {
    id: 'lesson-2', title: 'Descriptive Text in Bahasa Indonesia', description: 'Understanding and writing descriptive texts about objects, places, and people.', subject: 'Bahasa Indonesia', class_level: 'Grade 5',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail_url: undefined, teacher_id: 'teacher-2', teacher_name: 'Siti Rahayu', duration: 2400, is_published: true, created_at: '2024-02-05T00:00:00Z',
    ai_summary: 'This lesson introduces descriptive text writing in Bahasa Indonesia.',
    subtitles: [
      { id: 's5', lesson_id: 'lesson-2', start_time: 0, end_time: 6, text: 'Selamat datang di pelajaran Teks Deskriptif.' },
      { id: 's6', lesson_id: 'lesson-2', start_time: 6, end_time: 14, text: 'Teks deskriptif menggambarkan ciri-ciri suatu objek.' },
    ],
    vocabulary: [
      { id: 'v4', lesson_id: 'lesson-2', word: 'Deskriptif', definition: 'Bersifat menggambarkan atau melukiskan sesuatu secara terperinci.' },
      { id: 'v5', lesson_id: 'lesson-2', word: 'Identifikasi', definition: 'Bagian pertama teks deskriptif yang memperkenalkan objek.' },
    ],
    quiz_questions: [
      { id: 'q4', lesson_id: 'lesson-2', question: 'Apa tujuan utama teks deskriptif?', options: ['Menceritakan pengalaman', 'Menggambarkan objek secara detail', 'Memberi instruksi', 'Menyampaikan pendapat'], correct_answer: 1, explanation: 'Teks deskriptif bertujuan menggambarkan objek secara terperinci.' },
    ],
  },
  {
    id: 'lesson-3', title: 'Photosynthesis Process', description: 'How plants make food using sunlight, water, and carbon dioxide.', subject: 'Science', class_level: 'Grade 5',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail_url: undefined, teacher_id: 'teacher-1', teacher_name: 'Budi Santoso', duration: 2100, is_published: true, created_at: '2024-02-10T00:00:00Z',
    ai_summary: 'Students will learn about photosynthesis - the process plants use to convert light energy into chemical energy stored as glucose.',
    subtitles: [
      { id: 's7', lesson_id: 'lesson-3', start_time: 0, end_time: 7, text: 'Today we learn about photosynthesis.' },
      { id: 's8', lesson_id: 'lesson-3', start_time: 7, end_time: 15, text: 'Plants use sunlight to make their own food.' },
    ],
    vocabulary: [
      { id: 'v6', lesson_id: 'lesson-3', word: 'Photosynthesis', definition: 'The process by which plants use sunlight, water and CO2 to produce oxygen and energy (glucose).' },
      { id: 'v7', lesson_id: 'lesson-3', word: 'Chlorophyll', definition: 'The green pigment in plants that captures light energy.' },
      { id: 'v8', lesson_id: 'lesson-3', word: 'Glucose', definition: 'A simple sugar produced by photosynthesis that plants use as food.' },
    ],
    quiz_questions: [
      { id: 'q5', lesson_id: 'lesson-3', question: 'What do plants need for photosynthesis?', options: ['Sunlight only', 'Water only', 'Sunlight, water, and CO2', 'Oxygen and sunlight'], correct_answer: 2, explanation: 'Plants need sunlight, water, and carbon dioxide for photosynthesis.' },
      { id: 'q6', lesson_id: 'lesson-3', question: 'What is chlorophyll?', options: ['A type of food', 'Green pigment in leaves', 'A gas', 'Type of root'], correct_answer: 1, explanation: 'Chlorophyll is the green pigment found in plant leaves.' },
    ],
  },
  {
    id: 'lesson-4', title: 'Indonesian Geography', description: "Overview of Indonesia's geography including islands, provinces, and natural resources.", subject: 'Social Studies', class_level: 'Grade 4',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail_url: undefined, teacher_id: 'teacher-2', teacher_name: 'Siti Rahayu', duration: 1500, is_published: true, created_at: '2024-02-15T00:00:00Z',
    ai_summary: "An overview of Indonesia's geographic features.",
    subtitles: [],
    vocabulary: [
      { id: 'v9', lesson_id: 'lesson-4', word: 'Archipelago', definition: 'A group or chain of islands.' },
      { id: 'v10', lesson_id: 'lesson-4', word: 'Province', definition: 'An administrative division of a country.' },
    ],
    quiz_questions: [
      { id: 'q7', lesson_id: 'lesson-4', question: 'How many islands does Indonesia approximately have?', options: ['1,000', '5,000', '17,000', '50,000'], correct_answer: 2, explanation: "Indonesia has approximately 17,000 islands." },
    ],
  },
  {
    id: 'lesson-5', title: 'Addition and Subtraction of Decimals', description: 'Learn how to add and subtract decimal numbers with practical examples.', subject: 'Mathematics', class_level: 'Grade 5',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail_url: undefined, teacher_id: 'teacher-1', teacher_name: 'Budi Santoso', duration: 1200, is_published: true, created_at: '2024-02-20T00:00:00Z',
    ai_summary: 'This lesson covers decimal operations focusing on addition and subtraction.',
    subtitles: [],
    vocabulary: [{ id: 'v11', lesson_id: 'lesson-5', word: 'Decimal', definition: 'A number written with a decimal point, representing a fraction of 10.' }],
    quiz_questions: [{ id: 'q8', lesson_id: 'lesson-5', question: 'What is 1.5 + 2.3?', options: ['3.8', '3.5', '4.0', '2.8'], correct_answer: 0, explanation: '1.5 + 2.3 = 3.8' }],
  },
  {
    id: 'lesson-6', title: 'Food Chains and Ecosystems', description: 'Understanding food chains, food webs, and ecosystem balance.', subject: 'Science', class_level: 'Grade 6',
    video_url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnail_url: undefined, teacher_id: 'teacher-2', teacher_name: 'Siti Rahayu', duration: 2700, is_published: false, created_at: '2024-02-25T00:00:00Z',
    ai_summary: 'Explores the relationships between organisms in an ecosystem through food chains and food webs.',
    subtitles: [],
    vocabulary: [
      { id: 'v12', lesson_id: 'lesson-6', word: 'Food Chain', definition: 'A sequence showing how energy passes from one organism to another.' },
      { id: 'v13', lesson_id: 'lesson-6', word: 'Producer', definition: 'An organism that makes its own food through photosynthesis.' },
      { id: 'v14', lesson_id: 'lesson-6', word: 'Consumer', definition: 'An organism that eats other organisms for energy.' },
    ],
    quiz_questions: [{ id: 'q9', lesson_id: 'lesson-6', question: 'What is a producer in a food chain?', options: ['An animal that hunts', 'A plant that makes its own food', 'A decomposer', 'A carnivore'], correct_answer: 1, explanation: 'Producers are plants that make their own food through photosynthesis.' }],
  },
]

export const demoQuizResults: QuizResult[] = [
  { id: 'qr1', student_id: 'student-1', lesson_id: 'lesson-1', score: 3, total_questions: 3, answers: [1, 1, 0], completed_at: '2024-03-01T10:00:00Z' },
  { id: 'qr2', student_id: 'student-1', lesson_id: 'lesson-2', score: 1, total_questions: 1, answers: [1], completed_at: '2024-03-03T11:00:00Z' },
  { id: 'qr3', student_id: 'student-1', lesson_id: 'lesson-3', score: 2, total_questions: 2, answers: [2, 1], completed_at: '2024-03-05T09:00:00Z' },
  { id: 'qr4', student_id: 'student-2', lesson_id: 'lesson-1', score: 2, total_questions: 3, answers: [0, 1, 0], completed_at: '2024-03-02T10:00:00Z' },
  { id: 'qr5', student_id: 'student-2', lesson_id: 'lesson-3', score: 1, total_questions: 2, answers: [2, 0], completed_at: '2024-03-06T14:00:00Z' },
  { id: 'qr6', student_id: 'student-3', lesson_id: 'lesson-1', score: 1, total_questions: 3, answers: [0, 0, 0], completed_at: '2024-03-04T16:00:00Z' },
]

export const demoStudentProgress: StudentProgress[] = [
  { id: 'sp1', student_id: 'student-1', lesson_id: 'lesson-1', lesson_title: 'Introduction to Fractions', subject: 'Mathematics', progress_percent: 100, last_watched_at: '2024-03-01T10:00:00Z', completed: true, quiz_score: 100 },
  { id: 'sp2', student_id: 'student-1', lesson_id: 'lesson-2', lesson_title: 'Descriptive Text in Bahasa Indonesia', subject: 'Bahasa Indonesia', progress_percent: 100, last_watched_at: '2024-03-03T11:00:00Z', completed: true, quiz_score: 100 },
  { id: 'sp3', student_id: 'student-1', lesson_id: 'lesson-3', lesson_title: 'Photosynthesis Process', subject: 'Science', progress_percent: 75, last_watched_at: '2024-03-05T09:00:00Z', completed: false, quiz_score: 100 },
  { id: 'sp4', student_id: 'student-1', lesson_id: 'lesson-4', lesson_title: 'Indonesian Geography', subject: 'Social Studies', progress_percent: 30, last_watched_at: '2024-03-07T15:00:00Z', completed: false },
  { id: 'sp5', student_id: 'student-2', lesson_id: 'lesson-1', lesson_title: 'Introduction to Fractions', subject: 'Mathematics', progress_percent: 100, last_watched_at: '2024-03-02T10:00:00Z', completed: true, quiz_score: 67 },
  { id: 'sp6', student_id: 'student-2', lesson_id: 'lesson-3', lesson_title: 'Photosynthesis Process', subject: 'Science', progress_percent: 60, last_watched_at: '2024-03-06T14:00:00Z', completed: false, quiz_score: 50 },
  { id: 'sp7', student_id: 'student-3', lesson_id: 'lesson-1', lesson_title: 'Introduction to Fractions', subject: 'Mathematics', progress_percent: 100, last_watched_at: '2024-03-04T16:00:00Z', completed: true, quiz_score: 33 },
  { id: 'sp8', student_id: 'student-4', lesson_id: 'lesson-2', lesson_title: 'Descriptive Text in Bahasa Indonesia', subject: 'Bahasa Indonesia', progress_percent: 45, last_watched_at: '2024-03-08T09:00:00Z', completed: false },
]
