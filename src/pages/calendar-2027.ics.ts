import type { APIRoute } from 'astro';
import { calendar } from '../data/calendar';
import { site } from '../data/site';

// Term dates as an iCalendar file, so parents can add them to their phone calendar.
// Built from src/data/calendar.ts at build time: update that file and this follows.
const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

function toDate(s: string): Date {
  const [d, m, y] = s.trim().split(/\s+/);
  const month = months.indexOf(m.toLowerCase());
  if (month < 0) throw new Error(`calendar-2027.ics: cannot read date "${s}"`);
  return new Date(Date.UTC(Number(y), month, Number(d)));
}
const ymd = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, '');
const escape = (s: string) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
// RFC 5545: lines longer than 75 bytes are folded, continuation lines start with a space.
function fold(line: string): string {
  const parts: string[] = [];
  let cur = '';
  for (const ch of line) {
    const limit = parts.length ? 74 : 75;
    if (new TextEncoder().encode(cur + ch).length > limit) { parts.push(cur); cur = ''; }
    cur += ch;
  }
  parts.push(cur);
  return parts.join('\r\n ');
}
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const GET: APIRoute = () => {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const events = calendar.rows.map((r) => {
    const end = toDate(r.end);
    end.setUTCDate(end.getUTCDate() + 1); // all-day DTEND is exclusive
    return [
      'BEGIN:VEVENT',
      `UID:${slug(r.period)}-${calendar.year}@wigagirls.sc.ke`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(toDate(r.start))}`,
      `DTEND;VALUE=DATE:${ymd(end)}`,
      `SUMMARY:${escape(`${r.period} (${site.short})`)}`,
      `DESCRIPTION:${escape(`${r.start} to ${r.end}, ${r.duration}.`)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    ].map(fold).join('\r\n');
  });
  const body = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//St. Francis Wiga Girls//School calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    fold(`X-WR-CALNAME:${escape(`${site.short} ${calendar.year} term dates`)}`),
    'X-WR-TIMEZONE:Africa/Nairobi',
    ...events,
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
