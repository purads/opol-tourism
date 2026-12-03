import { cp, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const sourceDir = path.resolve('sources');
const publicDir = path.resolve('public/sources');
const supported = new Set(['.png', '.jpg', '.jpeg', '.webp', '.mp4']);

await mkdir(publicDir, { recursive: true });
const entries = await readdir(sourceDir, { withFileTypes: true });
let copied = 0;

for (const entry of entries) {
  if (!entry.isFile()) continue;
  const extension = path.extname(entry.name).toLowerCase();
  if (!supported.has(extension)) continue;
  await cp(path.join(sourceDir, entry.name), path.join(publicDir, entry.name));
  copied++;
}

console.log(`Prepared ${copied} source assets in public/sources/.`);
