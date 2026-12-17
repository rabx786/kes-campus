import { supabase } from './supabase';
import { compressImage } from './imageTools';

export type UploadStage = 'compressing' | 'uploading';

export async function uploadImage(file: File, folder: string, onStage?: (stage: UploadStage) => void): Promise<string> {
  onStage?.('compressing');
  const compressed = await compressImage(file);
  onStage?.('uploading');
  const extension = compressed.type === 'image/webp' ? 'webp' : 'jpg';
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${extension}`;
  const { error } = await supabase.storage.from('media').upload(path, compressed, {
    cacheControl: '3600',
    upsert: false,
    contentType: compressed.type,
  });
  if (error) throw error;
  const { data } = supabase.storage.from('media').getPublicUrl(path);
  if (!data?.publicUrl) throw new Error('Upload succeeded but no public URL was returned.');
  return data.publicUrl;
}
