import type { ProblemCategory } from '@/types';
import { IntegrationUnavailableError, type ServiceAvailability } from './errors';

export interface CommunityCategoryAggregate {
  category: ProblemCategory;
  count: number;
}

export interface CommunityAnalyticsSnapshot {
  totalAnonymizedReports: number;
  byCategory: CommunityCategoryAggregate[];
  updatedAtIso: string;
}

/**
 * Contract for anonymized community analytics (Stage 2+).
 */
export interface AnalyticsService {
  getAvailability(): ServiceAvailability;
  getCommunitySnapshot(): Promise<CommunityAnalyticsSnapshot>;
}

export const stage1AnalyticsService: AnalyticsService = {
  getAvailability() {
    return {
      configured: false,
      stageNote: 'Community analytics will be aggregated from Firestore in Stage 2+.',
    };
  },
  async getCommunitySnapshot() {
    throw new IntegrationUnavailableError('AnalyticsService');
  },
};
