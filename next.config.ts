import type { NextConfig } from "next";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isProjectPagesRepo =
  process.env.GITHUB_ACTIONS === "true" &&
  repository.length > 0 &&
  !repository.endsWith(".github.io");
const basePath = isProjectPagesRepo ? `/${repository}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
};

export default nextConfig;
