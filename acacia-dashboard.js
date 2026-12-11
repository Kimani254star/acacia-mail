/* acacia-dashboard.js - Dashboard for Acacia Mail, same format as the Acacia Inventory / CRM dashboard
 * (greeting, 7D / 30D / 90D / 12M / Custom range, Export + Compose buttons, lime Unread card, Received / Sent / Starred cards,
 * Mail activity chart, dark Mail by folder panel, Unread, Recent activity, Top senders, Mailbox overview, Quick actions).
 * Load AFTER script.js. It only reads the mailbox (messages, contacts, tasks) and never changes it. */
(function (w) {
  'use strict';
  if (w.__acxMailDash) return; w.__acxMailDash = true;

  var CSS = ":root{--dz-lime:#c8f135;--dz-lime2:#b4e61d;--dz-ink:#111312;--dz-mut:#6d716a;--dz-card:#fff;--dz-bd:#e6e6e1;--dz-bg:#f3f3f0;--dz-chip:#f1f1ed}\nbody.dark{--dz-ink:#f1f3ec;--dz-mut:#9ba293;--dz-card:#1b2520;--dz-bd:#2c3a33;--dz-bg:#121b17;--dz-chip:#26332c}\n\n.dz{font-family:Inter,system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;color:var(--dz-ink);max-width:1500px;margin:0 auto}.dz *{box-sizing:border-box}.dz h1,.dz h2,.dz h3,.dz p,.dz b,.dz small,.dz span,.dz button,.dz input,.dz div{font-family:inherit}.dz button{cursor:pointer}.dz-head h1 em{font-family:\"Instrument Serif\",Georgia,serif}\n.dz-head{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:4px 0 22px}\n.dz-eye{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--dz-mut);margin-bottom:10px}.dz-eye i{width:7px;height:7px;border-radius:50%;background:#2fb344;box-shadow:0 0 0 3px rgba(47,179,68,.2)}\n.dz-head h1{margin:0;font-size:clamp(30px,4.2vw,46px);font-weight:600;letter-spacing:-.035em;line-height:1.05}.dz-head h1 em{font-family:\"Instrument Serif\",Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.01em;font-size:1.08em}\n.dz-head p{margin:10px 0 0;font-size:14px;color:var(--dz-mut)}\n.dz-hr{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.dz-range{display:flex;align-items:center;gap:2px}.dz-range button{border:0;background:transparent;color:var(--dz-mut);font-size:12.5px;font-weight:600;padding:8px 13px;border-radius:999px;transition:background .15s,color .15s}.dz-range button:hover{color:var(--dz-ink)}.dz-range button.on{background:var(--dz-ink);color:var(--dz-card)}\n.dz-btn{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--dz-bd);background:var(--dz-card);color:var(--dz-ink);font-size:13px;font-weight:600;padding:10px 16px;border-radius:999px;transition:filter .15s,transform .15s}.dz-btn:hover{filter:brightness(.97)}.dz-btn.lime{background:var(--dz-lime);border-color:var(--dz-lime);color:#111312}.dz-btn.lime:hover{background:var(--dz-lime2);filter:none}\n.dz-sel{border:1px solid var(--dz-bd);background:var(--dz-card);color:var(--dz-ink);font-size:13px;font-weight:600;padding:9px 34px 9px 14px;border-radius:999px;cursor:pointer;max-width:100%}.dz-dates{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--dz-mut);margin-left:8px}.dz-dates input{padding:7px 10px;border:1px solid var(--dz-bd);border-radius:10px;background:var(--dz-card);color:var(--dz-ink)}\n.dz-cust{display:flex;gap:8px;align-items:center;margin:-10px 0 18px;font-size:13px;color:var(--dz-mut)}.dz-cust input{padding:7px 10px;border:1px solid var(--dz-bd);border-radius:10px;background:var(--dz-card);color:var(--dz-ink)}\n.dz-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(142px,1fr));gap:12px}\n.dz-kpi,.dz-card{background:var(--dz-card);border:1px solid var(--dz-bd);border-radius:24px;min-width:0}\n.dz-kpi{position:relative;overflow:hidden;padding:18px 20px 16px;min-height:170px;display:flex;flex-direction:column}\n.dz-kpi.lime{background:linear-gradient(150deg,#d9fa56,#bdea22);border-color:transparent;color:#111312}\n.dz-kh{display:flex;align-items:center;gap:10px}.dz-ic{width:34px;height:34px;border-radius:50%;background:var(--dz-chip);display:inline-flex;align-items:center;justify-content:center;font-size:14px;flex:none}.dz-kpi.lime .dz-ic{background:#111312;color:var(--dz-lime)}\n.dz-kl{font-size:13px;font-weight:500;color:var(--dz-mut);flex:1}.dz-kpi.lime .dz-kl{color:rgba(17,19,18,.7)}\n.dz-go{width:30px;height:30px;border-radius:50%;border:0;background:var(--dz-chip);color:var(--dz-ink);display:inline-flex;align-items:center;justify-content:center;font-size:12px;flex:none;transition:transform .15s}.dz-go i{transform:rotate(45deg)}.dz-go:hover{transform:scale(1.08)}.dz-kpi.lime .dz-go{background:rgba(17,19,18,.1);color:#111312}\n.dz-kv{font-size:clamp(26px,2.6vw,34px);font-weight:700;letter-spacing:-.035em;margin:18px 0 10px;line-height:1.05;position:relative;z-index:1}.dz-cu{font-size:.46em;font-weight:600;letter-spacing:0;margin-right:5px;opacity:.65;vertical-align:.5em}\n.dz-kf{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:auto;position:relative;z-index:1}.dz-kf small{font-size:12px;color:var(--dz-mut)}.dz-kpi.lime .dz-kf small{color:rgba(17,19,18,.65)}.dz-kf small .dz-cu{font-size:1em;vertical-align:0;margin-right:3px}\n.dz-spark{position:absolute;right:18px;top:62px;width:34%;height:34px;opacity:.9}\n.dz-chip{display:inline-flex;align-items:center;gap:4px;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:999px;white-space:nowrap}.dz-chip.up{background:#e3f6c5;color:#2c6b0f}.dz-chip.down{background:#fde5e2;color:#b4301f}.dz-chip.flat{background:var(--dz-chip);color:var(--dz-mut)}.dz-kpi.lime .dz-chip{background:rgba(17,19,18,.12);color:#111312}\nbody.dark .dz-chip.up{background:#26401a;color:#b6ea85}body.dark .dz-chip.down{background:#4a2420;color:#f1a79c}\n.dz-g{display:grid;gap:16px;margin-top:16px}.dz-g.a{grid-template-columns:2fr 1fr}.dz-g.b{grid-template-columns:repeat(3,1fr)}.dz-g.c{grid-template-columns:1.2fr 1fr}\n.dz-card{padding:20px 22px}.dz-ch{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:14px}.dz-ch h3{margin:0;font-size:16px;font-weight:600;letter-spacing:-.01em}.dz-ch p{margin:5px 0 0;font-size:12.5px;color:var(--dz-mut);display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.dz-big{font-size:22px;font-weight:700;letter-spacing:-.03em;color:var(--dz-ink)}.dz-big .dz-cu{font-size:.55em}\n.dz-key{display:inline-flex;align-items:center;gap:6px;font-size:12px;margin-left:6px}.dz-key i{width:14px;height:3px;border-radius:2px;background:var(--dz-ink);display:inline-block;margin-left:8px}.dz-key i:first-child{margin-left:0}.dz-key i.prev{background:repeating-linear-gradient(90deg,#b9bcb3 0 4px,transparent 4px 8px)}\n.dz-chart{width:100%;height:auto;display:block}.dz-gl{stroke:var(--dz-bd)}.dz-ax{font-size:10.5px;fill:var(--dz-mut);font-family:Inter,system-ui,sans-serif}.dz-cur{stroke:var(--dz-ink)}.dz-prev{stroke:#b9bcb3}.dz-dot{stroke:var(--dz-ink)}\n.dz-card.dark{background:#111413;border-color:#111413;color:#f4f5ef}.dz-card.dark .dz-ch p{color:#9da398}.dz-card.dark .dz-go{background:rgba(255,255,255,.12);color:#fff}\nbody.dark .dz-card.dark{background:#0b100e;border-color:#2c3a33}\n.dz-stg{display:flex;flex-direction:column;gap:14px}.dz-st{display:flex;justify-content:space-between;align-items:baseline;font-size:13px;margin-bottom:6px;color:#c9cdc2}.dz-st b{color:#fff;font-size:14px;font-weight:600}.dz-st small{font-weight:400;font-size:11.5px;color:#9da398;margin-left:8px}\n.dz-bar{height:8px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}.dz-bar i{display:block;height:100%;border-radius:99px;background:var(--dz-lime)}.dz-bar.sm{height:6px;margin-top:7px;background:var(--dz-chip)}.dz-bar.sm i{background:var(--dz-ink)}\n.dz-conv{display:flex;align-items:baseline;gap:10px;margin-top:20px;padding-top:16px;border-top:1px solid rgba(255,255,255,.12);font-size:13px;color:#c9cdc2}.dz-conv b{font-size:24px;font-weight:700;color:var(--dz-lime);letter-spacing:-.03em}.dz-conv small{margin-left:auto;font-size:12px;color:#9da398}\n.dz-row{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--dz-bd);min-width:0}.dz-ch+.dz-row{border-top:0;padding-top:0}.dz-row[role=button]{cursor:pointer;border-radius:10px}.dz-row[role=button]:hover{background:var(--dz-chip)}\n.dz-ri{width:36px;height:36px;border-radius:50%;background:var(--dz-chip);display:inline-flex;align-items:center;justify-content:center;font-size:14px;flex:none}\n.dz-rm{flex:1;min-width:0}.dz-rm b{display:block;font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dz-rm small{display:block;font-size:12px;color:var(--dz-mut);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.dz-rr{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex:none}.dz-rr b{font-size:13px;font-weight:700}\n.dz-date{width:44px;height:44px;border-radius:12px;background:var(--dz-chip);text-align:center;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1}.dz-date small{font-size:10px;font-weight:600;color:var(--dz-mut);text-transform:uppercase;letter-spacing:.05em}.dz-date b{font-size:17px;font-weight:700}\n.dz-av{width:38px;height:38px;border-radius:50%;background:var(--dz-lime);color:#111312;font-size:13px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex:none}\n.dz-tag,.dz-card .dx-pill{font-size:11.5px;padding:3px 10px;border-radius:999px;font-weight:600;white-space:nowrap}.dz-tag{background:#e3f6c5;color:#2c6b0f}.dz-tag.kCall,.dz-tag.kEmail,.dz-tag.soon{background:#e3f0fd;color:#1565c0}.dz-tag.kTask{background:#fff1d6;color:#9a5b00}.dz-tag.over{background:#fde5e2;color:#b4301f}.dz-tag.today{background:#fff1d6;color:#9a5b00}\n.dz-card .dx-pill.p{background:#fff1d6;color:#9a5b00}.dz-card .dx-pill.n{background:#efe4f8;color:#7b3fa0}.dz-card .dx-pill.q{background:#e3f0fd;color:#1565c0}.dz-card .dx-pill.w{background:#e3f6c5;color:#2c6b0f}.dz-card .dx-pill.l{background:#fde5e2;color:#b4301f}\nbody.dark .dz-tag,body.dark .dz-card .dx-pill{filter:brightness(.92)}\n.dz-empty{color:var(--dz-mut);font-size:13px;padding:10px 0}\n.dz-ai{display:flex;align-items:center;gap:16px}.dz-ai>div{flex:1;min-width:0}.dz-ai h3{margin:0 0 6px;font-size:18px;font-weight:600;letter-spacing:-.02em}.dz-ai p{margin:0;font-size:13px;line-height:1.5;color:var(--dz-mut)}.dz-bot{width:56px;height:56px;border-radius:18px;background:var(--dz-ink);color:var(--dz-lime);font-size:22px;display:flex;align-items:center;justify-content:center;flex:none}\n.dz :focus-visible{outline:2px solid var(--dz-ink);outline-offset:2px}body.dark .dz :focus-visible{outline-color:var(--dz-lime)}\n@media(max-width:1180px){.dz-kpis{grid-template-columns:repeat(auto-fit,minmax(142px,1fr))}.dz-g.b{grid-template-columns:1fr 1fr}.dz-g.b>:last-child{grid-column:1/-1}}\n@media(max-width:1000px){.dz-g.a,.dz-g.c{grid-template-columns:1fr}}\n@media(max-width:720px){.dz-kpis,.dz-g.b{grid-template-columns:1fr}.dz-hr{width:100%}.dz-range{width:100%;flex-wrap:wrap;gap:8px}.dz-dates{margin-left:0;flex-wrap:wrap}.dz-card{padding:16px}.dz-ai{flex-wrap:wrap}.dz-btn.lime[onclick^=dxAI]{width:100%;justify-content:center}.dz-spark{width:34%}}\n#dashPane{display:none;flex:1;min-width:0;overflow:auto;background:var(--dz-bg);padding:24px 28px}#dashPane.on{display:block}\n.dz{letter-spacing:normal;line-height:1.5;font-size:13px}\n@media(max-width:720px){#dashPane{padding:16px}}";

  var P = { key: '30', from: '', to: '' };
  var num = function (v) { var n = parseFloat(v); return isNaN(n) ? 0 : n; };
  var iso = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  var kfmt = function (n) { n = num(n); var a = Math.abs(n); if (a >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M'; if (a >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K'; return String(Math.round(n)); };
  var E = function (s) { return esc(s); };
  var inR = function (d, a, b) { d = String(d || '').slice(0, 10); return !!d && d >= a && d <= b; };
  var pct = function (a, b) { if (!b) return a ? 100 : null; return Math.round((a - b) / b * 100); };
  var q = function (s) { return encodeURIComponent(String(s || '')).replace(/'/g, '%27'); };

  var PERIODS = [['fy', 'This financial year'], ['lfy', 'Last financial year'], ['ytd', 'Year to date'], ['month', 'This month'], ['lmonth', 'Last month'], ['qtr', 'This quarter'], ['lqtr', 'Last quarter'], ['30', 'Last 30 days'], ['90', 'Last 90 days'], ['365', 'Last 12 months'], ['week', 'This week'], ['today', 'Today'], ['all', 'All time'], ['custom', 'Custom range...']];
  function pLabel(k) { for (var i = 0; i < PERIODS.length; i++) if (PERIODS[i][0] === k) return PERIODS[i][1]; return 'Last 30 days'; }
  /* first month of the financial year: a settings value (1-12 or a month name) if present, otherwise October */
  function fyMonth() {
    var o = null; try { o = null; } catch (e) {} o = o || {};
    var v = (typeof window !== 'undefined' && window.ACX_FISCAL_START_MONTH) || o.fiscalStartMonth || o.fiscalYear || '';
    var n = parseInt(v, 10); if (n >= 1 && n <= 12) return n - 1;
    var names = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'], m = String(v).toLowerCase().match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/);
    return m ? names.indexOf(m[0]) : 9;
  }
  function earliest() {
    var m = '', today = iso(new Date());
    try { (typeof messages !== 'undefined' && messages || []).forEach(function (mm) { var x = ldate(mm); if (x && x >= '2000-01-01' && x <= today && (!m || x < m)) m = x; }); } catch (e) {}
    return m || iso(new Date(new Date().getFullYear(), 0, 1));
  }
  function range() {
    var t = new Date(); t.setHours(0, 0, 0, 0); var k = P.key, s, e, fm = fyMonth(), Y = t.getFullYear(), M = t.getMonth();
    if (!PERIODS.some(function (x) { return x[0] === k; })) k = P.key = '30';
    var fyS = new Date(M >= fm ? Y : Y - 1, fm, 1), fyE = function (st) { return new Date(st.getFullYear() + 1, st.getMonth(), 0); };
    if (k === 'custom' && P.from && P.to && P.from <= P.to) { s = new Date(P.from + 'T00:00:00'); e = new Date(P.to + 'T00:00:00'); }
    else if (k === 'fy') { s = fyS; e = fyE(fyS); }
    else if (k === 'lfy') { s = new Date(fyS.getFullYear() - 1, fm, 1); e = fyE(s); }
    else if (k === 'ytd') { s = fyS; e = new Date(t); }
    else if (k === 'month') { s = new Date(Y, M, 1); e = new Date(Y, M + 1, 0); }
    else if (k === 'lmonth') { s = new Date(Y, M - 1, 1); e = new Date(Y, M, 0); }
    else if (k === 'qtr' || k === 'lqtr') { var qs = new Date(Y, M - ((M - fm + 12) % 12 % 3), 1); if (k === 'lqtr') qs = new Date(qs.getFullYear(), qs.getMonth() - 3, 1); s = qs; e = new Date(qs.getFullYear(), qs.getMonth() + 3, 0); }
    else if (k === 'week') { var dow = (t.getDay() + 6) % 7; s = new Date(Y, M, t.getDate() - dow); e = new Date(s.getFullYear(), s.getMonth(), s.getDate() + 6); }
    else if (k === 'today') { s = new Date(t); e = new Date(t); }
    else if (k === 'all') { s = new Date(earliest() + 'T00:00:00'); e = new Date(t); }
    else if (k === '365') { s = new Date(Y - 1, M, t.getDate() + 1); e = new Date(t); }
    else { var d = k === '90' ? 90 : 30; s = new Date(t); s.setDate(t.getDate() - d + 1); e = new Date(t); }
    var n = Math.round((e - s) / 864e5) + 1, pe = new Date(s); pe.setDate(s.getDate() - 1); var ps = new Date(pe); ps.setDate(pe.getDate() - n + 1);
    return { s: iso(s), e: iso(e), ps: iso(ps), pe: iso(pe), n: n, sd: s, psd: ps, key: k };
  }

  function series(items, from, n, B) {
    var a = new Array(B).fill(0), span = n / B;
    items.forEach(function (it) { var d = String(it.d || '').slice(0, 10); if (!d) return; var k = Math.round((new Date(d + 'T00:00:00') - from) / 864e5); if (k < 0 || k >= n) return; a[Math.min(B - 1, Math.floor(k / span))] += 1; });
    return a;
  }
  function smooth(p) { var d = 'M' + p[0][0].toFixed(1) + ',' + p[0][1].toFixed(1); for (var i = 1; i < p.length; i++) { var cx = (p[i - 1][0] + p[i][0]) / 2; d += ' C' + cx.toFixed(1) + ',' + p[i - 1][1].toFixed(1) + ' ' + cx.toFixed(1) + ',' + p[i][1].toFixed(1) + ' ' + p[i][0].toFixed(1) + ',' + p[i][1].toFixed(1); } return d; }
  function spark(ev, R, color) {
    var B = Math.max(2, Math.min(10, R.n)), a = series(ev, R.sd, R.n, B), mx = Math.max.apply(null, a.concat([1]));
    var p = a.map(function (v, i) { return [i * 100 / (B - 1), 28 - v / mx * 24]; });
    return '<svg class="dz-spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><path d="' + smooth(p) + '" fill="none" stroke="' + color + '" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>';
  }
  function chip(a, b) {
    var p = pct(a, b);
    if (p === null) return '<span class="dz-chip flat"><i class="fa-solid fa-minus"></i> 0%</span>';
    return '<span class="dz-chip ' + (p < 0 ? 'down' : 'up') + '"><i class="fa-solid fa-caret-' + (p < 0 ? 'down' : 'up') + '"></i> ' + (p > 0 ? '+' : '') + p + '%</span>';
  }
  function actChart(ev, R) {
    var B = Math.max(2, Math.min(12, R.n)), span = R.n / B;
    var cu = series(ev, R.sd, R.n, B), pv = series(ev, R.psd, R.n, B);
    var raw = Math.max.apply(null, cu.concat(pv, [1])), step = Math.pow(10, Math.floor(Math.log10(raw / 4 || 1))), mx = Math.max(4, Math.ceil(raw / 4 / step) * step * 4);
    var W = 640, H = 250, L = 46, Bm = 28, T = 14, RR = 14, pw = W - L - RR, ph = H - Bm - T, g = '', lab = '', hit = '';
    for (var t = 0; t <= 4; t++) { var y = T + ph - ph * t / 4; g += '<line x1="' + L + '" x2="' + (W - RR) + '" y1="' + y + '" y2="' + y + '" class="dz-gl"/><text x="' + (L - 8) + '" y="' + (y + 4) + '" text-anchor="end" class="dz-ax">' + kfmt(mx * t / 4) + '</text>'; }
    var X = function (i) { return L + i * pw / (B - 1); }, Y = function (v) { return T + ph - ph * v / mx; };
    var pc = cu.map(function (v, i) { return [X(i), Y(v)]; }), pp = pv.map(function (v, i) { return [X(i), Y(v)]; }), every = Math.ceil(B / 6);
    for (var i = 0; i < B; i++) {
      var d0 = new Date(R.sd); d0.setDate(d0.getDate() + Math.floor(i * span));
      var l = R.n <= 62 ? d0.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : d0.toLocaleDateString('en-GB', { month: 'short' });
      if (i % every === 0) lab += '<text x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="middle" class="dz-ax">' + l + '</text>';
      hit += '<circle cx="' + pc[i][0].toFixed(1) + '" cy="' + pc[i][1].toFixed(1) + '" r="11" fill="transparent"><title>' + l + ': ' + cu[i] + ' message' + (cu[i] === 1 ? '' : 's') + '</title></circle>';
    }
    var last = pc[B - 1], base = T + ph, curve = smooth(pc);
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="dz-chart" role="img" aria-label="Mail activity, this period against the previous one"><defs><linearGradient id="dzg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8f135" stop-opacity=".7"/><stop offset="1" stop-color="#c8f135" stop-opacity="0"/></linearGradient></defs>' + g + lab +
      '<path d="' + smooth(pp) + '" fill="none" class="dz-prev" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>' +
      '<path d="' + curve + ' L' + last[0].toFixed(1) + ',' + base + ' L' + pc[0][0].toFixed(1) + ',' + base + ' Z" fill="url(#dzg)"/>' +
      '<path d="' + curve + '" fill="none" class="dz-cur" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="' + last[0].toFixed(1) + '" cy="' + last[1].toFixed(1) + '" r="6" fill="#c8f135" class="dz-dot" stroke-width="2.5"/>' + hit + '</svg>';
  }
  function rb(go) { return 'onclick="' + go + '" role="button" tabindex="0" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click()}"'; }
  function card(title, sub, link, body, cls) {
    return '<section class="dz-card ' + (cls || '') + '"><header class="dz-ch"><div><h3>' + title + '</h3>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (link ? '<button class="dz-go" aria-label="' + link[1] + '" title="' + link[1] + '" onclick="dzGo(\'' + link[0] + '\')"><i class="fa-solid fa-arrow-up"></i></button>' : '') + '</header>' + body + '</section>';
  }
  function css() {
    if (document.getElementById('dzStyle')) return;
    var l = document.createElement('link'); l.id = 'dzFonts'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@1&display=swap'; document.head.appendChild(l);
    var s = document.createElement('style'); s.id = 'dzStyle'; s.textContent = CSS + '.dz-kpi{min-width:0;padding-left:14px;padding-right:14px}.dz-kh{gap:6px}.dz-kh .dz-ic,.dz-kh .dz-go{width:30px;height:30px;flex:none}.dz-kl{min-width:0}'; document.head.appendChild(s);
  }
  function pane() {
    var p = document.getElementById('dashPane');
    if (p) return p;
    var lp = document.getElementById('listPane'); if (!lp || !lp.parentNode) return null;
    p = document.createElement('main'); p.id = 'dashPane';
    lp.parentNode.insertBefore(p, lp.nextSibling);
    return p;
  }

  /* ---- mailbox helpers (read only) ---- */
  var isRecv = function (m) { return m.folder === 'inbox' || m.folder === 'archive'; };
  var isSent = function (m) { return m.folder === 'sent'; };
  var ldate = function (m) { var d = new Date(m.date); return isNaN(d) ? '' : iso(d); };
  var who = function (m) { return String(m.from || m.addr || 'Unknown').trim() || 'Unknown'; };
  var ini = function (s) { var p = String(s || '?').replace(/[<>@].*$/, '').trim().split(/\s+/).filter(Boolean); return ((p[0] || '?')[0] + (p[1] ? p[1][0] : (p[0] || '')[1] || '')).toUpperCase(); };

  w.renderMailDash = function () {
    var host = pane(); if (!host) return;
    css();
    var keep = host.scrollTop;
    var R = range(), u = (typeof CURRENT !== 'undefined' && CURRENT) || {};
    var msgs = (typeof messages !== 'undefined' && messages) || [];
    var inbox = msgs.filter(function (m) { return m.folder === 'inbox'; });
    var unread = inbox.filter(function (m) { return !m.read; });
    var count = function (f) { return msgs.filter(function (m) { return m.folder === f; }).length; };
    var starred = msgs.filter(function (m) { return m.starred && m.folder !== 'trash'; });
    var withFiles = msgs.filter(function (m) { return m.folder !== 'trash' && m.attachments && m.attachments.length; }).length;

    var ev = [];
    msgs.forEach(function (m) { if (isRecv(m) || isSent(m)) ev.push({ d: ldate(m), t: isSent(m) ? 'Sent' : 'Received', m: m }); });
    var cnt = function (a, b, t) { return ev.filter(function (x) { return (!t || x.t === t) && inR(x.d, a, b); }).length; };
    var evIn = cnt(R.s, R.e), evPrev = cnt(R.ps, R.pe);
    var rcIn = cnt(R.s, R.e, 'Received'), rcPrev = cnt(R.ps, R.pe, 'Received');
    var snIn = cnt(R.s, R.e, 'Sent'), snPrev = cnt(R.ps, R.pe, 'Sent');
    var recvEv = ev.filter(function (x) { return x.t === 'Received'; }), sentEv = ev.filter(function (x) { return x.t === 'Sent'; });
    var vs = 'vs previous period';
    var lbR = range(); var label = P.key === 'custom' && P.from && P.to ? 'from ' + P.from + ' to ' + P.to : P.key === 'all' ? 'across all time' : '(' + pLabel(P.key).toLowerCase() + ': ' + lbR.s + ' to ' + lbR.e + ')';
    var first = String(u.name || '').trim().split(/\s+/)[0] || 'there', co = u.company || 'your workspace';
    var hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
    var dstr = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

    var kpi = function (o) {
      return '<div class="dz-kpi' + (o.lime ? ' lime' : '') + '"><div class="dz-kh"><span class="dz-ic"><i class="fa-solid fa-' + o.icon + '"></i></span><span class="dz-kl">' + o.label + '</span><button class="dz-go" aria-label="Open ' + o.label + '" onclick="dzGo(\'' + o.go + '\')"><i class="fa-solid fa-arrow-up"></i></button></div><div class="dz-kv">' + o.value + '</div><div class="dz-kf">' + o.chip + '<small>' + o.sub + '</small></div>' + (o.spark || '') + '</div>';
    };
    var kpis = '<div class="dz-kpis">' +
      kpi({ lime: 1, icon: 'envelope', label: 'Unread', go: 'inbox', value: String(unread.length), chip: unread.length ? '<span class="dz-chip down"><i class="fa-solid fa-caret-down"></i> To read</span>' : '<span class="dz-chip up"><i class="fa-solid fa-check"></i> Inbox zero</span>', sub: 'of ' + inbox.length + ' in your inbox' }) +
      kpi({ icon: 'inbox', label: 'Received', go: 'inbox', value: String(rcIn), chip: chip(rcIn, rcPrev), sub: vs, spark: spark(recvEv, R, '#2e9e47') }) +
      kpi({ icon: 'paper-plane', label: 'Sent', go: 'sent', value: String(snIn), chip: chip(snIn, snPrev), sub: count('drafts') + ' drafts \u00b7 ' + count('scheduled') + ' scheduled', spark: spark(sentEv, R, '#2e9e47') }) +
      kpi({ icon: 'star', label: 'Starred', go: 'starred', value: String(starred.length), chip: '<span class="dz-chip flat"><i class="fa-solid fa-paperclip"></i> ' + withFiles + ' with files</span>', sub: 'flagged messages' }) +
      kpi({ icon: 'tower-broadcast', label: 'Outbox', go: 'outbox', value: String(count('outbox')), chip: count('outbox') ? '<span class="dz-chip down"><i class="fa-solid fa-triangle-exclamation"></i> Not sent</span>' : '<span class="dz-chip up"><i class="fa-solid fa-check"></i> All clear</span>', sub: 'waiting to go out' }) + '</div>';

    var act = card('Mail activity', '<b class="dz-big">' + evIn + '</b> messages ' + chip(evIn, evPrev) + ' <span class="dz-key"><i class="cur"></i>This period <i class="prev"></i>Previous</span>', ['inbox', 'Open inbox'], actChart(ev, R), 'rev');

    var fl = [['inbox', 'Inbox'], ['sent', 'Sent'], ['drafts', 'Drafts'], ['scheduled', 'Scheduled'], ['outbox', 'Outbox'], ['archive', 'Archive'], ['spam', 'Spam']].map(function (f) { return { id: f[0], n: f[1], c: count(f[0]) }; });
    var fmax = Math.max.apply(null, fl.map(function (x) { return x.c; }).concat([1]));
    var total = fl.reduce(function (s, x) { return s + x.c; }, 0);
    var readRate = inbox.length ? Math.round((inbox.length - unread.length) / inbox.length * 100) : 100;
    var wp = card('Mail by folder', total + ' message' + (total === 1 ? '' : 's') + ' stored', ['all', 'Open all mail'],
      '<div class="dz-stg">' + (total ? fl.map(function (x) { return '<div class="dz-sr"><div class="dz-st"><span>' + x.n + '</span><b>' + x.c + (x.id === 'inbox' && unread.length ? '<small>' + unread.length + ' unread</small>' : '') + '</b></div><div class="dz-bar"><i style="width:' + (x.c ? Math.max(4, Math.round(x.c / fmax * 100)) : 0) + '%"></i></div></div>'; }).join('') : '<div class="dz-empty" style="color:#9da398">No mail yet. Compose a message to see it here.</div>') + '</div>' +
      '<div class="dz-conv"><span>Read rate</span><b>' + readRate + '%</b><small>' + (inbox.length - unread.length) + ' of ' + inbox.length + ' read</small></div>', 'dark');

    var unrows = unread.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); }).slice(0, 5);
    var ua = card('Unread messages', 'Waiting in your inbox', ['unread', 'View unread'], unrows.length ? unrows.map(function (m) {
      return '<div class="dz-row" ' + rb('dzOpen(' + m.id + ')') + '><span class="dz-av">' + E(ini(who(m))) + '</span><div class="dz-rm"><b>' + E(m.subject || '(no subject)') + '</b><small>' + E(who(m)) + ' \u00b7 ' + E(fmt(m.date)) + '</small></div>' + (m.attachments && m.attachments.length ? '<span class="dz-tag today"><i class="fa-solid fa-paperclip"></i></span>' : '') + '</div>';
    }).join('') : '<div class="dz-empty">You are all caught up. No unread messages.</div>');

    var rec = ev.slice().sort(function (a, b) { return new Date(b.m.date) - new Date(a.m.date); }).slice(0, 5);
    var ra = card('Recent activity', 'Messages sent and received', ['all', 'View all'], rec.length ? rec.map(function (x) {
      var s = x.t === 'Sent';
      return '<div class="dz-row" ' + rb('dzOpen(' + x.m.id + ')') + '><span class="dz-ri"><i class="fa-solid fa-' + (s ? 'paper-plane' : 'inbox') + '"></i></span><div class="dz-rm"><b>' + E(x.m.subject || '(no subject)') + '</b><small>' + E(s ? 'To ' + (x.m.to || '\u2014') : who(x.m)) + ' \u00b7 ' + E(fmt(x.m.date)) + '</small></div><span class="dz-tag ' + (s ? '' : 'kEmail') + '">' + x.t + '</span></div>';
    }).join('') : '<div class="dz-empty">No mail yet. Send a message to see activity.</div>');

    var sc = {}; msgs.forEach(function (m) { if (isRecv(m) && inR(ldate(m), R.s, R.e)) { var k = String(m.addr || who(m)).toLowerCase(); sc[k] = sc[k] || { n: who(m), a: m.addr || '', c: 0 }; sc[k].c++; } });
    var tops = Object.keys(sc).map(function (k) { return sc[k]; }).sort(function (a, b) { return b.c - a.c; }).slice(0, 5);
    var ta = card('Top senders', 'Who wrote to you most', ['inbox', 'Open inbox'], tops.length ? tops.map(function (r) {
      return '<div class="dz-row" ' + rb('dzFrom(\'' + q(r.a || r.n) + '\')') + '><span class="dz-av">' + E(ini(r.n)) + '</span><div class="dz-rm"><b>' + E(r.n) + '</b><small>' + E(r.a || '\u2014') + '</small></div><div class="dz-rr"><b>' + r.c + '</b></div></div>';
    }).join('') : '<div class="dz-empty">No received mail in this period.</div>');

    var openTasks = ((typeof tasks !== 'undefined' && tasks) || []).filter(function (t) { return !t.d; }).length;
    var nContacts = ((typeof contacts !== 'undefined' && contacts) || []).length;
    var ops = [['drafts', 'pen-to-square', 'Drafts', count('drafts')], ['scheduled', 'clock', 'Scheduled to send', count('scheduled')], ['rail:contacts', 'address-book', 'Contacts', nContacts], ['rail:tasks', 'list-check', 'Open tasks', openTasks]];
    var oa = card('Mailbox overview', 'Everything else in Acacia Mail', null, ops.map(function (o) {
      return '<div class="dz-row" ' + rb('dzGo(\'' + o[0] + '\')') + '><span class="dz-ri"><i class="fa-solid fa-' + o[1] + '"></i></span><div class="dz-rm"><b>' + o[2] + '</b></div><div class="dz-rr"><b>' + o[3] + '</b></div></div>';
    }).join(''));
    var qa = card('Quick actions', 'Jump straight to the job', null, [['compose', 'pen', 'Write a message'], ['unread', 'envelope-open', 'Review unread'], ['rail:calendar', 'calendar', 'Open calendar'], ['starred', 'star', 'Starred messages']].map(function (o) {
      return '<div class="dz-row" ' + rb('dzGo(\'' + o[0] + '\')') + '><span class="dz-ri"><i class="fa-solid fa-' + o[1] + '"></i></span><div class="dz-rm"><b>' + o[2] + '</b></div><span class="dz-go"><i class="fa-solid fa-arrow-up"></i></span></div>';
    }).join(''));

    var pr = range();
    var pills = '<select class="dz-sel" id="dzSel" aria-label="Period" onchange="dzP(this.value)">' + PERIODS.map(function (x) { return '<option value="' + x[0] + '"' + (P.key === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>' +
      '<span class="dz-dates"><input type="date" id="dzFrom" aria-label="From date" value="' + pr.s + '" onchange="dzC()"><span>to</span><input type="date" id="dzTo" aria-label="To date" value="' + pr.e + '" onchange="dzC()"></span>';
    var cust = '';
    host.innerHTML = '<div class="dz"><div class="dz-head"><div class="dz-hl"><div class="dz-eye"><i></i>' + E(dstr) + ' \u00b7 ' + unread.length + ' unread</div><h1>' + greet + ', <em>' + E(first) + '</em></h1><p>Here\'s how mail is moving at ' + E(co) + ' ' + label + '.</p></div>' +
      '<div class="dz-hr"><div class="dz-range" role="group" aria-label="Period">' + pills + '</div><button class="dz-btn" onclick="dzExport()"><i class="fa-solid fa-download"></i> Export</button><button class="dz-btn lime" onclick="dzGo(\'compose\')"><i class="fa-solid fa-pen"></i> Compose</button></div></div>' + cust + kpis +
      '<div class="dz-g a">' + act + wp + '</div><div class="dz-g b">' + ua + ra + ta + '</div><div class="dz-g c">' + oa + qa + '</div></div>';
    host.scrollTop = keep;
  };

  /* ---- navigation from the dashboard ---- */
  function toFolder(id, query) {
    state.folder = id; state.label = null; state.open = null; state.selected.clear();
    state.query = query || ''; var qi = document.getElementById('q'); if (qi) qi.value = state.query;
    render();
  }
  w.dzGo = function (id) {
    if (id === 'compose') { openComposer(); return; }
    if (id === 'unread') { toFolder('inbox', 'is:unread'); return; }
    if (id.indexOf('rail:') === 0) {
      state.rail = id.slice(5);
      var r = document.getElementById('rail'); if (r) r.classList.remove('hidden');
      document.querySelectorAll('#rail .tab').forEach(function (t) { t.classList.toggle('active', t.dataset.rail === state.rail); });
      renderRail(); return;
    }
    toFolder(id, '');
  };
  w.dzOpen = function (id) {
    var m = messages.find(function (x) { return x.id === id; }); if (!m) return;
    if (m.folder === 'drafts') { openMail(id); return; }
    state.folder = m.folder; state.label = null; state.query = ''; var qi = document.getElementById('q'); if (qi) qi.value = '';
    state.selected.clear(); openMail(id);
  };
  w.dzFrom = function (a) { toFolder('inbox', 'from:' + decodeURIComponent(a)); };
  w.dzP = function (k) { if (k === 'custom') { var r = range(); P.from = r.s; P.to = r.e; } else { P.from = P.to = ''; } P.key = k; w.renderMailDash(); };
  w.dzC = function () { var f = (document.getElementById('dzFrom') || {}).value || '', t = (document.getElementById('dzTo') || {}).value || ''; if (f && t && f <= t) { P.key = 'custom'; P.from = f; P.to = t; w.renderMailDash(); } };
  w.dzExport = function () {
    var R = range(), rows = [['Date', 'Folder', 'From', 'To', 'Subject']];
    messages.filter(function (m) { return (isRecv(m) || isSent(m)) && inR(ldate(m), R.s, R.e); })
      .sort(function (a, b) { return new Date(a.date) - new Date(b.date); })
      .forEach(function (m) { rows.push([ldate(m), m.folder, who(m), m.to || '', m.subject || '']); });
    var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' }));
    a.download = 'acacia-mail-' + R.s + '_to_' + R.e + '.csv'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  };

  /* called from render() in script.js: shows the dashboard on the Dashboard folder, hides it everywhere else */
  w.mailDashSync = function () {
    var p = pane(); if (!p) return;
    var on = state.folder === 'dashboard' && !state.label && !state.open;
    p.classList.toggle('on', on);
    if (!on) return;
    var lp = document.getElementById('listPane'), rd = document.getElementById('reader');
    if (lp) lp.style.display = 'none'; if (rd) rd.style.display = 'none';
    w.renderMailDash();
  };
})(window);
