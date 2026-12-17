import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Faculty, FacultyTitle, GalleryPhoto, Mark, SiteSettings, Student, StudentTitle, Subject, Topper } from '@/lib/types';

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
    if (err) setError(err.message);
    setSettings((data as SiteSettings) ?? null);
    setLoading(false);
  };

  useEffect(() => {
    load();
    window.addEventListener('site-settings-updated', load);
    return () => window.removeEventListener('site-settings-updated', load);
  }, []);

  return { settings, loading, error, reload: load };
}

export function useAllData() {
  const [students, setStudents] = useState<Student[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [studentTitles, setStudentTitles] = useState<StudentTitle[]>([]);
  const [facultyTitles, setFacultyTitles] = useState<FacultyTitle[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [toppers, setToppers] = useState<Topper[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    const [stuRes, subRes, markRes, facRes, stRes, ftRes, galRes, topRes] = await Promise.all([
      supabase.from('students').select('*'),
      supabase.from('subjects').select('*'),
      supabase.from('marks').select('*'),
      supabase.from('faculty').select('*'),
      supabase.from('student_titles').select('*'),
      supabase.from('faculty_titles').select('*'),
      supabase.from('gallery').select('*'),
      supabase.from('toppers').select('*'),
    ]);
    const firstError =
      stuRes.error ?? subRes.error ?? markRes.error ?? facRes.error ?? stRes.error ?? ftRes.error ?? galRes.error ?? topRes.error;
    if (firstError) setError(firstError.message);
    setStudents((stuRes.data as Student[]) ?? []);
    setSubjects((subRes.data as Subject[]) ?? []);
    setMarks((markRes.data as Mark[]) ?? []);
    setFaculty((facRes.data as Faculty[]) ?? []);
    setStudentTitles((stRes.data as StudentTitle[]) ?? []);
    setFacultyTitles((ftRes.data as FacultyTitle[]) ?? []);
    setGallery((galRes.data as GalleryPhoto[]) ?? []);
    setToppers((topRes.data as Topper[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return {
    students,
    subjects,
    marks,
    faculty,
    studentTitles,
    facultyTitles,
    gallery,
    toppers,
    loading,
    error,
    reload: load,
  };
}
