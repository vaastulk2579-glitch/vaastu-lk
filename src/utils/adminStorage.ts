import type { ProjectGroupId, ProjectItem } from '../data/projects3d';
import type { MagazineItem } from '../data/magazines';
import type {
  ResearchCategory,
  ResearchItem,
  ResearchStatus,
} from '../data/research';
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

interface ResearchRow {
  id: string;
  category: ResearchCategory;
  title_si: string;
  title_en: string;
  description_si: string;
  description_en: string;
  sources_si: string;
  sources_en: string;
  status: ResearchStatus;
  progress: number;
  image_url: string | null;
  updated_at: string;
}

export async function getUploadedResearchItems(): Promise<ResearchItem[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await supabase
      .from('research_items')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error || !data) return [];

    return (data as ResearchRow[]).map((row) => ({
      id: row.id,
      category: row.category,
      titleSi: row.title_si,
      titleEn: row.title_en,
      descriptionSi: row.description_si,
      descriptionEn: row.description_en,
      sourcesSi: row.sources_si || '',
      sourcesEn: row.sources_en || '',
      status: row.status,
      progress: row.progress ?? 0,
      imageUrl: row.image_url || undefined,
      updatedAt: row.updated_at,
      isCustom: true,
    }));
  } catch {
    return [];
  }
}

export interface ResearchItemInput {
  category: ResearchCategory;
  titleSi: string;
  titleEn: string;
  descriptionSi: string;
  descriptionEn: string;
  sourcesSi: string;
  sourcesEn: string;
  status: ResearchStatus;
  progress: number;
  imageFile?: File | null;
  imageUrl?: string;
}

export async function createResearchItem(input: ResearchItemInput): Promise<void> {
  const client = requireSupabase();
  let finalImageUrl = input.imageUrl?.trim() || '';

  if (input.imageFile) {
    const safeName = sanitizeFileName(input.imageFile.name);
    const filePath = `research/${Date.now()}_${safeName}`;
    const { error: uploadError } = await client.storage
      .from('projects')
      .upload(filePath, input.imageFile, { upsert: false, contentType: input.imageFile.type });
    if (uploadError) throw new Error(uploadError.message);
    const { data: urlData } = client.storage.from('projects').getPublicUrl(filePath);
    finalImageUrl = urlData.publicUrl;
  }

  const { error } = await client.from('research_items').insert({
    category: input.category,
    title_si: input.titleSi.trim(),
    title_en: input.titleEn.trim(),
    description_si: input.descriptionSi.trim(),
    description_en: input.descriptionEn.trim(),
    sources_si: input.sourcesSi.trim(),
    sources_en: input.sourcesEn.trim(),
    status: input.status,
    progress: Math.min(100, Math.max(0, Math.round(input.progress))),
    image_url: finalImageUrl,
    updated_at: new Date().toISOString().split('T')[0],
  });

  if (error) throw new Error(error.message);
}

export async function updateResearchItem(
  id: string,
  updates: Partial<Pick<ResearchItemInput, 'status' | 'progress' | 'titleSi' | 'titleEn' | 'descriptionSi' | 'descriptionEn' | 'sourcesSi' | 'sourcesEn'>>
): Promise<void> {
  const client = requireSupabase();
  const payload: Record<string, unknown> = {
    updated_at: new Date().toISOString().split('T')[0],
  };
  if (updates.status !== undefined) payload.status = updates.status;
  if (updates.progress !== undefined) {
    payload.progress = Math.min(100, Math.max(0, Math.round(updates.progress)));
  }
  if (updates.titleSi !== undefined) payload.title_si = updates.titleSi.trim();
  if (updates.titleEn !== undefined) payload.title_en = updates.titleEn.trim();
  if (updates.descriptionSi !== undefined) payload.description_si = updates.descriptionSi.trim();
  if (updates.descriptionEn !== undefined) payload.description_en = updates.descriptionEn.trim();
  if (updates.sourcesSi !== undefined) payload.sources_si = updates.sourcesSi.trim();
  if (updates.sourcesEn !== undefined) payload.sources_en = updates.sourcesEn.trim();

  const { error } = await client.from('research_items').update(payload).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function deleteResearchItem(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from('research_items').delete().eq('id', id);
  if (error) throw new Error(error.message);
}
