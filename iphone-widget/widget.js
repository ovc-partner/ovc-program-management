// Club to-dos as capsules of liquid glass over a turquoise and navy light. Ticks, owners and dates live in the widget. The app's own list needs a login.
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);
const weekOf = (day, firstWeekday = 0) => daysFrom(day - (partsOf(day).weekday - firstWeekday + 7) % 7, 7);
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

// The first 6 are the weekly jobs of the club app: they come back each Monday. The others are one-off.
const WEEKLY = ["Call 5 schools", "Film clips at a social game", "Post 3 times on Instagram", "Reply to families waiting", "Send payment reminders", "Update the weekly numbers"];
const EXTRA = ["Set up the next game", "Check who has paid", "Share the game photos", "Message a sponsor", "Visit a school", "Confirm the coaches", "Book a court", "Plan women's training"];
const AREA = { "Call 5 schools": "Schools", "Film clips at a social game": "Marketing", "Post 3 times on Instagram": "Marketing", "Reply to families waiting": "Kids", "Send payment reminders": "Admin", "Update the weekly numbers": "Admin",
  "Set up the next game": "Social games", "Check who has paid": "Admin", "Share the game photos": "Marketing", "Message a sponsor": "Marketing", "Visit a school": "Schools", "Confirm the coaches": "Kids", "Book a court": "Social games", "Plan women's training": "Women's team" };
// Short names for medium, where 6 to-dos stand side by side
const SHORT = { "Film clips at a social game": "Film a social game", "Post 3 times on Instagram": "Post 3 on Insta", "Reply to families waiting": "Reply to families", "Send payment reminders": "Payment reminders", "Update the weekly numbers": "Weekly numbers",
  "Set up the next game": "Set up next game", "Check who has paid": "Check who paid", "Share the game photos": "Share photos", "Confirm the coaches": "Confirm coaches", "Plan women's training": "Women's training" };
// The volleyball of the club's picture: its 9 panels as 1 path
const BALL = [["M",0.697,0.837],["Q",0.581,0.895,0.447,0.911],["Q",0.318,0.924,0.198,0.899],["Q",0.316,0.988,0.467,0.998],["Q",0.616,1.008,0.736,0.939],["Q",0.723,0.884,0.697,0.837],["Z"],["M",0.627,0.694],["Q",0.497,0.759,0.346,0.775],["Q",0.197,0.784,0.066,0.745],["Q",0.093,0.799,0.141,0.849],["Q",0.158,0.837,0.176,0.849],["Q",0.193,0.853,0.21,0.855],["Q",0.243,0.864,0.277,0.867],["Q",0.344,0.875,0.413,0.871],["Q",0.448,0.868,0.482,0.866],["Q",0.517,0.859,0.55,0.847],["Q",0.621,0.83,0.682,0.795],["Q",0.657,0.743,0.627,0.694],["Z"],["M",0.003,0.529],["Q",0.005,0.617,0.039,0.694],["Q",0.17,0.735,0.323,0.733],["Q",0.476,0.723,0.603,0.655],["Q",0.561,0.585,0.499,0.526],["Q",0.383,0.56,0.25,0.556],["Q",0.12,0.56,0.003,0.529],["Z"],["M",0.587,0.331],["Q",0.541,0.405,0.524,0.491],["Q",0.621,0.585,0.682,0.701],["Q",0.742,0.803,0.776,0.916],["Q",0.848,0.87,0.901,0.8],["Q",0.888,0.788,0.887,0.77],["Q",0.885,0.754,0.881,0.739],["Q",0.871,0.708,0.861,0.677],["Q",0.836,0.614,0.8,0.555],["Q",0.719,0.42,0.587,0.331],["Z"],["M",0.666,0.193],["Q",0.633,0.241,0.607,0.291],["Q",0.735,0.38,0.825,0.511],["Q",0.898,0.623,0.929,0.753],["Q",0.964,0.7,0.982,0.637],["Q",0.964,0.631,0.963,0.612],["Q",0.959,0.598,0.956,0.583],["Q",0.945,0.554,0.936,0.524],["Q",0.91,0.464,0.876,0.407],["Q",0.793,0.279,0.666,0.193],["Z"],["M",0.763,0.074],["Q",0.727,0.113,0.691,0.156],["Q",0.805,0.237,0.889,0.35],["Q",0.959,0.448,0.995,0.56],["Q",1.012,0.425,0.961,0.308],["Q",0.901,0.163,0.763,0.074],["Z"],["M",0.0,0.482],["Q",0.05,0.5,0.106,0.506],["Q",0.127,0.242,0.304,0.042],["Q",0.163,0.098,0.076,0.235],["Q",0.007,0.346,0.0,0.482],["Z"],["M",0.313,0.509],["Q",0.4,0.512,0.479,0.486],["Q",0.543,0.244,0.724,0.054],["Q",0.649,0.015,0.563,0.003],["Q",0.538,0.033,0.506,0.064],["Q",0.477,0.093,0.452,0.126],["Q",0.408,0.187,0.378,0.254],["Q",0.322,0.372,0.313,0.509],["Z"],["M",0.38,0.015],["Q",0.38,0.034,0.363,0.045],["Q",0.348,0.058,0.334,0.074],["Q",0.308,0.105,0.284,0.136],["Q",0.243,0.196,0.213,0.261],["Q",0.162,0.377,0.151,0.509],["Q",0.209,0.516,0.269,0.511],["Q",0.287,0.214,0.504,0.002],["Q",0.439,-0.002,0.38,0.015],["Z"]];
const PEOPLE = ["Keri", "Cherry"];   // who a job can be given to, beside me and anyone
const APP = "https://volleyball-signup.vercel.app/", LOGO = "https://volleyball-signup.vercel.app/logo.png";

