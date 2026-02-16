
export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Comment {
  id: number;
  user: string;
  text: string;
  time: string;
  avatar: string;
}

export interface UserSubmission {
  name: string;
  email: string;
  telegram?: string;
  score: number;
  referralCount: number;
  bonusEntries: boolean;
}
