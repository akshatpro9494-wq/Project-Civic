import type { ProblemCategory, VerifiedResource } from '@/types';
import { IntegrationUnavailableError, type ServiceAvailability } from './errors';

export interface ResourceQuery {
  category?: ProblemCategory;
  jurisdiction?: string;
  searchText?: string;
}

/**
 * Contract for the verified public resource registry (Stage 2+).
 */
export interface ResourceRepository {
  getAvailability(): ServiceAvailability;
  searchResources(query: ResourceQuery): Promise<VerifiedResource[]>;
}

export const stage1ResourceRepository: ResourceRepository = {
  getAvailability() {
    return {
      configured: false,
      stageNote: 'Verified public resource registry will be populated in Stage 2+.',
    };
  },
  async searchResources() {
    throw new IntegrationUnavailableError('ResourceRepository');
  },
};
