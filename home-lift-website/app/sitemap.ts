import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://kvm-home-lift-website.vercel.app/",
      lastModified: new Date(),
    },
  ];
}