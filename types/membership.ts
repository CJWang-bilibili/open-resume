export type MembershipTier = "free" | "pro" | "enterprise"

export interface UserMembership {
  userId: string
  tier: MembershipTier
  aiQuotaUsed: number
  aiQuotaLimit: number
  expiresAt?: Date
}

export const MEMBERSHIP_LIMITS: Record<MembershipTier, { aiQuota: number }> = {
  free: { aiQuota: 0 },
  pro: { aiQuota: 50 },
  enterprise: { aiQuota: 500 },
}
