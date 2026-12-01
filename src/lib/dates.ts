/** One date format for the whole site (site audit 2026-12-01): "13 Nov 2026", in India time. */
export const formatDate = (d: Date): string =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
