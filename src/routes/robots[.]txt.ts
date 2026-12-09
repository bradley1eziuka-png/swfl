import { createFileRoute } from "@tanstack/react-router";
import { indexingEnabled, siteUrl } from "@/lib/seo";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => {
        const body = indexingEnabled
          ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
          : // No production domain connected yet / preview deployment.
            `User-agent: *\nDisallow: /\n`;
        return new Response(body, {
          headers: { "content-type": "text/plain; charset=utf-8" },
        });
      },
    },
  },
});
