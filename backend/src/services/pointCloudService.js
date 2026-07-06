import { readdirSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, '../../data/pointcloud');

export class PointCloudService {
  getFiles() {
    try {
      return readdirSync(dataDir)
        .filter((f) => f.endsWith('.pcd'))
        .map((name) => {
          const stats = statSync(join(dataDir, name));
          return { name, size: stats.size };
        });
    } catch {
      return [];
    }
  }

  getActiveFile() {
    const files = this.getFiles();
    return files[0] || null;
  }
}
