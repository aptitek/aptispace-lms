import type { LoaderFunctionArgs } from "react-router";
import { createAppError } from "../../src/core/errors/app-error";
import { resolveWorkerBindings } from "../../src/server/context";
import {
  jsonErrorResponse,
  runSafeServerHandler,
} from "../../src/server/http-helpers";
import { readAvatarFromR2 } from "../../src/server/storage/r2";

export async function loader({ params, context }: LoaderFunctionArgs) {
  return runSafeServerHandler("/api/avatars", async () => {
    const userId = params.userId ?? "";
    const fileId = params.fileId ?? "";
    if (!userId || !fileId) {
      return jsonErrorResponse(createAppError({ code: "STORAGE_INVALID_ASSET" }));
    }

    const bindingsRes = resolveWorkerBindings(context);
    if (!bindingsRes.ok) return jsonErrorResponse(bindingsRes.error);

    const avatarRes = await readAvatarFromR2(
      bindingsRes.data.env.STORAGE_BUCKET,
      userId,
      fileId,
    );
    if (!avatarRes.ok) {
      return jsonErrorResponse(avatarRes.error);
    }

    return new Response(avatarRes.data.bytes, {
      status: 200,
      headers: {
        "Content-Type": avatarRes.data.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  });
}
