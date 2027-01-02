import { existsSync } from "node:fs";
import path from "node:path";

// True when a lesson's recording has been added to public/.
// Checked while the pages are built, so a new mp3 shows up after the next build (in `npm run dev`, on refresh).
export function hasRecording(src: string): boolean {
  return existsSync(path.join(process.cwd(), "public", src));
}
