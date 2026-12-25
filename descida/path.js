// Course generator: a winding, descending street. Deterministic from a seed.
function buildPath(seed0, LEN, EXTRA, O) {
  O = O || {}; const MG = O.mag || [0.55, 2.7], GP = O.gap || [20, 60], LK = O.lenK || 32, ST = O.steep || [[400, 540], [960, 1100], [1440, 1580]], SA = O.straightAfter || 1e9;
  let seed = seed0;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const R = (a, b) => a + (b - a) * rnd();
  const N = LEN + EXTRA;
  const turns = [];
  let s = 45, h = 0;
  while (s < Math.min(N - 90, SA)) {
    const mag = R(MG[0], MG[1]);
    let dir = h > 0.2 ? -1 : (h < -0.2 ? 1 : (rnd() < 0.5 ? -1 : 1));
    if (rnd() < 0.15) dir = -dir;
    const A = mag * dir;
    const len = Math.max(LK, Math.abs(A) * LK);
    /* stretches that must stay straight: a hall, a bridge, a gate */
    for (const [a, b] of O.flat || []) if (s < b && s + len > a) s = b;
    turns.push({ s, len, A });
    h += A;
    s += len + R(GP[0], GP[1]);
  }
  const px = new Float32Array(N + 2), py = new Float32Array(N + 2), pz = new Float32Array(N + 2);
  const tx = new Float32Array(N + 2), tz = new Float32Array(N + 2), ka = new Float32Array(N + 2);
  const kth = (q) => {
    let k = 0;
    for (const t of turns) if (q >= t.s && q < t.s + t.len) k += (t.A / t.len) * (1 - Math.cos(2 * Math.PI * (q - t.s) / t.len));
    return k;
  };
  let th = 0;
  tx[0] = 1; tz[0] = 0;
  for (let i = 1; i <= N + 1; i++) {
    const k = kth(i - 0.5);
    ka[i - 1] = k;
    th += k;
    tx[i] = Math.cos(th); tz[i] = Math.sin(th);
    const mx = (tx[i - 1] + tx[i]) / 2, mz = (tz[i - 1] + tz[i]) / 2;
    px[i] = px[i - 1] + mx; pz[i] = pz[i - 1] + mz;
    const q = i;
    let steep = 0;
    for (const [a, b] of ST) if (q >= a && q <= b) steep += 0.08 * Math.pow(Math.sin(Math.PI * (q - a) / (b - a)), 2);
    py[i] = py[i - 1] - (0.085 + 0.035 * Math.sin(q * 0.013) + 0.02 * Math.sin(q * 0.05) + steep);
  }
  ka[N + 1] = 0;
  return { N, px, py, pz, tx, tz, ka, turns, rnd, R };
}
if (typeof module !== 'undefined') module.exports = { buildPath };
