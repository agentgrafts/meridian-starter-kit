import { createFileRoute } from "@tanstack/react-router";
import { handleApi } from "@meridian/api";

/** Same-origin mount of apps/api. Split to :8787 later without changing handlers. */
export const Route = createFileRoute("/api/v1/$")({
  server: {
    handlers: {
      GET: ({ request }) => handleApi(request),
      POST: ({ request }) => handleApi(request),
      PUT: ({ request }) => handleApi(request),
      PATCH: ({ request }) => handleApi(request),
      DELETE: ({ request }) => handleApi(request),
    },
  },
});
