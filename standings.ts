import type { Mark, Student, Subject } from './types';
import { gradeFor, type Grade } from './grades';

export interface SubjectScore {
  subject: Subject;
  marks: number;
  max: number;
  pct: number;
  grade: Grade;
}

export interface RankedStudent {
  student: Student;
  scores: SubjectScore[];
  total: number;
  maxTotal: number;
  pct: number;
  grade: Grade;
  rank: number;
}

export function computeRanked(students: Student[], subjects: Subject[], marks: Mark[]): RankedStudent[] {
  const marksByStudent = new Map<string, Map<string, number>>();
  for (const m of marks) {
    let inner = marksByStudent.get(m.student_id);
    if (!inner) {
      inner = new Map();
      marksByStudent.set(m.student_id, inner);
    }
    inner.set(m.subject_id, Number(m.marks));
  }

  const rows = students.map((student) => {
    const subs = subjects
      .filter((s) => s.branch === student.branch && s.year === student.year && s.semester === student.semester)
      .sort((a, b) => (a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === 'theory' ? -1 : 1));
    const studentMarks = marksByStudent.get(student.id);
    const scores: SubjectScore[] = subs.map((subject) => {
      const max = Number(subject.max_marks);
      const marks = studentMarks?.get(subject.id) ?? 0;
      const pct = max > 0 ? (marks / max) * 100 : 0;
      return { subject, marks, max, pct, grade: gradeFor(pct) };
    });
    const total = scores.reduce((sum, s) => sum + s.marks, 0);
    const maxTotal = scores.reduce((sum, s) => sum + s.max, 0);
    const pct = maxTotal > 0 ? (total / maxTotal) * 100 : 0;
    return { student, scores, total, maxTotal, pct, grade: gradeFor(pct), rank: 0 };
  });

  const byBranch = new Map<string, RankedStudent[]>();
  for (const row of rows) {
    const list = byBranch.get(row.student.branch) ?? [];
    list.push(row);
    byBranch.set(row.student.branch, list);
  }
  for (const list of byBranch.values()) {
    list.sort((a, b) => b.total - a.total || a.student.roll_number.localeCompare(b.student.roll_number));
    list.forEach((row, i) => {
      row.rank = i + 1;
    });
  }

  return rows;
}

export function rankBadgeClasses(rank: number): { badge: string; glow: string; label: string } {
  if (rank === 1)
    return {
      badge: 'border-amber-400/70 bg-amber-400/20 text-amber-300',
      glow: 'shadow-[0_0_30px_rgba(251,191,36,0.35)] ring-1 ring-amber-400/40',
      label: '#1 CHAMPION',
    };
  if (rank === 2)
    return {
      badge: 'border-slate-300/70 bg-slate-300/20 text-slate-200',
      glow: 'shadow-[0_0_30px_rgba(203,213,225,0.25)] ring-1 ring-slate-300/40',
      label: '#2 RUNNER-UP',
    };
  if (rank === 3)
    return {
      badge: 'border-amber-600/70 bg-amber-600/20 text-amber-400',
      glow: 'shadow-[0_0_30px_rgba(217,119,6,0.3)] ring-1 ring-amber-600/40',
      label: '#3 THIRD',
    };
  return { badge: 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300', glow: '', label: `#${rank}` };
}
