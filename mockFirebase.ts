
import { UserSubmission } from '../types';

/**
 * In a real-world scenario, you would use the Firebase SDK here.
 * For this demo, we simulate the storage logic using LocalStorage.
 */
class MockFirebaseService {
  private STORAGE_KEY = 'quiz_giveaway_submissions';

  async saveSubmission(submission: UserSubmission): Promise<void> {
    const existing = this.getSubmissions();
    const isDuplicate = existing.some(s => s.email === submission.email);
    
    if (isDuplicate) {
      throw new Error('আপনি ইতিমদ্ধে একবার অংশগ্রহণ করেছেন!');
    }

    existing.push(submission);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(existing));
    
    // Simulate network delay
    return new Promise(resolve => setTimeout(resolve, 800));
  }

  getSubmissions(): UserSubmission[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  getReferralCount(userId: string): number {
    const data = localStorage.getItem(`referrals_${userId}`);
    return data ? parseInt(data, 10) : 0;
  }

  incrementReferral(userId: string): void {
    const current = this.getReferralCount(userId);
    localStorage.setItem(`referrals_${userId}`, (current + 1).toString());
  }
}

export const mockFirebase = new MockFirebaseService();
