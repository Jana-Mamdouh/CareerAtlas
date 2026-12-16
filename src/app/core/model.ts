export const STATUSES = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected'] as const;
export const MODES = ['Remote', 'Hybrid', 'On-site'] as const;
export const SOURCES = ['LinkedIn', 'Company site', 'Referral', 'Other'] as const;
export type Status = typeof STATUSES[number];
export type Mode = typeof MODES[number];
export type Source = typeof SOURCES[number];
export interface Application {
  id: string;
  company: string;
  role: string;
  location: string;
  mode: Mode;
  source: Source;
  status: Status;
  date: string;
  interview: string;
  url: string;
  notes: string;
}
export type Draft = Omit<Application, 'id'>;

export function dateKey(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}
export function shiftedDate(days: number, base = new Date()): string {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return dateKey(d);
}
export function validUrl(value: string): boolean {
  if (!value) return true;
  try { return ['https:', 'http:'].includes(new URL(value).protocol); }
  catch { return false; }
}
export function counts(items: Application[]) {
  return STATUSES.map(status => ({ status, count: items.filter(a => a.status === status).length }));
}
export function upcoming(items: Application[], now = new Date()) {
  return items.filter(a => a.status === 'Interview' && a.interview && new Date(a.interview) >= now)
    .sort((a, b) => a.interview.localeCompare(b.interview));
}
export function weeklyActivity(items: Application[], now = new Date()) {
  return Array.from({ length: 6 }, (_, i) => {
    const end = shiftedDate(-7 * (5 - i), now);
    const start = shiftedDate(-7 * (5 - i) - 6, now);
    return { start, end, count: items.filter(a => a.date >= start && a.date <= end).length };
  });
}
export function filterApplications(items: Application[], search: string, status: string, mode: string) {
  const query = search.trim().toLowerCase();
  return items.filter(a =>
    (!query || [a.company, a.role, a.location].some(s => s.toLowerCase().includes(query))) &&
    (!status || a.status === status) && (!mode || a.mode === mode)
  ).sort((a, b) => b.date.localeCompare(a.date));
}
export function csvText(items: Application[]): string {
  const fields = ['company','role','location','mode','source','status','date','interview','url','notes'] as const;
  const cell = (v: string) => '"' + (/^[\s\uFEFF]*[=+\-@\t\r]/.test(v) ? "'" + v : v).replaceAll('"', '""') + '"';
  return [fields.join(','), ...items.map(a => fields.map(f => cell(a[f])).join(','))].join('\r\n');
}
export function seedApplications(): Application[] {
  const rows: [string,string,string,Mode,Source,Status,number,number?][] = [
    ['Northstar Studio','Frontend Developer','Remote','Remote','LinkedIn','Interview',-2,2],
    ['Bloom Labs','Angular Developer','Cairo, Egypt','Hybrid','Company site','Interview',-5,5],
    ['Orbit Digital','UI Engineer','Dubai, UAE','Remote','LinkedIn','Applied',-8],
    ['Kindred Tech','Frontend Engineer','Remote','Remote','Referral','Offer',-19],
    ['Fieldwork','Junior Angular Developer','Cairo, Egypt','Hybrid','Company site','Applied',-3],
    ['Mosaic Cloud','Software Engineer','Alexandria, Egypt','On-site','LinkedIn','Saved',-1],
    ['Lumen Works','Web Developer','Remote','Remote','Referral','Rejected',-25],
    ['Evergreen Systems','Frontend Developer','Cairo, Egypt','Hybrid','LinkedIn','Applied',-15],
    ['Studio Meridian','UI Developer','Remote','Remote','Other','Saved',-6],
    ['Aster Collective','Angular Engineer','Cairo, Egypt','Hybrid','Company site','Interview',-11,10],
    ['Nova Path','Frontend Intern','Giza, Egypt','On-site','LinkedIn','Rejected',-34],
    ['Pine & Pixel','Web Application Developer','Remote','Remote','Company site','Applied',-28],
  ];
  return rows.map(([company,role,location,mode,source,status,days,interview],i) => ({
    id: 'demo-' + (i+1), company, role, location, mode, source, status,
    date: shiftedDate(days), interview: interview ? shiftedDate(interview) + 'T10:30' : '',
    url: '', notes: status === 'Interview' ? 'Prepare portfolio walkthrough and review the role requirements.' : ''
  }));
}
