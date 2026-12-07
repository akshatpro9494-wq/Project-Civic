import { z } from 'zod';

export const CONTRACT_VERSION = '1.0.0' as const;

export const ProblemCategorySchema = z.enum([
  'education',
  'health_awareness',
  'public_safety',
  'civic_issues',
  'other',
]);
export type ProblemCategory = z.infer<typeof ProblemCategorySchema>;

export const UrgencyStateSchema = z.enum([
  'routine',
  'time_sensitive',
  'emergency',
  'uncertain',
]);
export type UrgencyState = z.infer<typeof UrgencyStateSchema>;

export const LanguageCodeSchema = z.enum(['en', 'hi', 'hinglish']);
export type LanguageCode = z.infer<typeof LanguageCodeSchema>;

export const ProblemInputSchema = z.object({
  contractVersion: z.literal(CONTRACT_VERSION),
  id: z.string().min(1),
  description: z.string().trim().min(1).max(4000),
  preferredLanguage: LanguageCodeSchema.default('en'),
  locationHint: z.string().trim().max(200).optional(),
  createdAtIso: z.string().datetime(),
});
export type ProblemInput = z.infer<typeof ProblemInputSchema>;

export const ActionStepSchema = z.object({
  stepNumber: z.number().int().min(1).max(3),
  title: z.string().min(1),
  summary: z.string().min(1),
  estimatedEffort: z.string().optional(),
  requiresExternalPortal: z.boolean().default(false),
});
export type ActionStep = z.infer<typeof ActionStepSchema>;

export const ProblemAnalysisSchema = z.object({
  contractVersion: z.literal(CONTRACT_VERSION),
  problemId: z.string().min(1),
  category: ProblemCategorySchema,
  urgency: UrgencyStateSchema,
  summary: z.string().min(1),
  actionSteps: z.array(ActionStepSchema).min(1).max(3),
  safetyNotice: z.string().optional(),
  generatedAtIso: z.string().datetime(),
});
export type ProblemAnalysis = z.infer<typeof ProblemAnalysisSchema>;

export const VerifiedResourceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: ProblemCategorySchema,
  jurisdiction: z.string().min(1),
  description: z.string().min(1),
  officialUrl: z.string().url().optional(),
  helplineNumber: z.string().optional(),
  verifiedAtIso: z.string().datetime(),
});
export type VerifiedResource = z.infer<typeof VerifiedResourceSchema>;

export const GrievanceStatusSchema = z.enum([
  'local_draft',
  'ready_for_review',
  'ready_for_handoff',
  'official_portal_opened',
  'partially_filled',
  'awaiting_verification',
  'user_reported_submission',
  'officially_confirmed_submission',
]);
export type GrievanceStatus = z.infer<typeof GrievanceStatusSchema>;

export const PortalMetadataSchema = z.object({
  adapterId: z.string().min(1),
  portalName: z.string().min(1),
  jurisdiction: z.string().min(1),
  officialUrl: z.string().url(),
  compatibilityStatus: z.enum(['unverified', 'verified', 'deprecated']),
  requiresManualOtpOrCaptcha: z.literal(true),
});
export type PortalMetadata = z.infer<typeof PortalMetadataSchema>;

export const GrievanceDraftSchema = z.object({
  contractVersion: z.literal(CONTRACT_VERSION),
  id: z.string().min(1),
  problemId: z.string().min(1),
  category: ProblemCategorySchema,
  subject: z.string().trim().min(1).max(240),
  narrative: z.string().trim().min(1).max(5000),
  location: z.object({
    state: z.string().optional(),
    district: z.string().optional(),
    locality: z.string().optional(),
  }),
  status: GrievanceStatusSchema,
  targetPortal: PortalMetadataSchema.optional(),
  citizenApprovedForHandoff: z.boolean().default(false),
  updatedAtIso: z.string().datetime(),
});
export type GrievanceDraft = z.infer<typeof GrievanceDraftSchema>;
