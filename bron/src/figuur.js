/* Getekende figuur: vaste ledemaatlengtes, houdingen via hand-/voetdoelen (IK) of hoeken. y = omhoog, vloer = 0 */
const FIG = (() => {
  const TORSO = 95, UA = 52, FA = 48, TH = 78, SH = 76, R = Math.PI / 180;
  const C = { skin: '#E9A983', skinF: '#CF8D68', top: '#0F6B66', topF: '#0A504D', leg: '#46305A', legF: '#33213F',
    shoe: '#F2A32B', shoeF: '#C57F17', hair: '#6B3F2A', wood: '#A9713F', woodD: '#80522B', band: '#E0245E', metal: '#2B1B33', roll: '#3B78C4' };
  const dir = a => [Math.cos(a * R), Math.sin(a * R)];
  const add = (p, d, l) => [p[0] + d[0] * l, p[1] + d[1] * l];
  function ik(a, t, l1, l2, s) {
    let dx = t[0] - a[0], dy = t[1] - a[1], d = Math.hypot(dx, dy) || 1;
    const m = (l1 + l2) * 0.998; const ux = dx / d, uy = dy / d;
    d = Math.max(Math.abs(l1 - l2) + 1, Math.min(m, d));
    const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)) * s;
    return [[a[0] + ux * x - uy * h, a[1] + uy * x + ux * h], [a[0] + ux * d, a[1] + uy * d]];
  }
  function limb(root, L, l1, l2) {
    if (L.t) return ik(root, L.t, l1, l2, L.s);
    const k = L.k == null ? 1 : L.k, k2 = L.k2 == null ? k : L.k2;
    const j = add(root, dir(L.a[0]), l1 * k); return [j, add(j, dir(L.a[1]), l2 * k2)];
  }
  function lerp(a, b, u) {
    if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * u;
    if (Array.isArray(a)) return a.map((v, i) => lerp(v, b[i], u));
    if (a && typeof a === 'object') { const o = {}; for (const k in a) o[k] = b && k in b ? lerp(a[k], b[k], u) : a[k]; return o; }
    return u < .5 ? a : b;
  }
  const DEF = { t: 90, c: 0, hd: null, fN: 0, fF: 0, su: 0, fk: 0,
    aN: { a: [-95, -80] }, aF: { a: [-95, -80] }, lN: { t: [300, 8], s: 1 }, lF: { t: [300, 8], s: 1 }, h: [300, 160] };
  const full = p => { const q = Object.assign({}, DEF, p); if (q.hd == null) q.hd = q.t; return q; };
  const ease = u => u * u * (3 - 2 * u);

  function solve(p, front) {
    const u = dir(p.t), side = [-u[1], u[0]], sh = add(p.h, u, TORSO), J = { h: p.h, sh, u, side };
    const off = front ? 27 : 0, ho = front ? 12 : 0;
    const shN = add(add(sh, side, off), u, front ? p.su - 6 : 0), shF = add(add(sh, side, -off), u, front ? p.su - 6 : 0);
    const hN = add(p.h, side, ho), hF = add(p.h, side, -ho);
    [J.elN, J.haN] = limb(shN, p.aN, UA, FA); [J.elF, J.haF] = limb(shF, p.aF, UA, FA);
    [J.knN, J.anN] = limb(hN, p.lN, TH, SH); [J.knF, J.anF] = limb(hF, p.lF, TH, SH);
    Object.assign(J, { shN, shF, hN, hF });
    J.hd = add(sh, dir(p.hd), front ? 36 : 35); return J;
  }
  const cyc = fr => fr.reduce((s, f) => s + f.d + f.hold, 0);
  /* houding op tijd t (s) binnen de lus; geeft ook de actieve stap */
  function at(fr, t) {
    const T = cyc(fr); t = ((t % T) + T) % T;
    for (let i = 0; i < fr.length; i++) {
      const f = fr[i], L = f.d + f.hold;
      if (t < L || i === fr.length - 1) {
        const a = full(fr[(i + fr.length - 1) % fr.length].p), b = full(f.p);
        return { p: t < f.d ? lerp(a, b, ease(t / f.d)) : b, i };
      } t -= L;
    }
  }
  const f1 = n => n.toFixed(1), P = q => f1(q[0]) + ',' + f1(-q[1]);
  const ln = (pts, w, c, o) => `<polyline points="${pts.map(P).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o || ''}/>`;
  const circ = (q, r, c, o) => `<circle cx="${f1(q[0])}" cy="${f1(-q[1])}" r="${r}" fill="${c}" ${o || ''}/>`;
  const rect = (x, y, w, h, c, r) => `<rect x="${f1(x)}" y="${f1(-y - h)}" width="${f1(w)}" height="${f1(h)}" rx="${r || 0}" fill="${c}"/>`;

  function prop(q) {
    if (q.k === 'stoel') { // d=-1: leuning links
      const x = q.x, w = 76, bx = q.d < 0 ? x : x + w;
      return ln([[x + 5, 62], [x + 3, 3]], 8, C.woodD) + ln([[x + w - 5, 62], [x + w - 3, 3]], 8, C.woodD) +
        ln([[bx + (q.d < 0 ? 4 : -4), 62], [bx + (q.d < 0 ? -3 : 3), 168]], 9, C.wood) + rect(bx - 8 + (q.d < 0 ? -2 : 2), 118, 14, 54, C.wood, 6) + rect(x - 2, 60, w + 4, 12, C.wood, 5);
    }
    if (q.k === 'mat') return rect(q.x, -9, q.w, 9, '#7FA08A', 4);
    if (q.k === 'matboven') return rect(q.x, q.y, q.w, q.h, '#A9C2AF', 14);
    if (q.k === 'muur') return rect(q.x, 0, 22, 330, '#B9A28F', 2);
    if (q.k === 'achtermuur') return rect(q.x, 0, q.w, 318, '#F1CFA5', 4) + rect(q.x, 0, q.w, 12, '#D9B084', 0);
    if (q.k === 'roller') return circ([q.x, q.r], q.r, C.roll) + circ([q.x, q.r], q.r * .45, '#8FB7E8');
    if (q.k === 'voeten') { // detail: voeten van bovenaf
      const zool = (x, y, c) => `<path d="M${x - 24} ${-y}q0 -11 12 -11q14 0 26 -3q18 -2 18 13q0 14 -18 13q-14 -2 -26 -1q-12 0 -12 -11Z" fill="${c}"/>`;
      return `<rect x="418" y="-150" width="134" height="112" rx="16" fill="#fff"/>` + (q.n ? zool(458, 92, C.shoeF) + zool(512, 92, C.shoe) : zool(466, 78, C.shoeF) + zool(494, 110, C.shoe));
    }
    return '';
  }
  const foot = (an, a, c) => { const d = dir(a), n = [d[1], -d[0]]; // zool onder de enkel
    const s = Math.abs(a) > 90 ? -1 : 1, b = add(an, n, 0);
    return ln([add(b, d, -3), add(b, d, 22)], 15, c); };
  const bell = (h, a) => { const d = dir(a), p1 = add(h, d, -15), p2 = add(h, d, 15);
    return ln([p1, p2], 6, C.metal) + ln([p1, add(h, d, -20)], 19, C.metal) + ln([p2, add(h, d, 20)], 19, C.metal); };

  function head(J, p, v) {
    const rot = -(p.hd - 90), fl = v.flip ? -1 : 1, x = f1(J.hd[0]), y = f1(-J.hd[1]);
    let s;
    if (v.front || p.fk > .5) s = `<circle cx="0" cy="-23" r="10" fill="${C.hair}"/><circle r="23.5" cy="-1" fill="${C.hair}"/><ellipse rx="18" ry="19.5" cy="3" fill="${C.skin}"/><path d="M-19 -3Q-8 -19 3 -15Q15 -13 19 -1Q16 -23 0 -23Q-17 -23 -19 -3Z" fill="${C.hair}"/><circle cx="-7" cy="3" r="2.2" fill="#2B1B33"/><circle cx="7" cy="3" r="2.2" fill="#2B1B33"/><path d="M-6 11Q0 16 6 11" stroke="#2B1B33" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    else s = `<circle cx="-21" cy="-12" r="10.5" fill="${C.hair}"/><circle r="22" fill="${C.skin}"/><path d="M20 -2L26 4L20 6Z" fill="${C.skin}"/><path d="M16 -15Q6 -9 -3 -9Q-1 4 -9 13Q-14 19 -18 15Q-27 2 -21 -12Q-12 -27 4 -24Q14 -22 16 -15Z" fill="${C.hair}"/><circle cx="12" cy="-2" r="2.4" fill="#2B1B33"/><path d="M10 10Q15 13 18 9" stroke="#2B1B33" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="-4" cy="3" r="4" fill="${C.skinF}"/>`;
    return `<g transform="translate(${x} ${y}) rotate(${f1(rot)}) scale(${fl} 1)">${s}</g>`;
  }
  function torso(J, p, v) {
    const mid = add(lerp(J.h, J.sh, .5), J.side, p.c * 1.6);
    const path = (w, c, d) => `<path d="M${P(J.h)} Q${P(mid)} ${P(J.sh)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d || ''}/>`;
    if (v.front) { const q = (a, w) => add(a, J.side, w), a = add(J.sh, J.u, -4);
      return `<polygon points="${[q(J.h, 20), q(a, 27), q(a, -27), q(J.h, -20)].map(P).join(' ')}" fill="${C.top}" stroke="${C.top}" stroke-width="16" stroke-linejoin="round"/>` +
        ln([q(J.h, 13), q(J.h, -13)], 32, C.leg); }
    return path(38, C.top) + `<path d="M${P(J.h)} L${P(add(J.h, [mid[0] - J.h[0], mid[1] - J.h[1]], .22))}" stroke="${C.leg}" stroke-width="40" stroke-linecap="round"/>`;
  }
  const arm = (s, e, h, f) => ln([s, e], f ? 15 : 17, f ? C.skinF : C.skin) + ln([e, h], f ? 13 : 14, f ? C.skinF : C.skin) + circ(h, 9, f ? C.skinF : C.skin) + ln([s, add(s, [e[0] - s[0], e[1] - s[1]], .38)], f ? 19 : 21, f ? C.topF : C.top);
  const leg = (h, k, a, f, fa, v) => (v.noFoot && !f && v.noFoot !== 2 ? '' : foot(a, fa, f ? C.shoeF : C.shoe)) + ln([h, k], f ? 26 : 28, f ? C.legF : C.leg) + ln([k, a], f ? 19 : 21, f ? C.legF : C.leg);

  /* v = versie {fr, props, front, flip, w:'2'|'1'|'borst', band:'voet'|'knie'} */
  function draw(v, t, opt = {}) {
    const { p, i } = at(v.fr, t), J = solve(p, v.front); let s = '';
    for (const q of v.props || []) s += prop(q);
    const ft = v.top ? () => '' : null;
    const legF = leg(J.hF, J.knF, J.anF, !v.front, v.front ? -62 : p.fF, v), legN = leg(J.hN, J.knN, J.anN, false, v.front ? -118 : p.fN, v);
    const W = opt.w ? v.w : null, wa = v.wa == null ? 0 : v.wa;
    const armF = arm(J.shF, J.elF, J.haF, !v.front), armN = arm(J.shN, J.elN, J.haN, false);
    const neck = ln([J.sh, J.hd], 15, C.skinF);
    if (v.front) s += neck + legF + legN + torso(J, p, v) + head(J, p, v) + armF + armN + (W ? bell(J.haF, 0) + bell(J.haN, 0) : '');
    else {
      s += (W === '2' ? bell(J.haF, wa) : '') + armF + legF;
      if (v.topview) s += legN + neck + torso(J, p, v) + head(J, p, v) + armN;
      else s += neck + torso(J, p, v) + legN + head(J, p, v) + (W && W !== 'borst' ? bell(J.haN, wa) : '') + (W === 'borst' ? bell(J.haN, 90) : '') + armN;
    }
    if (opt.w && v.band === 'voet') s += ln([J.haN, add(J.anN, [.3, 1], 12)], 5, C.band) + circ(J.haN, 7, C.band);
    if (opt.w && v.band === 'knie') { const a = lerp(J.h, J.knN, .74), d = [J.knN[0] - J.h[0], J.knN[1] - J.h[1]], l = Math.hypot(...d), n = [-d[1] / l, d[0] / l]; s += ln([add(a, n, 14), add(a, n, -14)], 11, C.band); }
    if (v.tr && !opt.still) for (const [j, a, b] of [].concat(v.tr[0].map ? v.tr : [v.tr])) s += arrow(v, j, a, b);
    return { svg: s, i };
  }
  function arrow(v, j, a, b) {
    const A = full(v.fr[a].p), B = full(v.fr[b].p), pts = [];
    for (let k = 0; k <= 10; k++) pts.push(solve(lerp(A, B, k / 10), v.front)[j]);
    if (v.tro) for (const p of pts) { p[0] += v.tro[0]; p[1] += v.tro[1]; }
    const e = pts[10], q = pts[8], an = Math.atan2(e[1] - q[1], e[0] - q[0]) / R;
    const tip = add(e, dir(an), 20);
    const one = (c, w) => ln([...pts.slice(1), add(e, dir(an), 12)], w, c) + ln([add(tip, dir(an + 145), 19), tip, add(tip, dir(an - 145), 19)], w, c);
    return `<g opacity=".95">${one('#fff', 11)}${one('#D3480F', 5.5)}</g>`;
  }
  function box(v) {
    if (v.vast) return v.vast;
    let x0 = 1e9, x1 = -1e9, y0 = -14, y1 = -1e9; const g = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
    for (const f of v.fr) { const J = solve(full(f.p), v.front); for (const k of ['h', 'sh', 'haN', 'haF', 'elN', 'elF', 'knN', 'knF', 'anN', 'anF', 'hd']) g(J[k][0], J[k][1]);
      g(J.hd[0] - 12, J.hd[1] + 12); g(J.hd[0] + 12, J.hd[1] + 12); }
    for (const q of v.props || []) { if (q.k === 'stoel') { g(q.x - 6, 172); g(q.x + 82, 0); } if (q.k === 'muur') { g(q.x + 14, 300); } if (q.k === 'voeten') g(530, 0); }
    const m = 34; x0 -= m; x1 += m; y1 += m - 4;
    let w = x1 - x0, h = y1 - y0 + 6; const need = h * 1.15; if (w < need) { x0 -= (need - w) / 2; w = need; }
    if (h < w * .5) h = w * .5;
    return [x0, -(y0 - 6) - h, w, h];
  }
  /* volledige svg-tekst; m = gespiegeld (linkerkant) */
  function svg(v, t, o = {}) {
    const b = v._b || (v._b = box(v)), d = draw(v, t, o);
    const fl = v.topview ? '' : `<rect x="${b[0] - 2000}" y="0" width="5000" height="400" fill="#F0B777"/>`;
    return { i: d.i, vb: b.map(f1).join(' '), g: `<g ${o.m ? `transform="translate(${f1(2 * b[0] + b[2])} 0) scale(-1 1)"` : ''}>${fl}${d.svg}</g>` };
  }
  return { svg, cyc, at };
})();
