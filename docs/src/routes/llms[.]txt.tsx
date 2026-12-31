import { createFileRoute } from "@tanstack/react-router";
import { generateLlmsTxt } from "@/lib/docs/registry";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () => {
        return new Response(generateLlmsTxt(), {
          status: 200,
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Cache-Control": "public, max-age=300",
          },
        });
      },
    },
  },
});
