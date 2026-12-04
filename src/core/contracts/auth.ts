import { z } from "zod";
import { APP_ERROR_CODES, ERROR_SEVERITIES } from "../errors/app-error";

export const UserRoleSchema = z.enum(["admin", "instructor", "student"]);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const LoginInputSchema = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  password: z.string().min(8).max(128),
  redirectTo: z
    .string()
    .trim()
    .max(200)
    .refine((val) => val.startsWith("/") && !val.startsWith("//"), {
      error: "Redirect path must be relative",
    })
    .optional(),
});
export type LoginInput = z.infer<typeof LoginInputSchema>;

export const ActiveSessionSummarySchema = z.object({
  id: z.string().min(1),
  deviceLabel: z.string().max(120),
  issuedAt: z.number().int().nonnegative(),
  expiresAt: z.number().int().nonnegative(),
  lastExtendedAt: z.number().int().nonnegative(),
  isCurrent: z.boolean(),
});
export type ActiveSessionSummary = z.infer<typeof ActiveSessionSummarySchema>;

export const RevokeSessionsInputSchema = z.object({
  intent: z.enum(["revoke_others", "revoke_single"]),
  targetSessionId: z.string().min(1).max(64).optional(),
});
export type RevokeSessionsInput = z.infer<typeof RevokeSessionsInputSchema>;

export const AppErrorWireSchema = z.object({
  code: z.enum(APP_ERROR_CODES),
  i18nKey: z.string().min(1).max(120),
  severity: z.enum(ERROR_SEVERITIES),
  recoverable: z.boolean(),
  traceId: z.string().min(4).max(80),
  timestamp: z.number().int().nonnegative(),
  context: z
    .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
    .optional(),
});

export function createResultSchema<TSchema extends z.ZodType>(dataSchema: TSchema) {
  return z.discriminatedUnion("ok", [
    z.object({ ok: z.literal(true), data: dataSchema }),
    z.object({ ok: z.literal(false), error: AppErrorWireSchema }),
  ]);
}
