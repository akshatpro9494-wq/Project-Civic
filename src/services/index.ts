export { IntegrationUnavailableError } from './errors';
export type { ServiceAvailability } from './errors';
export { stage1AIProvider } from './aiProvider';
export type { AIProvider, AssistantMessage, AssistantThread } from './aiProvider';
export { stage1AuthProvider } from './authProvider';
export type { AuthProvider, AuthSession } from './authProvider';
export { stage1ReportRepository } from './reportRepository';
export type { ReportRepository } from './reportRepository';
export { stage1ResourceRepository } from './resourceRepository';
export type { ResourceQuery, ResourceRepository } from './resourceRepository';
export { stage1GrievanceService } from './grievanceService';
export type { GrievanceService } from './grievanceService';
export { stage1ExtensionBridge } from './extensionBridge';
export type { ExtensionBridge } from './extensionBridge';
export { stage1AnalyticsService } from './analyticsService';
export type {
  AnalyticsService,
  CommunityAnalyticsSnapshot,
  CommunityCategoryAggregate,
} from './analyticsService';
