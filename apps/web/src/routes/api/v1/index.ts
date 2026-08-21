import { createFileRoute } from "@tanstack/react-router";
import { handleApi } from "@meridian/api";

export const Route = createFileRoute("/api/v1/")({
  server: {
    handlers: {
      GET: ({ request }) => handleApi(request),
    },
  },
});
