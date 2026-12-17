export type Grade = 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D' | 'F';

export function gradeFor(pct: number): Grade {
  if (pct >= 90) return 'A+';
  if (pct >= 80) return 'A';
  if (pct >= 70) return 'B+';
  if (pct >= 60) return 'B';
  if (pct >= 50) return 'C';
  if (pct >= 40) return 'D';
  return 'F';
}

export const GRADE_STYLES: Record<Grade, string> = {
  'A+': 'border-amber-400/60 bg-amber-400/15 text-amber-300 shadow-neon-gold',
  A: 'border-emerald-400/60 bg-emerald-400/15 text-emerald-300',
  'B+': 'border-sky-400/60 bg-sky-400/15 text-sky-300',
  B: 'border-blue-400/60 bg-blue-400/15 text-blue-300',
  C: 'border-orange-400/60 bg-orange-400/15 text-orange-300',
  D: 'border-yellow-600/60 bg-yellow-600/15 text-yellow-400',
  F: 'border-red-500/60 bg-red-500/15 text-red-300',
};

export function isPassing(grade: Grade): boolean {
  return grade !== 'F';
}
