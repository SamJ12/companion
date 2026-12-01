// What's happening on the calendar: holidays, shopping days, seasonal moments, weekday vibes.
// Each entry: { id, text (a note for her), pri (0-100), soon? } — "soon" ones are a few days ahead.
const D = (y, m, d) => new Date(y, m - 1, d);
const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const nthDow = (y, m, dow, n) => { const f = D(y, m, 1), off = (dow - f.getDay() + 7) % 7; return D(y, m, 1 + off + 7 * (n - 1)); };
const lastDow = (y, m, dow) => { const l = D(y, m + 1, 0); return D(y, m, l.getDate() - ((l.getDay() - dow + 7) % 7)); };
const addDays = (d, n) => D(d.getFullYear(), d.getMonth() + 1, d.getDate() + n);
function easter(y) {  // Anonymous Gregorian algorithm
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h - 7 * l) / 114);
  return D(y, Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1);
}

// Fixed and moving days for a given year: [date, id, note when it's today, priority, note when it's coming up (or null)]
function daysOf(y) {
  const thanks = nthDow(y, 11, 4, 4), xmas = D(y, 12, 25), e = easter(y);
  const advent1 = addDays(xmas, -((xmas.getDay() || 7) + 21));
  return [
    [D(y, 1, 1), 'newyear', "It's New Year's Day. Ask how they celebrated and if they have any resolutions.", 85, null],
    [D(y, 2, 14), 'valentine', "It's Valentine's Day. Tease them a little about plans (or lack of them).", 78, "Valentine's Day is coming up"],
    [addDays(e, -2), 'goodfriday', "It's Good Friday, a long weekend for many people.", 50, null],
    [e, 'easter', "It's Easter Sunday.", 70, 'Easter is coming up'],
    [nthDow(y, 5, 0, 2), 'mothers', "It's Mother's Day. Ask if they called their mom (gently; don't assume it's a happy topic).", 68, "Mother's Day is this weekend"],
    [nthDow(y, 6, 0, 3), 'fathers', "It's Father's Day in many countries. Ask gently.", 50, null],
    [D(y, 6, 21), 'solstice', "It's the longest day of the year.", 40, null],
    [lastDow(y, 3, 0), 'dstspring', 'The clocks went forward last night in Europe; everyone lost an hour of sleep.', 50, null],
    [lastDow(y, 10, 0), 'dstfall', 'The clocks went back last night in Europe; an extra hour of sleep, and it gets dark early now.', 50, null],
    [D(y, 10, 31), 'halloween', "It's Halloween. Ask about costumes, parties or scary movies.", 80, 'Halloween is in a few days; ask if they are dressing up'],
    [thanks, 'thanksgiving', "It's Thanksgiving in the US.", 45, null],
    [addDays(thanks, 1), 'blackfriday', "It's Black Friday. Ask if they are hunting deals or avoiding the madness.", 74, 'Black Friday is coming up'],
    [addDays(thanks, 4), 'cybermonday', "It's Cyber Monday: did they buy anything online?", 55, null],
    [advent1, 'advent', "It's the first Sunday of Advent; Christmas season officially starts.", 55, null],
    [D(y, 12, 6), 'nikolaus', "It's St. Nicholas Day (Nikolaus): in Germany kids find sweets in their boots.", 55, null],
    [D(y, 12, 21), 'darkest', "It's the shortest day of the year; from now on the days get longer.", 40, null],
    [D(y, 12, 24), 'xmaseve', "It's Christmas Eve. Ask what they are doing tonight and who they are with.", 92, null],
    [xmas, 'xmas', "It's Christmas Day. Ask how it's going, what they got, who they are with.", 93, 'Christmas is only a few days away; ask about gifts, plans, who they will spend it with'],
    [D(y, 12, 26), 'boxing', "It's the day after Christmas; leftovers and lazy mood.", 60, null],
    [D(y, 12, 31), 'nye', "It's New Year's Eve. Ask about plans for tonight.", 90, "New Year's Eve is coming up; ask about plans"],
  ];
}

export function calendarHooks(now = new Date()) {
  const out = [], y = now.getFullYear(), h = now.getHours(), dow = now.getDay(), date = now.getDate(), m = now.getMonth() + 1;
  const all = [...daysOf(y), ...daysOf(y + 1)];
  for (const [d, id, today, pri, soon] of all) {
    if (same(d, now)) out.push({ id: 'cal:' + id + ':' + y, text: today, pri });
    else if (soon) { const days = Math.round((d - D(y, m, date)) / 864e5); if (days > 0 && days <= 4) out.push({ id: 'soon:' + id + ':' + d.getFullYear(), text: soon + ` (in ${days} day${days > 1 ? 's' : ''}).`, pri: Math.round(pri * 0.6) }); }
  }
  if (m === 12 && date < 24) out.push({ id: 'season:xmas', text: 'It is the Christmas season: markets, lights, gift shopping, end-of-year stress.', pri: 38 });
  if (dow === 5 && date === 13) out.push({ id: 'cal:fri13', text: "It's Friday the 13th; joke about bad luck.", pri: 45 });
  const lastDay = D(y, m + 1, 0).getDate();
  if (date >= lastDay - 1 || date === 1) out.push({ id: 'payday', text: "It's the end/start of the month: payday for many people.", pri: 30 });
  // Weekday vibes
  if (dow === 5 && h >= 16) out.push({ id: 'wk:fri', text: "It's Friday night. Ask about their plans tonight.", pri: 58 });
  else if (dow === 6) out.push({ id: 'wk:sat', text: "It's Saturday. Ask what they are up to this weekend.", pri: 42 });
  else if (dow === 0 && h >= 16) out.push({ id: 'wk:sunev', text: "It's Sunday evening, the weekend is ending. Ask how it was / if they're ready for the week.", pri: 50 });
  else if (dow === 1 && h < 13) out.push({ id: 'wk:mon', text: "It's Monday morning.", pri: 46 });
  else if (dow === 5 && h < 16) out.push({ id: 'wk:friday', text: "It's Friday, almost weekend.", pri: 40 });
  return out;
}

export function holidayToday(now = new Date()) {
  const hit = calendarHooks(now).find(c => c.id.startsWith('cal:') || c.id === 'season:xmas');
  return hit ? hit.text.replace(/\. Ask.*$|\. Tease.*$/, '.').replace(/^It's /, '').replace(/^It is /, '').replace(/\.$/, '') : '';
}
