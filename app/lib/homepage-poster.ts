import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { cache } from 'react';
import sharp from 'sharp';

// Update this source when launching a new homepage campaign.
const posterPath = '/images/slinepro-popup.webp';

export const shareImageSize = { width: 1200, height: 630 };

export interface HomepagePoster {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const getHomepagePoster = cache(async () => {
  const bytes = await readFile(join(process.cwd(), 'public', posterPath));
  const { autoOrient } = await sharp(bytes).metadata();
  const version = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
  const poster: HomepagePoster = {
    src: `${posterPath}?v=${version}`,
    width: autoOrient.width,
    height: autoOrient.height,
    alt: 'Prove+ homepage campaign poster',
  };

  return { bytes, poster, shareFile: `popup-${version}.jpg` };
});
