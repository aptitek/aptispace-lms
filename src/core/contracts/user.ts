import { z } from "zod";
import { UserRoleSchema } from "./auth";

export const UserAffiliationSchema = z.object({
  id: z.string().min(1),
  institutionId: z.string().min(1),
  institutionName: z.string().min(1).max(160),
  cohortId: z.string().nullable(),
  cohortName: z.string().nullable(),
  role: UserRoleSchema,
});
export type UserAffiliationDto = z.infer<typeof UserAffiliationSchema>;

export const AuthenticatedUserSchema = z.object({
  id: z.string().min(1),
  email: z.email(),
  firstName: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  displayName: z.string().min(1).max(160),
  avatarUrl: z.string().max(300).nullable(),
  globalRole: UserRoleSchema,
  affiliations: z.array(UserAffiliationSchema),
});
export type AuthenticatedUser = z.infer<typeof AuthenticatedUserSchema>;

export const UpdateProfileInputSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  displayName: z.string().trim().min(1).max(160),
});
export type UpdateProfileInput = z.infer<typeof UpdateProfileInputSchema>;
