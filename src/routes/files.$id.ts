import { createFileRoute } from "@tanstack/react-router";
import { readFile } from "@/cms/api";

export const Route = createFileRoute("/files/$id")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const row = await readFile(params.id);
        if (!row) return new Response("Not found", { status: 404 });
        const bytes = Buffer.from(row.data_b64, "base64");
        return new Response(bytes, {
          headers: {
            "content-type": row.mime || "application/octet-stream",
            "content-disposition": `attachment; filename*=UTF-8''${encodeURIComponent(row.filename)}`,
          },
        });
      },
    },
  },
});
