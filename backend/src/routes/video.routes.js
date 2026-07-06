import { Router } from 'express';
import { readdirSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, '../../data/video');

export const videoRouter = Router();

videoRouter.get('/', (_req, res) => {
  let files = [];
  try {
    files = readdirSync(dataDir)
      .filter((f) => f.endsWith('.mp4') || f.endsWith('.webm'))
      .map((name) => {
        const stats = statSync(join(dataDir, name));
        return {
          name,
          url: `/data/video/${name}`,
          size: stats.size,
          codec: name.endsWith('.webm') ? 'vp9' : 'h264',
        };
      });
  } catch {
    /* no files */
  }

  res.json({
    files,
    active: files[0]?.name || null,
    streamUrl: null,
  });
});
