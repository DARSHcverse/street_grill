// "Open now" logic. Always uses Sri Lanka time, whatever the visitor's device timezone.

export interface Hours {
  open: string; // "HH:MM", 24h
  close: string; // "HH:MM", 24h; may be past midnight (e.g. "01:00")
  display: string;
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

/** 24h "HH:MM" → "11am", "3:30pm" */
export const to12h = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 && h < 24 ? 'pm' : 'am';
  const h12 = h % 12 || 12;
  return m ? `${h12}:${String(m).padStart(2, '0')}${suffix}` : `${h12}${suffix}`;
};

/** Minutes since midnight in Asia/Colombo. */
export const colomboMinutes = (now: Date = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Colombo',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return get('hour') * 60 + get('minute');
};

export const isOpen = (h: Hours, minutes: number) => {
  const o = toMin(h.open);
  const c = toMin(h.close);
  return c > o ? minutes >= o && minutes < c : minutes >= o || minutes < c;
};

/** Short status line, e.g. "Open now · till 11pm" or "Closed · opens 11am". */
export const statusText = (h: Hours, minutes: number) =>
  isOpen(h, minutes) ? `Open now · till ${to12h(h.close)}` : `Closed · opens ${to12h(h.open)}`;
