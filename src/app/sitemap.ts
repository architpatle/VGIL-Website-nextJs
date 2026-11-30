
import type { MetadataRoute } from "next";

import { PRODUCTS_DATA } from "@/data/productsData";
import { SERVICES_DATA } from "@/data/servicesData";
import { INVESTORS_DATA } from "@/data/investorsData";
import { RESOURCE_DATA } from "@/data/resourceData";
import jobs from "@/data/jobsData";

const BASE_URL = "https://www.vgipl.com";

const STATIC_ROUTES = [
  "",
  "/about",
  "/ai",
  "/contact",
  "/disclaimer",
  "/ipo",
  "/policies",
  "/privacy",
  "/terms",
  "/careers/career-path",
  "/careers/meet-our-people",
  "/careers/why-join",
  "/investors/board-and-management",
];

const BLOG_SLUGS = [
  "erp-what-is",
  "erp-advantages",
  "vpn-what-is",
  "cbs-for-banks",
  "ai-banking-reshape",
  "banking-security-platform",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const dynamicRoutes = [
    ...PRODUCTS_DATA.map((item) => `/products/${item.slug}`),
    ...SERVICES_DATA.map((item) => `/services/${item.slug}`),
    ...INVESTORS_DATA.map((item) => `/investors/${item.slug}`),
    ...RESOURCE_DATA.map((item) => `/resource/${item.slug}`),
    ...BLOG_SLUGS.map((slug) => `/blog/${slug}`),
    ...Object.keys(jobs).map((slug) => `/careers/${slug}`),
  ];

  const uniqueRoutes = [...new Set([...STATIC_ROUTES, ...dynamicRoutes])];

  return uniqueRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}
