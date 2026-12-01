import type { NextConfig } from "next";

const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "vikas-pandey-portfolio";
const isProjectPage = process.env.GITHUB_ACTIONS === "true" && repo !== `${process.env.GITHUB_REPOSITORY?.split("/")[0]}.github.io`;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(isProjectPage ? { basePath: `/${repo}`, assetPrefix: `/${repo}/` } : {}),
};

export default nextConfig;