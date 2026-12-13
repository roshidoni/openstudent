import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactCompiler: true,
  redirects() {
    return ["toolkit", "atlas", "daftar", "savol", "jadval", "yol", "xat", "kadr", "puls", "puls-final", "puls-stage"].map((slug) => ({
      source: `/start/${slug}`,
      destination: "/start",
      permanent: slug === "toolkit" || slug === "puls",
    }));
  },
  // Keep metadata blocking in <head> for all user agents. Streaming metadata
  // injects title/meta into a hidden body node and React hoists them, which
  // removes and re-inserts those tags and looks like flicker in DevTools.
  htmlLimitedBots: /.*/,
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
