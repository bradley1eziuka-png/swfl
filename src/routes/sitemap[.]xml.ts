import { createFileRoute } from "@tanstack/react-router";
import { indexingEnabled, siteUrl, sitemapPaths } from "@/lib/seo";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        // No sitemap until a production domain is connected.
        if (!indexingEnabled) return new Response("Not found", { status: 404 });
        const urls = sitemapPaths
          .map(
            (p) => `  <url><loc>${siteUrl}${p === "/" ? "/" : p}</loc></url>`,
          )
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        return new Response(xml, {
          headers: { "content-type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
