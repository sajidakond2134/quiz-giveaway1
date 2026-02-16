
import { Question, Comment } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "বাংলাদেশের জাতীয় কবির নাম কী?",
    options: ["রবীন্দ্রনাথ ঠাকুর", "কাজী নজরুল ইসলাম", "জীবনানন্দ দাশ", "জসীমউদ্দীন"],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "৫ + ৭ কত হয়?",
    options: ["১০", "১১", "১২", "১৩"],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "পৃথিবী সূর্যের চারদিকে ঘোরে - এটি কি সত্য?",
    options: ["হ্যাঁ", "না"],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "বাংলাদেশের রাজধানীর নাম কী?",
    options: ["চট্টগ্রাম", "সিলেট", "ঢাকা", "রাজশাহী"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "একটি ত্রিভুজের কয়টি বাহু থাকে?",
    options: ["২টি", "৩টি", "৪টি", "৫টি"],
    correctAnswer: 1
  },
  {
    id: 6,
    question: "কোন প্রাণী উড়তে পারে?",
    options: ["গরু", "হাতি", "পাখি", "মাছ"],
    correctAnswer: 2
  },
  {
    id: 7,
    question: "মানুষের চোখের সংখ্যা কয়টি?",
    options: ["১টি", "২টি", "৩টি", "৪টি"],
    correctAnswer: 1
  },
  {
    id: 8,
    question: "পানির অপর নাম জীবন - সত্য না মিথ্যা?",
    options: ["সত্য", "মিথ্যা"],
    correctAnswer: 0
  },
  {
    id: 9,
    question: "১০ এর অর্ধেক কত?",
    options: ["২", "৪", "৫", "৮"],
    correctAnswer: 2
  },
  {
    id: 10,
    question: "সপ্তাহে কয় দিন থাকে?",
    options: ["৫ দিন", "৬ দিন", "৭ দিন", "৮ দিন"],
    correctAnswer: 2
  }
];

const names = ["রহিম", "করিম", "সুমাইয়া", "আরিফ", "নাসরিন", "তামিম", "ফাহিম", "সাদিয়া", "জাহিদ", "মিম"];
const templates = [
  "প্রশ্নগুলো অনেক সহজ ছিল!",
  "আমি ১০/১০ পেয়েছি 😍",
  "১০ হাজার টাকা জিতলে খুব ভালো হবে!",
  "এই কুইজটা দারুণ হয়েছে!",
  "বন্ধুদের সাথে শেয়ার করলাম!",
  "আশা করি আমি জিতবো। ইনশাআল্লাহ।",
  "অসাধারণ একটি উদ্যোগ!",
  "সবগুলো উত্তর সঠিক দিয়েছি।",
  "খুবই মজার কুইজ ছিল ভাই!",
  "টাকাটা পেলে অনেক উপকার হতো।"
];

export const DEMO_COMMENTS: Comment[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  user: `${names[i % names.length]} ${i + 1}`,
  text: templates[i % templates.length],
  time: `${Math.floor(Math.random() * 24)} ঘণ্টা আগে`,
  avatar: `https://picsum.photos/seed/${i + 50}/100/100`
}));