const today = ctx => dayOf(ctx.now, ctx.timeZone), monday = ctx => weekOf(today(ctx), 1)[0];
const typed = ctx => [...new Set(String(settingsOf(ctx).text ?? "").split(/[,;\n]/).map(s => s.trim()).filter(Boolean))].slice(0, 12);
const onList = (ctx, n) => ctx.state.on.includes(n) && !(EXTRA.includes(n) && ctx.state.done[n] < monday(ctx));
const jobsOf = ctx => { const own = typed(ctx); return [...own, ...[...WEEKLY, ...EXTRA].filter(n => onList(ctx, n) && !own.includes(n))]; };
const isDone = (ctx, n) => { const d = ctx.state.done[n]; return d != null && (typed(ctx).includes(n) || d >= monday(ctx)); };
const ownerOf = (ctx, n) => ctx.state.owner?.[n] ?? (typed(ctx).includes(n) ? "me" : "");   // "me", "" (anyone can claim it) or a name
const list = (ctx, mine) => jobsOf(ctx).filter(n => !mine || ownerOf(ctx, n) === "me");
const openOf = (ctx, mine) => list(ctx, mine).filter(n => !isDone(ctx, n));
const doneOf = (ctx, mine) => list(ctx, mine).filter(n => isDone(ctx, n)).sort((a, b) => ctx.state.done[b] - ctx.state.done[a]);
const doneThisWeek = ctx => (ctx.state.log ?? []).filter(([, d]) => d >= monday(ctx));   // the log keeps each job with the day it was done
const viewOf = ctx => ctx.state.view?.[ctx.family] ?? { tab: "all" };
const onMine = ctx => viewOf(ctx).tab === "me";
const see = (ctx, v) => { ctx.state.view = { ...(ctx.state.view ?? {}), [ctx.family]: { ...viewOf(ctx), ...v } }; };

