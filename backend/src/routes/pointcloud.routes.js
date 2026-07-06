import { Router } from 'express';
import { readdirSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, '../../data/pointcloud');

export const pointcloudRouter = Router();

pointcloudRouter.get('/', (_req, res) => {
  let files = [];
  try {
    files = readdirSync(dataDir)
      .filter((f) => f.endsWith('.pcd'))
      .map((name) => {
        const stats = statSync(join(dataDir, name));
        return {
          name,
          url: `/data/pointcloud/${name}`,
          size: stats.size,
        };
      });
  } catch {
    /* no files */
  }

  res.json({
    files,
    active: files[0]?.name || null,
  });
});
