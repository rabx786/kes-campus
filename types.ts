export type Branch = 'CSE' | 'ECE';
export type Role = 'admin' | 'faculty' | 'student';
export type SubjectKind = 'theory' | 'lab';
export type TitleColor = 'gold' | 'cyan' | 'purple' | 'red' | 'green';
export type BackgroundStyle = 'default' | 'photo' | 'gradient' | 'solid' | 'color';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: Role;
  roll_number: string | null;
  created_at: string;
}

export interface Student {
  id: string;
  full_name: string;
  roll_number: string;
  photo_url: string;
  branch: Branch;
  year: number;
  semester: number;
  email: string;
}

export interface Subject {
  id: string;
  name: string;
  kind: SubjectKind;
  max_marks: number;
  branch: Branch;
  year: number;
  semester: number;
}

export interface Mark {
  id: string;
  student_id: string;
  subject_id: string;
  marks: number;
}

export interface Faculty {
  id: string;
  full_name: string;
  photo_url: string;
  department: Branch;
  designation: string;
  subjects_taught: string;
  pass_count: number;
  pass_percentage: number;
  email: string;
}

export interface Title {
  id: string;
  title: string;
  icon: string;
  color: TitleColor;
  is_main: boolean;
  sort_order: number;
}

export interface StudentTitle extends Title {
  student_id: string;
}

export interface FacultyTitle extends Title {
  faculty_id: string;
}

export interface GalleryPhoto {
  id: string;
  image_url: string;
  caption: string;
  sort_order: number;
}

export interface PageBackground {
  background_style: BackgroundStyle;
  background_url: string;
  background_overlay: number;
}

export interface Topper {
  id: string;
  year: number;
  branch: Branch;
  rank: number;
  student_name: string;
  photo_url: string;
  marks: number;
}

export interface SiteSettings extends Record<string, unknown> {
  id: number;
  tagline: string;
  college_info: string;
  about_address: string;
  about_contact: string;
  hero_image_url: string;
  college_image_url: string;
  logo_url: string;
  creator_name: string;
  developer_name: string;
  developer_link: string;
  about_title: string;
  home_background_style: BackgroundStyle;
  home_background_url: string;
  home_background_overlay: number;
  student_card_background_style: BackgroundStyle;
  student_card_background_url: string;
  student_card_background_overlay: number;
  faculty_background_style: BackgroundStyle;
  faculty_background_url: string;
  faculty_background_overlay: number;
  dashboard_background_style: BackgroundStyle;
  dashboard_background_url: string;
  dashboard_background_overlay: number;
}

export const TITLE_COLORS: Record<TitleColor, string> = {
  gold: 'border-amber-400/60 bg-amber-400/15 text-amber-300 shadow-neon-gold',
  cyan: 'border-cyan-400/60 bg-cyan-400/15 text-cyan-300 shadow-neon-cyan',
  purple: 'border-fuchsia-400/60 bg-fuchsia-400/15 text-fuchsia-300',
  red: 'border-red-400/60 bg-red-400/15 text-red-300',
  green: 'border-emerald-400/60 bg-emerald-400/15 text-emerald-300',
};

export const TITLE_COLOR_OPTIONS: TitleColor[] = ['gold', 'cyan', 'purple', 'red', 'green'];

export function mainTitleOf<T extends Title>(titles: T[]): T | undefined {
  return titles.find((t) => t.is_main) ?? (titles.length > 0 ? titles[0] : undefined);
}

export const BRANCHES: Branch[] = ['CSE', 'ECE'];
export const YEARS = [1, 2, 3];
export const SEMESTERS_BY_YEAR: Record<number, number[]> = { 1: [1, 2], 2: [3, 4], 3: [5, 6] };
export const ALL_SEMESTERS = [1, 2, 3, 4, 5, 6];