const NAVY = "#0D1B5E", FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const ink = { light: NAVY, dark: "#FFFFFF" }, gray = { light: "#0D1B5ED9", dark: "#FFFFFFD9" }, tint = { light: "#0A7F76", dark: "#5CEBDD" };
const both = (light, dark) => ({ light, dark });
// The light behind the glass: white and turquoise by day, navy with a turquoise glow by night
const GROUND = { mesh: [both("#F4FFFE", "#0B1550"), both("#C4F3F0", "#10276F"), both("#8FE3E6", "#123F72"), both("#D3F8F5", "#0C1A5C"), both("#A6EBE7", "#123F78"), both("#7AD3E2", "#0E5570"), both("#A4EAE6", "#0E2A6C"), both("#7FD5E0", "#0D4A6E"), both("#6DB4E0", "#0B1A58")] };
const SHEEN = { linear: [both("#FFFFFF00", "#00000000"), both("#FFFFFFB3", "#00000000"), both("#FFFFFF00", "#00000000")], from: "leading", to: "trailing" };
// A crisp 1 pt highlight, brightest along the top and left, with a faint answer at the bottom right
const RIM = { linear: [both("#FFFFFF", "#FFFFFFE6"), both("#FFFFFFB3", "#FFFFFF4D"), both("#FFFFFF33", "#FFFFFF1A"), both("#FFFFFF99", "#FFFFFF59")], from: "topLeading", to: "bottomTrailing" };
const GLASS = { linear: [both("#FFFFFFB8", "#FFFFFF42"), both("#FFFFFF66", "#FFFFFF1F"), both("#FFFFFF52", "#FFFFFF17"), both("#FFFFFF7A", "#FFFFFF26")], from: "top", to: "bottom" };
const TRACK = both("#0D1B5E26", "#FFFFFF33"), FLUO = { radial: ["#7DFF5C", "#39FF14", "#2BF500"] }, GREEN = "#39FF14";
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, fontWidth: "condensed", color: ink, lineLimit: 1, ...o });
const SHADE = { shadow: { color: both("#0D3B6E1F", "#00000040"), radius: 5, x: 0, y: 2 } };   // only on the bar and the week: 10 shadows are the most that an iPhone takes
const sheet = (w, h, radius, more, kids) => ZStack({ width: w, height: h }, RoundedRectangle({ radius, fill: GLASS, width: w, height: h, ...more }), RoundedRectangle({ radius, stroke: RIM, lineWidth: 1, width: w - 1, height: h - 1 }), kids);
const glass = (w, h, radius, ...kids) => sheet(w, h, radius, {}, kids), raised = (w, h, radius, ...kids) => sheet(w, h, radius, SHADE, kids);
const chip = (w, h, label = "Oasis Volleyball Club") => ZStack({ width: w, height: h, label },
  RoundedRectangle({ radius: 8, fill: both("#FFFFFF00", "#FFFFFF"), width: w, height: h }), Image(LOGO, { mode: "fit", media: true, width: w - 6, height: h - 4 }));
const logo = (w, h) => Link(APP, chip(w, h, "Open the club app"));
// The tick: the gray volleyball, bright fluo green once the job is done
const ball = (on, size, name) => ZStack({ width: size, height: size, label: (on ? "Done, " : "Not done, ") + name }, Circle({ fill: both("#FFFFFFB3", "#0B155066"), width: size - 1.5, height: size - 1.5 }),
  Path({ d: BALL, fill: on ? { ...FLUO, radius: size * 0.6 } : { linear: [both("#D2DBE0", "#F2F6F7"), both("#7C8993", "#A3AFB6")], from: "topLeading", to: "bottomTrailing" }, width: size, height: size }));
