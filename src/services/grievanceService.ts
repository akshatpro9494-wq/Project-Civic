import type { GrievanceDraft, PortalMetadata, ProblemInput } from '@/types';
import { IntegrationUnavailableError, type ServiceAvailability } from './errors';

/**
 * Contract for AI-assisted grievance drafting and jurisdiction portal resolution (Stage 2+).
 */
export interface GrievanceService {
  getAvailability(): ServiceAvailability;
  generateDraft(input: ProblemInput): Promise<GrievanceDraft>;
  resolvePortal(draft: GrievanceDraft): Promise<PortalMetadata | null>;
}

export const stage1GrievanceService: GrievanceService = {
  getAvailability() {
    return {
      configured: false,
      stageNote: 'Grievance drafting and portal resolution will be connected in AI Studio.',
    };
  },
  async generateDraft() {
    throw new IntegrationUnavailableError('GrievanceService');
  },
  async resolvePortal() {
    throw new IntegrationUnavailableError('GrievanceService');
  },
};
