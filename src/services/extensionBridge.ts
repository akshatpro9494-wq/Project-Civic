import type {
  BrowserTarget,
  ExtensionConnectionStatus,
  ExtensionFillResult,
  ExtensionHandoff,
} from '@/types';
import { IntegrationUnavailableError, type ServiceAvailability } from './errors';

/**
 * Contract for communicating with companion browser extensions (Opera GX, Chrome, Edge).
 */
export interface ExtensionBridge {
  getAvailability(): ServiceAvailability;
  detectConnection(target: BrowserTarget): Promise<ExtensionConnectionStatus>;
  sendApprovedHandoff(handoff: ExtensionHandoff): Promise<ExtensionFillResult>;
}

export const stage1ExtensionBridge: ExtensionBridge = {
  getAvailability() {
    return {
      configured: false,
      stageNote: 'Extension packages and runtime messaging are pending Stage 2+ build.',
    };
  },
  async detectConnection() {
    return 'unavailable';
  },
  async sendApprovedHandoff() {
    throw new IntegrationUnavailableError('ExtensionBridge');
  },
};
