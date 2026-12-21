import sharp from 'sharp';
import { getHomepagePoster, shareImageSize } from '../../lib/homepage-poster';

export const dynamicParams = false;

export async function generateStaticParams() {
  const { shareFile } = await getHomepagePoster();
  return [{ file: shareFile }];
}

export async function GET(_request: Request, { params }: { params: { file: string } }) {
  const { bytes, shareFile } = await getHomepagePoster();
  if (params.file !== shareFile) {
    return new Response(null, { status: 404 });
  }

  // Keep the full poster inside the center square for apps that crop to a thumbnail.
  const posterMaxSize = shareImageSize.height - 48;
  const [background, poster] = await Promise.all([
    sharp(bytes)
      .autoOrient()
      .resize({ ...shareImageSize, fit: 'cover' })
      .flatten({ background: '#fbf7eb' })
      .blur(48)
      .linear(0.38, 145)
      .png()
      .toBuffer(),
    sharp(bytes)
      .autoOrient()
      .resize({ width: posterMaxSize, height: posterMaxSize, fit: 'inside' })
      .png()
      .toBuffer(),
  ]);
  const jpeg = await sharp(background)
    .composite([{ input: poster, gravity: 'center' }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
}