const tick = (ctx, n, box, size) => { const on = isDone(ctx, n); return Button({ action: on ? "reopen" : "toggle", args: { name: n } }, ZStack({ width: box, height: box }, ball(on, size, n))); };
// The cup of the week with the count in its bowl
const cup = (ctx, h) => { const n = doneThisWeek(ctx).length, w = h; return ZStack({ align: "top", width: w, height: h, label: "Done this week" },
  Path({ d: [["M", 0.24, 0.12], ["L", 0.04, 0.12], ["C", 0.02, 0.42, 0.14, 0.5, 0.3, 0.52], ["M", 0.76, 0.12], ["L", 0.96, 0.12], ["C", 0.98, 0.42, 0.86, 0.5, 0.7, 0.52]], stroke: n ? GREEN : "#B9F5AC", lineWidth: Math.max(2.5, h / 16), width: w, height: h }),
  Path({ d: [["M", 0.18, 0], ["L", 0.82, 0], ["C", 0.82, 0.42, 0.78, 0.62, 0.56, 0.68], ["L", 0.56, 0.84], ["L", 0.74, 0.84], ["L", 0.74, 1], ["L", 0.26, 1], ["L", 0.26, 0.84], ["L", 0.44, 0.84], ["L", 0.44, 0.68], ["C", 0.22, 0.62, 0.18, 0.42, 0.18, 0], ["Z"]], fill: n ? GREEN : "#B9F5AC", width: w, height: h }),
  t(n, h > 80 ? 34 : h > 42 ? 17 : 13, "bold", { color: NAVY, minScale: 0.7, width: w * 0.5, height: h * 0.6, contentTransition: "numericText", accentable: true })); };
