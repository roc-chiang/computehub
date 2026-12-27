import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://computehub.pardpro.ca";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/billing/",
          "/costs/",
          "/dashboard/",
          "/deploy/",
          "/invitations/",
          "/login/",
          "/organizations/",
          "/projects/",
          "/settings/",
          "/tickets/",
          "/api/",
          "/_next/static/media/",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
