import type { ProblemAnalysis, ProblemInput } from '@/types';
import { IntegrationUnavailableError, type ServiceAvailability } from './errors';

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAtIso: string;
}

export interface AssistantThread {
  id: string;
  title: string;
  messages: AssistantMessage[];
  updatedAtIso: string;
}

/**
 * Contract for server-side Claude AI integration (to be implemented via Cloud Run / Node.js in AI Studio).
 * Never call Anthropic APIs directly from client-side code.
 */
export interface AIProvider {
  getAvailability(): ServiceAvailability;
  analyzeProblem(input: ProblemInput): Promise<ProblemAnalysis>;
  sendAssistantMessage(threadId: string, message: string): Promise<AssistantMessage>;
}

export const stage1AIProvider: AIProvider = {
  getAvailability() {
    return {
      configured: false,
      stageNote: 'Server-side Claude integration will be connected in Google AI Studio.',
    };
  },
  async analyzeProblem() {
    throw new IntegrationUnavailableError('AIProvider');
  },
  async sendAssistantMessage() {
    throw new IntegrationUnavailableError('AIProvider');
  },
};
