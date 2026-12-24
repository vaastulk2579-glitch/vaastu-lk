import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  Upload,
  BookOpen,
  Building2,
  Trash2,
  LogOut,
  CheckCircle2,
  KeyRound,
  Eye,
  EyeOff,
  FlaskConical,
} from 'lucide-react';
import type { Language } from '../data/translations';
import type { MagazineItem } from '../data/magazines';
import {
  RESEARCH_STATUS_LABELS,
  type ResearchCategory,
  type ResearchItem,
  type ResearchStatus,
} from '../data/research';
import {
  PROJECT_GROUPS,
  type ProjectGroupId,
  type ProjectItem,
} from '../data/projects3d';
import {
  signInAdmin,
  signOutAdmin,
  isAdminLoggedIn,
  uploadMagazineToSupabase,
  deleteUploadedMagazine,
  uploadProjectToSupabase,
  deleteUploadedProject,
  updateAdminPassword,
  createResearchItem,
  updateResearchItem,
  deleteResearchItem,
} from '../utils/adminStorage';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  customMagazines: MagazineItem[];
  customProjects: ProjectItem[];
  customResearch: ResearchItem[];
  onRefreshData: () => Promise<void>;
}

type AdminTab = 'magazines' | 'projects' | 'research' | 'settings';

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  lang,
  customMagazines,
  customProjects,
  customResearch,
  onRefreshData,
}) => {
  const isSi = lang === 'si';
  const [loggedIn, setLoggedIn] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('magazines');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    isAdminLoggedIn().then((ok) => setLoggedIn(ok));
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Magazine upload form state
  const [magIssue, setMagIssue] = useState('06');
  const [magTitleSi, setMagTitleSi] = useState('');
  const [magTitleEn, setMagTitleEn] = useState('');
  const [magSubSi, setMagSubSi] = useState('');
  const [magSubEn, setMagSubEn] = useState('');
  const [magFile, setMagFile] = useState<File | null>(null);
  const [uploadingMag, setUploadingMag] = useState(false);

  // Project upload form state
  const [projGroup, setProjGroup] = useState<ProjectGroupId>('exterior');
  const [projTitleSi, setProjTitleSi] = useState('');
  const [projTitleEn, setProjTitleEn] = useState('');
  const [projTag, setProjTag] = useState('3D Exterior Design');
  const [projFile, setProjFile] = useState<File | null>(null);
  const [uploadingProj, setUploadingProj] = useState(false);

  // Research & Innovations form state
  const [resCat, setResCat] = useState<ResearchCategory>('research');
  const [resTitleSi, setResTitleSi] = useState('');
  const [resTitleEn, setResTitleEn] = useState('');
  const [resDescSi, setResDescSi] = useState('');
  const [resDescEn, setResDescEn] = useState('');
  const [resSourcesSi, setResSourcesSi] = useState('');
  const [resSourcesEn, setResSourcesEn] = useState('');
  const [resStatus, setResStatus] = useState<ResearchStatus>('research');
  const [resProgress, setResProgress] = useState(50);
  const [resImageFile, setResImageFile] = useState<File | null>(null);
  const [savingRes, setSavingRes] = useState(false);

  // Password change state
  const [newPassword, setNewPassword] = useState('');

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSigningIn(true);
    setAuthError(null);
    try {
      const res = await signInAdmin(username, password);
      if (res.ok) {
        setLoggedIn(true);
        setPassword('');
      } else {
        setAuthError(
          isSi
            ? 'Username හෝ Password වැරදිය. කරුණාකර නැවත පරීක්ෂා කරන්න.'
            : res.error || 'Invalid username or password.'
        );
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setLoggedIn(false);
    setStatusMsg(null);
    setErrorMsg(null);
  };

  const handleMagazineUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!magFile) return;
    if (magFile.type !== 'application/pdf' && !magFile.name.toLowerCase().endsWith('.pdf')) {
      setErrorMsg(isSi ? 'කරුණාකර PDF ගොනුවක් පමණක් තෝරන්න.' : 'Please select a valid PDF file.');
      return;
    }
    if (magFile.size > 20 * 1024 * 1024) {
      setErrorMsg(isSi ? 'PDF ගොනුව 20MB ට වඩා කුඩා විය යුතුය.' : 'PDF file must be under 20MB.');
      return;
    }
    setUploadingMag(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      await uploadMagazineToSupabase({
        issueNumber: magIssue.trim() || 'New',
        titleSi: magTitleSi.trim() || magTitleEn.trim() || magFile.name.replace(/\.pdf$/i, ''),
        titleEn: magTitleEn.trim() || magTitleSi.trim() || magFile.name.replace(/\.pdf$/i, ''),
        subtitleSi: magSubSi.trim() || 'Vaastu.lk ඩිජිටල් සඟරාව',
        subtitleEn: magSubEn.trim() || 'Vaastu.lk Digital Magazine',
        file: magFile,
      });
      await onRefreshData();
      setMagTitleSi('');
      setMagTitleEn('');
      setMagSubSi('');
      setMagSubEn('');
      setMagFile(null);
      setStatusMsg(
        isSi ? 'නව සඟරා PDF ගොනුව Supabase වෙත සාර්ථකව upload කරන ලදී!' : 'Magazine PDF uploaded to Supabase!'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploadingMag(false);
    }
  };

  const handleProjectUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projFile) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(projFile.type)) {
      setErrorMsg(isSi ? 'JPG, PNG හෝ WebP පින්තූරයක් පමණක් තෝරන්න.' : 'Please select a JPG, PNG, or WebP image.');
      return;
    }
    if (projFile.size > 8 * 1024 * 1024) {
      setErrorMsg(isSi ? 'පින්තූරය 8MB ට වඩා කුඩා විය යුතුය.' : 'Image file must be under 8MB.');
      return;
    }
    setUploadingProj(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      await uploadProjectToSupabase({
        group: projGroup,
        titleSi: projTitleSi.trim() || projTitleEn.trim() || projFile.name,
        titleEn: projTitleEn.trim() || projTitleSi.trim() || projFile.name,
        tagSi: projTag.trim() || '3D Design',
        tagEn: projTag.trim() || '3D Design',
        file: projFile,
      });
      await onRefreshData();
      setProjTitleSi('');
      setProjTitleEn('');
      setProjFile(null);
      setStatusMsg(
        isSi ? 'නව 3D ව්‍යාපෘති පින්තූරය Supabase වෙත සාර්ථකව upload කරන ලදී!' : '3D project photo uploaded to Supabase!'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploadingProj(false);
    }
  };

  const handleDeleteMag = async (id: string) => {
    setErrorMsg(null);
    try {
      await deleteUploadedMagazine(id);
      await onRefreshData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handleDeleteProj = async (id: string) => {
    setErrorMsg(null);
    try {
      await deleteUploadedProject(id);
      await onRefreshData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) return;
    setStatusMsg(null);
    setErrorMsg(null);
    const res = await updateAdminPassword(newPassword);
    if (res.ok) {
      setNewPassword('');
      setStatusMsg(isSi ? 'Password එක සාර්ථකව වෙනස් කරන ලදී!' : 'Password updated successfully!');
    } else {
      setErrorMsg(res.error || 'Failed to update password.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Vaastu.lk Admin Panel"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 bg-[#1A2F26] px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B3D2C4] text-[#1A2F26]">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold">
                {isSi ? 'Vaastu.lk Admin Panel' : 'Vaastu.lk Admin Panel'}
              </h2>
              <p className="text-[11px] text-[#B3D2C4]">
                {isSi
                  ? 'සඟරා PDF සහ 3D ව්‍යාපෘති කළමනාකරණය'
                  : 'Manage Magazine PDFs & 3D Projects'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {loggedIn && (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                {isSi ? 'Logout' : 'Logout'}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-stone-300 hover:bg-white/10 hover:text-white"
              aria-label="Close admin panel"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!loggedIn ? (
            <form onSubmit={handleLogin} className="mx-auto max-w-sm space-y-4 py-6">
              <div className="text-center space-y-1">
                <h3 className="text-xl font-extrabold text-[#1E2421]">
                  {isSi ? 'Admin පිවිසුම' : 'Admin Sign In'}
                </h3>
                <p className="text-xs text-stone-500">
                  {isSi
                    ? 'නව PDF සහ 3D ව්‍යාපෘති upload කිරීමට පිවිසෙන්න.'
                    : 'Sign in to upload new magazine PDFs and 3D projects.'}
                </p>
              </div>

              {authError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                  {authError}
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-bold text-stone-700">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#254336] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-stone-700">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 pr-10 text-sm focus:border-[#254336] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700"
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={signingIn}
                className="w-full rounded-xl bg-[#254336] py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1A2F26] disabled:opacity-50"
              >
                {signingIn
                  ? isSi
                    ? 'පිවිසෙමින්...'
                    : 'Signing in...'
                  : isSi
                    ? 'ඇතුළු වන්න (Login)'
                    : 'Sign In'}
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('magazines');
                    setStatusMsg(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    activeTab === 'magazines'
                      ? 'bg-[#254336] text-white'
                      : 'bg-[#F7F9F8] text-stone-700 hover:bg-[#E6EFEA]'
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                  {isSi ? 'සඟරා PDF Upload' : 'Upload Magazine PDF'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('projects');
                    setStatusMsg(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    activeTab === 'projects'
                      ? 'bg-[#254336] text-white'
                      : 'bg-[#F7F9F8] text-stone-700 hover:bg-[#E6EFEA]'
                  }`}
                >
                  <Building2 className="h-4 w-4" />
                  {isSi ? '3D ව්‍යාපෘති Upload' : 'Upload 3D Project'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('research');
                    setStatusMsg(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    activeTab === 'research'
                      ? 'bg-[#254336] text-white'
                      : 'bg-[#F7F9F8] text-stone-700 hover:bg-[#E6EFEA]'
                  }`}
                >
                  <FlaskConical className="h-4 w-4" />
                  {isSi ? 'පර්යේෂණ හා නව නිර්මාණ' : 'Research & Innovations'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('settings');
                    setStatusMsg(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                    activeTab === 'settings'
                      ? 'bg-[#254336] text-white'
                      : 'bg-[#F7F9F8] text-stone-700 hover:bg-[#E6EFEA]'
                  }`}
                >
                  <KeyRound className="h-4 w-4" />
                  {isSi ? 'Password වෙනස් කරන්න' : 'Security'}
                </button>
              </div>

              {statusMsg && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {statusMsg}
                </div>
              )}

              {errorMsg && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
                  {errorMsg}
                </div>
              )}

              {/* Tab: Magazines */}
              {activeTab === 'magazines' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleMagazineUpload}
                    className="rounded-2xl border border-stone-200 bg-[#F7F9F8] p-5 space-y-4"
                  >
                    <h3 className="text-sm font-extrabold text-[#1E2421]">
                      {isSi ? 'නව සඟරා PDF එකක් ඇතුළත් කරන්න' : 'Add New Magazine PDF'}
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'කලාප අංකය' : 'Issue No.'}
                        </label>
                        <input
                          type="text"
                          required
                          value={magIssue}
                          onChange={(e) => setMagIssue(e.target.value)}
                          placeholder="06"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'මාතෘකාව (සිංහල)' : 'Title (Sinhala)'}
                        </label>
                        <input
                          type="text"
                          required
                          value={magTitleSi}
                          onChange={(e) => setMagTitleSi(e.target.value)}
                          placeholder="වාස්තු සඟරාව — කලාපය 06"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'මාතෘකාව (English)' : 'Title (English)'}
                        </label>
                        <input
                          type="text"
                          value={magTitleEn}
                          onChange={(e) => setMagTitleEn(e.target.value)}
                          placeholder="Vaastu Magazine — Issue 06"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'කෙටි විස්තරය (සිංහල)' : 'Subtitle (Sinhala)'}
                        </label>
                        <input
                          type="text"
                          value={magSubSi}
                          onChange={(e) => setMagSubSi(e.target.value)}
                          placeholder="නවීන නිවාස සැලසුම්"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'PDF ගොනුව තෝරන්න *' : 'Select PDF File *'}
                        </label>
                        <input
                          type="file"
                          accept="application/pdf,.pdf"
                          required
                          onChange={(e) => setMagFile(e.target.files?.[0] || null)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={uploadingMag || !magFile}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#254336] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1A2F26] disabled:opacity-50"
                    >
                      <Upload className="h-4 w-4" />
                      {uploadingMag
                        ? isSi
                          ? 'Upload වෙමින් පවතී...'
                          : 'Uploading...'
                        : isSi
                          ? 'PDF සඟරාව Upload කරන්න'
                          : 'Upload Magazine PDF'}
                    </button>
                  </form>

                  {/* Custom Uploaded Magazines List */}
                  {customMagazines.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                        {isSi ? 'Admin හරහා එක් කළ සඟරා' : 'Uploaded Magazines'}
                      </h4>
                      {customMagazines.map((mag) => (
                        <div
                          key={mag.id}
                          className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm"
                        >
                          <div>
                            <span className="font-bold text-[#1E2421]">
                              {isSi ? mag.titleSi : mag.titleEn}
                            </span>
                            <span className="ml-2 text-xs text-stone-500">
                              (Issue {mag.issueNumber})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteMag(mag.id)}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            aria-label="Delete magazine"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: 3D Projects */}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleProjectUpload}
                    className="rounded-2xl border border-stone-200 bg-[#F7F9F8] p-5 space-y-4"
                  >
                    <h3 className="text-sm font-extrabold text-[#1E2421]">
                      {isSi ? 'නව 3D ව්‍යාපෘති පින්තූරයක් එක් කරන්න' : 'Add New 3D Project Photo'}
                    </h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'කාණ්ඩය (Category)' : 'Project Group'}
                        </label>
                        <select
                          value={projGroup}
                          onChange={(e) => setProjGroup(e.target.value as ProjectGroupId)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        >
                          {PROJECT_GROUPS.map((g) => (
                            <option key={g.id} value={g.id}>
                              {isSi ? g.labelSi : g.labelEn}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'Tag (උදා: 3D Exterior)' : 'Tag'}
                        </label>
                        <input
                          type="text"
                          value={projTag}
                          onChange={(e) => setProjTag(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'නිවාස නාමය (සිංහල) *' : 'Project Title (Sinhala) *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={projTitleSi}
                          onChange={(e) => setProjTitleSi(e.target.value)}
                          placeholder="නව 3D නිවාස සැලසුම"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'නිවාස නාමය (English)' : 'Project Title (English)'}
                        </label>
                        <input
                          type="text"
                          value={projTitleEn}
                          onChange={(e) => setProjTitleEn(e.target.value)}
                          placeholder="New 3D House Design"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-stone-700">
                        {isSi ? '3D පින්තූරය තෝරන්න (JPG/PNG) *' : 'Select Image (JPG/PNG) *'}
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        required
                        onChange={(e) => setProjFile(e.target.files?.[0] || null)}
                        className="w-full rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={uploadingProj || !projFile}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#254336] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1A2F26] disabled:opacity-50"
                    >
                      <Upload className="h-4 w-4" />
                      {uploadingProj
                        ? isSi
                          ? 'Upload වෙමින් පවතී...'
                          : 'Uploading...'
                        : isSi
                          ? '3D පින්තූරය Upload කරන්න'
                          : 'Upload 3D Photo'}
                    </button>
                  </form>

                  {customProjects.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                        {isSi ? 'Admin හරහා එක් කළ 3D පින්තූර' : 'Uploaded 3D Photos'}
                      </h4>
                      {customProjects.map((proj) => (
                        <div
                          key={proj.id}
                          className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={proj.image}
                              alt={proj.titleEn}
                              className="h-10 w-12 rounded-lg object-cover"
                            />
                            <span className="font-bold text-[#1E2421]">
                              {isSi ? proj.titleSi : proj.titleEn}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteProj(proj.id)}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            aria-label="Delete project"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Research & Innovations */}
              {activeTab === 'research' && (
                <div className="space-y-6">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setSavingRes(true);
                      setErrorMsg(null);
                      try {
                        await createResearchItem({
                          category: resCat,
                          titleSi: resTitleSi,
                          titleEn: resTitleEn || resTitleSi,
                          descriptionSi: resDescSi,
                          descriptionEn: resDescEn || resDescSi,
                          sourcesSi: resSourcesSi,
                          sourcesEn: resSourcesEn || resSourcesSi,
                          status: resStatus,
                          progress: resProgress,
                          imageFile: resImageFile,
                        });
                        setResTitleSi('');
                        setResTitleEn('');
                        setResDescSi('');
                        setResDescEn('');
                        setResSourcesSi('');
                        setResSourcesEn('');
                        setResImageFile(null);
                        await onRefreshData();
                        setStatusMsg(
                          isSi
                            ? 'පර්යේෂණ / නිර්මාණ තොරතුර සාර්ථකව එක් කරන ලදී!'
                            : 'Research / Innovation item added successfully!'
                        );
                      } catch (err) {
                        setErrorMsg(err instanceof Error ? err.message : 'Save failed.');
                      } finally {
                        setSavingRes(false);
                      }
                    }}
                    className="rounded-2xl border border-stone-200 bg-[#F7F9F8] p-5 space-y-4"
                  >
                    <h4 className="text-sm font-extrabold text-[#1E2421]">
                      {isSi
                        ? 'නව පර්යේෂණයක්, ග්‍රන්ථයක් හෝ මෘදුකාංගයක් එක් කරන්න'
                        : 'Add Research Study, Upcoming Book, or Software Tool'}
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'අංශය (Category)' : 'Category'}
                        </label>
                        <select
                          value={resCat}
                          onChange={(e) => setResCat(e.target.value as ResearchCategory)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                        >
                          <option value="research">{isSi ? '01. ශාස්ත්‍රීය පර්යේෂණ' : '01. Research & Studies'}</option>
                          <option value="book">{isSi ? '02. සම්පාදනය වන ග්‍රන්ථ' : '02. Upcoming Books'}</option>
                          <option value="software">{isSi ? '03. මෘදුකාංග හා මෙවලම්' : '03. Software & Tools'}</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'තත්ත්වය (Status)' : 'Status'}
                        </label>
                        <select
                          value={resStatus}
                          onChange={(e) => setResStatus(e.target.value as ResearchStatus)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                        >
                          {(Object.keys(RESEARCH_STATUS_LABELS) as ResearchStatus[]).map((st) => (
                            <option key={st} value={st}>
                              {isSi ? RESEARCH_STATUS_LABELS[st].si : RESEARCH_STATUS_LABELS[st].en}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? `ප්‍රගතිය (${resProgress}%)` : `Progress (${resProgress}%)`}
                        </label>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={resProgress}
                          onChange={(e) => setResProgress(Number(e.target.value))}
                          className="mt-2 w-full"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'මාතෘකාව (සිංහල) *' : 'Title (Sinhala) *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={resTitleSi}
                          onChange={(e) => setResTitleSi(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'මාතෘකාව (English)' : 'Title (English)'}
                        </label>
                        <input
                          type="text"
                          value={resTitleEn}
                          onChange={(e) => setResTitleEn(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'විස්තරය (සිංහල) *' : 'Description (Sinhala) *'}
                        </label>
                        <textarea
                          rows={2}
                          required
                          value={resDescSi}
                          onChange={(e) => setResDescSi(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'විස්තරය (English)' : 'Description (English)'}
                        </label>
                        <textarea
                          rows={2}
                          value={resDescEn}
                          onChange={(e) => setResDescEn(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'මූලාශ්‍ර (සිංහල)' : 'Sources (Sinhala)'}
                        </label>
                        <input
                          type="text"
                          value={resSourcesSi}
                          onChange={(e) => setResSourcesSi(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'මූලාශ්‍ර (English)' : 'Sources (English)'}
                        </label>
                        <input
                          type="text"
                          value={resSourcesEn}
                          onChange={(e) => setResSourcesEn(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-stone-700">
                          {isSi ? 'ඡායාරූපය / කවරය (Optional)' : 'Cover Image (Optional)'}
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setResImageFile(e.target.files?.[0] || null)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={savingRes}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#254336] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1A2F26] disabled:opacity-50"
                    >
                      <Upload className="h-4 w-4" />
                      {savingRes
                        ? isSi ? 'සුරකිමින්...' : 'Saving...'
                        : isSi ? 'පර්යේෂණ අයිතමය සුරකින්න' : 'Save Research Item'}
                    </button>
                  </form>

                  {customResearch.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                        {isSi ? 'Supabase හි සුරකින ලද පර්යේෂණ අයිතම' : 'Saved Research Items'}
                      </h4>
                      {customResearch.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-bold text-[#1E2421] truncate">
                              {isSi ? item.titleSi : item.titleEn}
                            </p>
                            <p className="text-[11px] text-stone-500">
                              {item.category} • {item.progress}% • {item.updatedAt}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <select
                              value={item.status}
                              onChange={async (e) => {
                                await updateResearchItem(item.id, {
                                  status: e.target.value as ResearchStatus,
                                });
                                await onRefreshData();
                              }}
                              className="rounded-lg border border-stone-300 px-2 py-1 text-[11px]"
                            >
                              {(Object.keys(RESEARCH_STATUS_LABELS) as ResearchStatus[]).map((st) => (
                                <option key={st} value={st}>
                                  {isSi ? RESEARCH_STATUS_LABELS[st].si : RESEARCH_STATUS_LABELS[st].en}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteResearchItem(item.id);
                                await onRefreshData();
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1 text-red-700 hover:bg-red-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Settings */}
              {activeTab === 'settings' && (
                <form
                  onSubmit={handlePasswordChange}
                  className="max-w-sm rounded-2xl border border-stone-200 bg-[#F7F9F8] p-5 space-y-4"
                >
                  <h3 className="text-sm font-extrabold text-[#1E2421]">
                    {isSi ? 'Admin Password වෙනස් කරන්න' : 'Change Admin Password'}
                  </h3>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-stone-700">
                      {isSi ? 'නව Password (අවම අකුරු 6)' : 'New Password (min 6 chars)'}
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#254336] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1A2F26]"
                  >
                    {isSi ? 'Password යාවත්කාලීන කරන්න' : 'Update Password'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
