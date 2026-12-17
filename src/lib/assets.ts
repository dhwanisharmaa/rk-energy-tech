import "server-only";
import fs from "node:fs";
import path from "node:path";

/** True when a file exists under /public. Evaluated at build/render time. */
export function assetExists(publicPath: string | null | undefined): boolean {
  if (!publicPath) return false;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", publicPath.replace(/^\//, "")));
  } catch {
    return false;
  }
}

export const HERO_IMAGE = "/images/brand/RK_Mockup_2_HD.webp";
export const heroImage = () => (assetExists(HERO_IMAGE) ? HERO_IMAGE : null);
