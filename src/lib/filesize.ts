import { statSync } from 'node:fs';
import path from 'node:path';

// Size of a file in public/ (e.g. '/docs/medical-form.pdf'), formatted for people on mobile data. Runs at build time.
export function fileSize(publicPath: string): string | undefined {
  try {
    const bytes = statSync(path.join(process.cwd(), 'public', publicPath)).size;
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  } catch {
    return undefined;
  }
}
