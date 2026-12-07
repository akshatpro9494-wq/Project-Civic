import type { GrievanceDraft, GrievanceStatus } from '@/types';
import { IntegrationUnavailableError, type ServiceAvailability } from './errors';

/**
 * Contract for Cloud Firestore citizen report persistence (Stage 2+).
 */
export interface ReportRepository {
  getAvailability(): ServiceAvailability;
  listUserDrafts(uid: string): Promise<GrievanceDraft[]>;
  saveDraft(uid: string, draft: GrievanceDraft): Promise<void>;
  updateStatus(uid: string, draftId: string, status: GrievanceStatus): Promise<void>;
}

export const stage1ReportRepository: ReportRepository = {
  getAvailability() {
    return {
      configured: false,
      stageNote: 'Firestore report persistence is disabled in Stage 1.',
    };
  },
  async listUserDrafts() {
    throw new IntegrationUnavailableError('ReportRepository');
  },
  async saveDraft() {
    throw new IntegrationUnavailableError('ReportRepository');
  },
  async updateStatus() {
    throw new IntegrationUnavailableError('ReportRepository');
  },
};