const pill = (label, action, args, on, o = {}) => Button({ action, args }, t(label, 13, "semibold", { label: on ? label + ", selected" : label, minScale: 0.85, color: on ? both("#FFFFFF", NAVY) : ink, height: 32, padding: { horizontal: 10 }, background: on ? ink : both("#FFFFFF99", "#FFFFFF1F"), border: on ? { color: tint, width: 2 } : { color: both("#FFFFFF", "#FFFFFF66"), width: 1 }, clip: "capsule", ...o }));
const round = (icon, label, action, args) => Button({ action, args }, raised(32, 32, 16, Icon(icon, { label, font: 17, weight: "semibold", color: ink })));
const day = (ctx, d) => formatOf(ctx.locale, { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(d * DAY));

// The arrows go between All to-dos and My to-dos
const nav = (ctx, w) => { const v = viewOf(ctx), to = { tab: onMine(ctx) ? "all" : "me" }, other = onMine(ctx) ? "All to-dos" : "My to-dos", arrow = (icon, label) => Button({ action: "show", args: to }, Icon(icon, { label, font: 17, weight: "bold", color: ink, width: 36, height: 32 }));
  return raised(w, 32, 16, HStack({ spacing: 0, width: w, height: 32 }, arrow("caret-left", "Back to " + other), t(v.adding ? "Add a to-do" : (onMine(ctx) ? "My to-dos" : "All to-dos") + " \u00B7 " + openOf(ctx, onMine(ctx)).length, 15, "bold", { minScale: 0.8, maxWidth: "infinity", contentTransition: "numericText" }), arrow("caret-right", "On to " + other))); };
const plus = ctx => viewOf(ctx).adding ? round("x", "Close", "adding", { on: false }) : round("plus", "Add a to-do", "adding", { on: true });

// A to-do is a capsule of glass with the ball as its knob. A done one stands at the bottom with its date
const who = (ctx, n) => { const o = ownerOf(ctx, n); return t(isDone(ctx, n) ? "Done " + day(ctx, ctx.state.done[n]) : o === "me" ? "Mine" : o, 15, "regular", { color: gray, fixedSize: true, padding: { trailing: 14 } }); };
const claim = n => Button({ action: "give", args: { name: n, to: "me" } }, HStack({ width: 60, height: 32 }, t("Claim", 15, "bold", { label: "Claim " + n, color: tint, maxWidth: "infinity", frameAlign: "trailing", padding: { trailing: 14 } })));
const words = (ctx, n, two) => { const on = isDone(ctx, n); return VStack({ align: "leading", spacing: 2, ...LEFT }, t(n, 15, on ? "regular" : "semibold", { minScale: 0.85, ...LEFT }), two ? t(AREA[n] ?? "My own", 15, "regular", { color: gray, ...LEFT }) : null); };
const row = (ctx, w, h, two) => n => { const free = !isDone(ctx, n) && ownerOf(ctx, n) === ""; return glass(w, h - 4, h / 2 - 2, HStack({ spacing: 6, width: w, height: h - 4 }, tick(ctx, n, Math.max(32, h - 4), Math.min(34, h - 8)),
  Button({ action: "open", args: { name: n } }, HStack({ spacing: 0, ...LEFT, height: Math.max(32, h - 4) }, words(ctx, n, two), free ? null : who(ctx, n))), free ? claim(n) : null)); };
const addRow = (ctx, w, h) => n => Button({ action: "add", args: { name: n } }, glass(w, h - 4, h / 2 - 2, HStack({ spacing: 10, width: w, height: h - 4, padding: { horizontal: 12 } }, Icon("plus", { label: "Add", font: 17, weight: "bold", color: ink }), t(n, 15, "semibold", LEFT), t(AREA[n], 15, "regular", { color: gray, fixedSize: true }))));
// Medium: 2 to-dos side by side
const cell = (ctx, w, adding) => n => { const name = t(SHORT[n] ?? n, 13, isDone(ctx, n) ? "regular" : "semibold", { minScale: 0.85, ...LEFT }), body = (kid, ch = 30) => glass(w, ch, ch / 2, HStack({ spacing: 5, width: w, height: ch }, kid));
  return ZStack({ width: w, height: 32 }, adding ? Button({ action: "add", args: { name: n } }, body([Icon("plus", { label: "Add", font: 17, weight: "bold", color: ink, padding: { leading: 8 } }), name], 32))
    : body([tick(ctx, n, 32, 26), Button({ action: "open", args: { name: n } }, HStack({ height: 32, ...LEFT }, name))])); };
const none = (label, h) => VStack({ spacing: 8, maxWidth: "infinity", height: h }, ball(true, 40, "all"), t(label, 15, "semibold"));
const edit = (ctx, w, h, n) => { const who = ownerOf(ctx, n), b = { maxWidth: "infinity", padding: 0 }, own = AREA[n] == null, line = HStack({ spacing: 8 }, pill("Mine", "give", { name: n, to: "me" }, who === "me", b), pill("Anyone", "give", { name: n, to: "" }, who === "", b), PEOPLE.map(p => pill(p, "give", { name: n, to: p }, who === p, b)));
  return VStack({ align: "leading", spacing: 10, width: w, height: h, frameAlign: "topLeading" }, HStack({ spacing: 8, height: 40, maxWidth: "infinity" }, t(n, 15, "bold", { lineLimit: 2, minScale: 0.85, padding: { leading: 4 }, ...LEFT }), own ? null : pill("Remove", "remove", { name: n }, false), round("x", "Close this to-do", "close")), line); };
const rows = (ctx, w, h, n, two) => { const v = viewOf(ctx), all = jobsOf(ctx), pair = ctx.family === "medium";
  if (v.job) return edit(ctx, w, h, v.job);
  const items = v.adding ? [...EXTRA, ...WEEKLY].filter(j => !all.includes(j)) : [...openOf(ctx, onMine(ctx)), ...doneOf(ctx, onMine(ctx))], id = v.adding ? "add" : onMine(ctx) ? "mine" : "all";
  if (!items.length) return none(v.adding ? "All on the list" : "Nothing here yet", h);
  if (pair) { const c = (w - 8) / 2, two = items.filter((_, i) => i % 2 === 0).map((a, i) => [a, items[i * 2 + 1]]); return ZStack({ width: w, height: h }, List({ id, spacing: 0 }, two.map(p => HStack({ spacing: 8, height: 32, maxWidth: "infinity" }, p.map(j => j ? cell(ctx, c, v.adding)(j) : ZStack({ width: c, height: 32 })))))); }
  const paged = items.length > n, rh = Math.floor(paged ? (h - 24) / (n - 1) : h / n);   // the page buttons take a line of 24
  return ZStack({ width: w, height: h }, List({ id, spacing: 0 }, items.map(j => ZStack({ height: rh, maxWidth: "infinity" }, (v.adding ? addRow(ctx, w, rh) : row(ctx, w, rh, two))(j))))); };

// Done this week: the cup, and how far the list is
const stat = (ctx, w, h) => { const got = doneThisWeek(ctx).length, left = openOf(ctx).length, bw = w - 44 - 40, part = got / Math.max(1, got + left);
  return raised(w, h, 20, HStack({ spacing: 12, width: w, height: h, padding: { horizontal: 14 } }, cup(ctx, 42), VStack({ align: "leading", spacing: 6, ...LEFT }, HStack({ spacing: 8, maxWidth: "infinity" }, t("Done this week", 15, "semibold", LEFT), t(got + " of " + (got + left), 15, "regular", { color: gray })),
    ZStack({ align: "leading", frameAlign: "leading", width: bw, height: 8, clip: "capsule", background: TRACK, label: got + " done, " + left + " left" }, Rectangle({ fill: GREEN, width: Math.max(0.1, bw * part), height: 8 }))))); };
const week = (ctx, w, h, radius) => { const days = weekOf(today(ctx), 1), log = doneThisWeek(ctx), n = days.map(d => log.filter(e => e[1] === d).length), top = Math.max(4, ...n), bar = h - 80, c = Math.min(h - 28, 120);
  return raised(w, h, radius, HStack({ spacing: 18, width: w, height: h, padding: { horizontal: 16 } }, cup(ctx, c), VStack({ align: "leading", spacing: 8, ...LEFT }, t("Done this week", 15, "semibold", LEFT),
    HStack({ align: "bottom", spacing: 0, maxWidth: "infinity" }, days.map((d, i) => VStack({ spacing: 6, maxWidth: "infinity" },
      ZStack({ align: "bottom", frameAlign: "bottom", width: 12, height: bar }, Capsule({ fill: n[i] ? GREEN : TRACK, width: 12, height: Math.max(12, n[i] / top * bar) })),
      t(formatOf(ctx.locale, { weekday: "narrow", timeZone: "UTC" }).format(new Date(d * DAY)), 13, d === today(ctx) ? "bold" : "regular", { label: formatOf(ctx.locale, { weekday: "long", timeZone: "UTC" }).format(new Date(d * DAY)) + ", " + n[i] + " done", color: d === today(ctx) ? ink : gray }))))))); };

widget = {
  layout: 2,
  initialState: { on: WEEKLY, done: {}, last: null, owner: { "Update the weekly numbers": "me" }, log: null, view: null },
  settings: { text: { title: "My to-dos", type: "text", default: "" } },
  refreshMinutes: 720,
  timeline: ctx => midnights(ctx.now),
  leftOut: { small: ["add", "adding", "open", "close", "give", "remove", "show", "reopen"], medium: ["undo"], large: ["undo"], extraLarge: ["undo"] },
  actions: {
    toggle(ctx, { name }) { const s = ctx.state, d = today(ctx); if (isDone(ctx, name)) return; s.done[name] = d; s.last = name; if (ownerOf(ctx, name) === "") s.owner = { ...(s.owner ?? {}), [name]: "me" };
      s.log = [...(s.log ?? []), [name, d]].slice(-200); const keys = Object.keys(s.done); if (keys.length > 60) delete s.done[keys[0]]; },
    reopen(ctx, { name }) { const s = ctx.state, d = s.done[name]; delete s.done[name]; s.log = (s.log ?? []).filter(e => !(e[0] === name && e[1] === d)); if (s.last === name) s.last = null; },
    undo(ctx) { if (ctx.state.last) widget.actions.reopen(ctx, { name: ctx.state.last }); },
    give(ctx, { name, to }) { ctx.state.owner = { ...(ctx.state.owner ?? {}), [name]: to }; if (viewOf(ctx).job) see(ctx, { job: null }); },
    add(ctx, { name }) { const s = ctx.state; s.on = [...s.on.filter(n => n !== name), name]; delete s.done[name]; s.owner = { ...(s.owner ?? {}), [name]: onMine(ctx) ? "me" : "" }; },
    remove(ctx, { name }) { ctx.state.on = ctx.state.on.filter(n => n !== name); see(ctx, { job: null }); },
    open(ctx, { name }) { see(ctx, { job: name, adding: false }); },
    close(ctx) { see(ctx, { job: null }); },
    adding(ctx, { on }) { see(ctx, { adding: on, job: null }); },
    show(ctx, { tab }) { see(ctx, { tab, adding: false, job: null }); },
  },
  render(ctx) {
    const f = ctx.family, W = ctx.width - 32, H = ctx.height - 32, w = ctx.width, h = ctx.height;
    const page = kid => ZStack({ fullBleed: true, padding: 0, containerBackground: GROUND, tint, color: ink, ...FULL },
      Path({ d: [["M", 0, 0.62], ["C", 0.3, 0.5, 0.55, 0.3, 0.72, 0], ["L", 0.98, 0], ["C", 0.8, 0.45, 0.45, 0.85, 0, 1], ["Z"]], fill: SHEEN, width: w, height: h, blur: 10 }),
      RoundedRectangle({ radius: "concentric", stroke: RIM, lineWidth: 2, ...FULL }), kid);
    if (f === "small") { const n = openOf(ctx, true)[0] ?? openOf(ctx)[0], left = openOf(ctx).length;
      return page(VStack({ align: "leading", spacing: 0, width: W, height: H },
        HStack({ spacing: 0, width: W, height: 32 }, chip(46, 30), Spacer({ minLength: 0 }), cup(ctx, 32)),
        VStack({ ...FULL, frameAlign: "leading", padding: { horizontal: 4 } }, t(n ?? "All done", 17, "bold", { lineLimit: 3, minScale: 0.77, ...LEFT })),
        HStack({ spacing: 8, width: W, height: 40 }, n ? Button({ action: "toggle", args: { name: n } }, glass(90, 38, 19, HStack({ spacing: 6, width: 90, height: 38, padding: { leading: 3 } }, ball(false, 32, n), t(left + " left", 13, "semibold", LEFT)))) : glass(90, 38, 19, HStack({ spacing: 6, width: 90, height: 38, padding: { leading: 3 } }, ball(true, 32, "all"), t("0 left", 13, "semibold", LEFT))),
          Button({ action: "undo", hidden: !ctx.state.last }, Icon("arrow-bend-up-left", { label: "Undo", font: 17, weight: "semibold", color: ink, width: 32, height: 32 }))))); }
    if (f === "medium") return page(VStack({ spacing: 2, width: W, height: H }, HStack({ spacing: 8, width: W, height: 32 }, logo(48, 32), nav(ctx, W - 48 - 32 - 32 - 24), cup(ctx, 30), plus(ctx)), rows(ctx, W, H - 34, 3)));
    const bar = c => HStack({ spacing: 8, width: c, height: 32 }, logo(48, 32), nav(ctx, c - 48 - 32 - 16), plus(ctx));
    if (f === "extraWide") { const c = (W - 32) / 2; return page(HStack({ align: "top", spacing: 32, width: W, height: H }, VStack({ spacing: 10, height: H }, bar(c), week(ctx, c, H - 42, "concentric")), rows(ctx, c, H, 7, true))); }
    if (f === "extraLarge") return page(VStack({ spacing: 8, width: W, height: H }, bar(W), week(ctx, W, 124, 22), rows(ctx, W, H - 172, 6, true)));
    return page(VStack({ spacing: 8, width: W, height: H }, bar(W), stat(ctx, W, 58), rows(ctx, W, H - 106, 6, false)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const n = openOf(ctx).length, d = doneOf(ctx).length; return Gauge({ value: d, max: Math.max(1, n + d), valueLabel: String(n), label: "Left", style: "circularCapacity" }); },
    rectangular: ctx => { const all = openOf(ctx), mine = openOf(ctx, true); return VStack({ align: "leading", spacing: 0, ...LEFT }, Text("Club: " + all.length + " left", { font: 15, weight: "semibold", lineLimit: 1 }), Text(mine[0] ?? all[0] ?? "All done", { font: 15, lineLimit: 2, minScale: 0.8 })); },
    inline: ctx => Text(openOf(ctx).length + " to do, " + openOf(ctx, true).length + " mine"),
  },
};
