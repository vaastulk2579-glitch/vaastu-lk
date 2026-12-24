import type { ProjectGroupId, ProjectItem } from '../data/projects3d';
import type { MagazineItem } from '../data/magazines';
import { supabase } from './supabaseClient';

export const DEFAULT_ADMIN_EMAIL = 'admin@vaastu.lk';
export const SECONDARY_ADMIN_EMAIL = 'vaastulk2579@gmail.com';

interface MagazineRow {
  id: string;
  issue_number: string;
  title_si: string;
  title_en: string;
  subtitle_si: string;
  subtitle_en: string;
  pdf_path: string;
  pdf_url: string;
  created_at: string;
}

interface ProjectRow {
  id: string;
  group_id: string;
  title_si: string;
  title_en: string;
  tag_si: string;
  tag_en: string;
  image_path: string;
  image_url: string;
  created_at: string;
}

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_');
}

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.');
  }
  return supabase;
}

export async function signInAdmin(
  usernameOrEmail: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const client = requireSupabase();
  const trimmed = usernameOrEmail.trim();
  const lower = trimmed.toLowerCase();
  const email =
    lower === 'admin'
      ? DEFAULT_ADMIN_EMAIL
      : lower === 'vaastu'
        ? SECONDARY_ADMIN_EMAIL
        : trimmed;

  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function signOutAdmin(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function isAdminLoggedIn(): Promise<boolean> {
  if (!supabase) return false;
  const { data } = await supabase.auth.getSession();
  return Boolean(data.session);
}

export async function updateAdminPassword(
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  const client = requireSupabase();
  const { error } = await client.auth.updateUser({ password: newPassword });
  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function uploadMagazineToSupabase(params: {
  issueNumber: string;
  titleSi: string;
  titleEn: string;
  subtitleSi: string;
  subtitleEn: string;
  file: File;
}): Promise<void> {
  const client = requireSupabase();
  const filePath = `${Date.now()}-${sanitizeFileName(params.file.name)}`;

  const { error: uploadError } = await client.storage
    .from('magazines')
    .upload(filePath, params.file, {
      contentType: 'application/pdf',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data: urlData } = client.storage.from('magazines').getPublicUrl(filePath);

  const { error: insertError } = await client.from('magazines').insert({
    issue_number: params.issueNumber,
    title_si: params.titleSi,
    title_en: params.titleEn,
    subtitle_si: params.subtitleSi,
    subtitle_en: params.subtitleEn,
    pdf_path: filePath,
    pdf_url: urlData.publicUrl,
  });

  if (insertError) {
    await client.storage.from('magazines').remove([filePath]);
    throw new Error(insertError.message);
  }
}

export async function getUploadedMagazines(): Promise<MagazineItem[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from('magazines')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data) return [];

    return (data as MagazineRow[]).map((row) => ({
      id: row.id,
      issueNumber: row.issue_number,
      titleSi: row.title_si,
      titleEn: row.title_en,
      subtitleSi: row.subtitle_si,
      subtitleEn: row.subtitle_en,
      pdfUrl: row.pdf_url,
      isCustom: true,
      createdAt: row.created_at,
    }));
  } catch {
    return [];
  }
}

export async function deleteUploadedMagazine(id: string): Promise<void> {
  const client = requireSupabase();
  const { data: row } = await client
    .from('magazines')
    .select('pdf_path')
    .eq('id', id)
    .maybeSingle();

  const { error: deleteError } = await client.from('magazines').delete().eq('id', id);
  if (deleteError) {
    throw new Error(deleteError.message);
  }

  if (row?.pdf_path) {
    await client.storage.from('magazines').remove([row.pdf_path]);
  }
}

export async function uploadProjectToSupabase(params: {
  group: ProjectGroupId;
  titleSi: string;
  titleEn: string;
  tagSi: string;
  tagEn: string;
  file: File;
}): Promise<void> {
  const client = requireSupabase();
  const filePath = `${params.group}/${Date.now()}-${sanitizeFileName(params.file.name)}`;

  const { error: uploadError } = await client.storage
    .from('projects')
    .upload(filePath, params.file, {
      contentType: params.file.type || 'image/jpeg',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data: urlData } = client.storage.from('projects').getPublicUrl(filePath);

  const { error: insertError } = await client.from('projects_3d').insert({
    group_id: params.group,
    title_si: params.titleSi,
    title_en: params.titleEn,
    tag_si: params.tagSi,
    tag_en: params.tagEn,
    image_path: filePath,
    image_url: urlData.publicUrl,
  });

  if (insertError) {
    await client.storage.from('projects').remove([filePath]);
    throw new Error(insertError.message);
  }
}

export async function getUploadedProjects(): Promise<ProjectItem[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from('projects_3d')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data) return [];

    return (data as ProjectRow[]).map((row) => ({
      id: row.id,
      group: row.group_id as ProjectGroupId,
      image: row.image_url,
      titleSi: row.title_si,
      titleEn: row.title_en,
      tagSi: row.tag_si,
      tagEn: row.tag_en,
    }));
  } catch {
    return [];
  }
}

export async function deleteUploadedProject(id: string): Promise<void> {
  const client = requireSupabase();
  const { data: row } = await client
    .from('projects_3d')
    .select('image_path')
    .eq('id', id)
    .maybeSingle();

  const { error: deleteError } = await client.from('projects_3d').delete().eq('id', id);
  if (deleteError) {
    throw new Error(deleteError.message);
  }

  if (row?.image_path) {
    await client.storage.from('projects').remove([row.image_path]);
  }
}
