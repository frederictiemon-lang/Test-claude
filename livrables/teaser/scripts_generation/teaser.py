"""Teaser motion GBO AFRICA GROUP, 12 s, 16:9, 3840x2160, 60 i/s, sans son.

Les noms des poles et le logo sont pris tels quels dans les images fournies (aucune police
de substitution, aucun redessin). Mise a l'echelle uniforme uniquement.
Usage : python3 teaser.py render OUTDIR [i0 i1]   |   python3 teaser.py frames OUTDIR i i i ...
"""
import math
import os
import sys

import cv2
import numpy as np

W, H, FPS, N = 3840, 2160, 60, 720
CX, CY = W / 2, H / 2
HERE = os.path.dirname(os.path.abspath(__file__))
IN = os.path.join(HERE, 'in')
C = np.array([198, 242, 2], np.float32) / 255      # vert des mots-marques (C6F202)
CL = np.array([193, 244, 5], np.float32) / 255     # vert mesure dans le fichier du logo
HOT = np.array([0.93, 1.0, 0.62], np.float32)      # coeur lumineux (vert tres clair)


# ---------------------------------------------------------------- outils de temps
def clamp(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def prog(t, t0, t1):
    return clamp((t - t0) / (t1 - t0))


def eo_cubic(u):
    return 1 - (1 - u) ** 3


def ei_cubic(u):
    return u ** 3


def eio_cubic(u):
    return 4 * u ** 3 if u < .5 else 1 - (-2 * u + 2) ** 3 / 2


def eo_expo(u):
    return 1.0 if u >= 1 else 1 - 2 ** (-10 * u)


def eo_back(u, s=1.2):
    u -= 1
    return 1 + (s + 1) * u ** 3 + s * u ** 2


def inv_eio(y):
    return (y / 4) ** (1 / 3) if y < .5 else 1 - (2 - 2 * y) ** (1 / 3) / 2


def smooth(u):
    return u * u * (3 - 2 * u)


def flash(t, tp, dec, rise=0.05):
    """impulsion : montee rapide jusqu'a tp, puis decroissance exponentielle"""
    if t < tp - rise:
        return 0.0
    if t < tp:
        return smooth((t - (tp - rise)) / rise)
    return math.exp(-(t - tp) / dec)


# ---------------------------------------------------------------- sprites
def load_alpha(name, ref):
    a = cv2.imread(os.path.join(IN, name + '.png'))
    m = a.max(axis=2).astype(np.float32)
    al = np.clip((m - 4) / (ref - 4), 0, 1)
    ys, xs = np.where(al > 0.02)
    return al[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def rescale(al, s):
    h, w = al.shape
    size = (max(1, round(w * s)), max(1, round(h * s)))
    if s > 1:
        r = cv2.resize(al, size, interpolation=cv2.INTER_CUBIC)
        # recentrage du contour sur l'isoligne 0,5 : bords nets, forme inchangee
        return np.clip((r - 0.5) * (s * 1.1) + 0.5, 0, 1)
    return cv2.resize(al, size, interpolation=cv2.INTER_AREA)


class Word:
    def __init__(self, name, height=None, width=None, ref=242, pad=48):
        al = load_alpha(name, ref)
        s = height / al.shape[0] if height else width / al.shape[1]
        core = rescale(al, s)
        self.gh, self.gw = core.shape
        self.full = cv2.copyMakeBorder(core, pad, pad, pad, pad, cv2.BORDER_CONSTANT, value=0)
        self.h, self.w = self.full.shape
        col = self.full.max(axis=0) > 0.03
        segs, x0, inside = [], 0, False
        for x, v in enumerate(col):
            if v and not inside:
                x0, inside = x, True
            elif not v and inside:
                segs.append((x0, x))
                inside = False
        self.glyphs = []          # (sprite, decalage du centre par rapport au centre du mot)
        for a, b in segs:
            g0, g1 = max(0, a - pad), min(self.w, b + pad)
            g = np.zeros((self.h, g1 - g0), np.float32)
            g[:, a - g0:b - g0] = self.full[:, a:b]
            self.glyphs.append((g, (g0 + g1) / 2 - self.w / 2))


def blit(L, spr, cx, cy, scale=1.0, op=1.0, blur=0.0, mblur=0):
    if op <= 0.002:
        return
    if blur > 0.3:
        p = int(3 * blur) + 2
        spr = cv2.GaussianBlur(cv2.copyMakeBorder(spr, p, p, p, p, cv2.BORDER_CONSTANT, value=0), (0, 0), blur)
    if mblur >= 2:
        k = int(mblur)
        spr = cv2.blur(cv2.copyMakeBorder(spr, 0, 0, k, k, cv2.BORDER_CONSTANT, value=0), (k, 1))
    if abs(scale - 1) > 1e-4:
        h, w = spr.shape
        size = (max(1, round(w * scale)), max(1, round(h * scale)))
        spr = cv2.resize(spr, size, interpolation=cv2.INTER_LINEAR if scale > 1 else cv2.INTER_AREA)
    h, w = spr.shape
    x0, y0 = int(round(cx - w / 2)), int(round(cy - h / 2))
    xa, ya, xb, yb = max(0, x0), max(0, y0), min(W, x0 + w), min(H, y0 + h)
    if xb <= xa or yb <= ya:
        return
    src = spr[ya - y0:yb - y0, xa - x0:xb - x0]
    if op < 0.999:
        src = src * op
    np.maximum(L[ya:yb, xa:xb], src, out=L[ya:yb, xa:xb])


# ---------------------------------------------------------------- primitives lumineuses
def hline(L, y, x0, x1, sigma, inten, xprof=None):
    x0, x1 = int(max(0, x0)), int(min(W, x1))
    if x1 <= x0 or inten <= 0.002:
        return
    r = int(sigma * 4) + 1
    ya, yb = int(max(0, y - r)), int(min(H, y + r + 1))
    if yb <= ya:
        return
    ys = np.arange(ya, yb, dtype=np.float32)
    band = (np.exp(-0.5 * ((ys - y) / sigma) ** 2) * inten)[:, None]
    if xprof is not None:
        band = band * xprof(np.arange(x0, x1, dtype=np.float32))[None, :]
    else:
        band = np.repeat(band, x1 - x0, axis=1)
    np.maximum(L[ya:yb, x0:x1], band.astype(np.float32), out=L[ya:yb, x0:x1])


def blob(L, x, y, sx, inten, sy=None):
    sy = sy or sx
    if inten <= 0.002:
        return
    rx, ry = int(4 * sx) + 1, int(4 * sy) + 1
    xa, xb, ya, yb = int(max(0, x - rx)), int(min(W, x + rx + 1)), int(max(0, y - ry)), int(min(H, y + ry + 1))
    if xb <= xa or yb <= ya:
        return
    xs = np.arange(xa, xb, dtype=np.float32)
    ys = np.arange(ya, yb, dtype=np.float32)
    g = np.exp(-0.5 * (((ys[:, None] - y) / sy) ** 2 + ((xs[None, :] - x) / sx) ** 2)) * inten
    np.maximum(L[ya:yb, xa:xb], g.astype(np.float32), out=L[ya:yb, xa:xb])


def sweep(c, bx, slant, i_core, i_soft):
    half = abs(slant) * H / 2 + 300
    xa, xb = int(max(0, bx - half)), int(min(W, bx + half))
    if xb <= xa:
        return
    xs = np.arange(xa, xb, dtype=np.float32)[None, :]
    ys = np.arange(H, dtype=np.float32)[:, None]
    d = xs - (bx + slant * (ys - CY))
    np.maximum(c.X[:, xa:xb], np.exp(-0.5 * (d / 9) ** 2) * i_core, out=c.X[:, xa:xb])
    np.maximum(c.F[:, xa:xb], np.exp(-0.5 * (d / 70) ** 2) * i_soft, out=c.F[:, xa:xb])


def wipe_mask(bx, slant, soft=22):
    xs = np.arange(W, dtype=np.float32)[None, :]
    ys = np.arange(H, dtype=np.float32)[:, None]
    return np.clip((bx + slant * (ys - CY) - xs) / soft + 0.5, 0, 1)


def P(v):
    return int(round(v * 16))


def dot(F8, x, y, r, inten):
    v = int(clamp(inten) * 255)
    if v > 0:
        cv2.circle(F8, (P(x), P(y)), max(1, P(r)), v, -1, cv2.LINE_AA, 4)


def seg(F8, x0, y0, x1, y1, th, inten):
    v = int(clamp(inten) * 255)
    if v > 0:
        cv2.line(F8, (P(x0), P(y0)), (P(x1), P(y1)), v, max(1, int(round(th))), cv2.LINE_AA, 4)


# ---------------------------------------------------------------- contexte de rendu
class Ctx:
    def __init__(self):
        self.T = np.zeros((H, W), np.float32)
        self.F = np.zeros((H, W), np.float32)
        self.X = np.zeros((H, W), np.float32)
        self.F8 = np.zeros((H, W), np.uint8)
        self.La = None
        self.gT, self.gL = 0.32, 0.0

    def fx(self):
        return self.F + self.F8.astype(np.float32) * (1 / 255)

    def emission(self, fx):
        e = fx + self.T * self.gT + self.X * 0.6
        if self.La is not None:
            e = e + self.La * self.gL
        return e


# ---------------------------------------------------------------- donnees
WORD_H = 210
NAMES = ['fitness', 'academy', 'event', 'security', 'technology']
WORDS = {n: Word(n, height=WORD_H) for n in NAMES}
GROUP = Word('group', width=3072)
STACK_H, STACK_GAP = 84, 150
STACK = {n: Word(n, height=STACK_H) for n in NAMES}
LOGO = Word('logo', width=1700, ref=244)
rng = np.random.default_rng(2027)

# particules d'ouverture : convergence vers la ligne centrale
NP = 200
ang = rng.uniform(0, 2 * np.pi, NP)
rad = rng.uniform(0.32, 0.62, NP) * W
INTRO = dict(sx=CX + np.cos(ang) * rad, sy=CY + np.sin(ang) * rad * 0.62,
             tx=CX + np.cos(ang) * rad * 0.30 + rng.normal(0, 90, NP), ty=CY + rng.normal(0, 4, NP),
             t0=rng.uniform(0.18, 0.42, NP), dur=rng.uniform(0.58, 0.78, NP),
             r=rng.uniform(1.8, 4.5, NP), b=rng.uniform(0.35, 1.0, NP))

# trainees de vitesse (Fitness)
NS = 44
ys_ = rng.uniform(0.07, 0.93, NS) * H
ys_ = np.where(np.abs(ys_ - CY) < 190, ys_ + np.sign(ys_ - CY + 0.1) * 260, ys_)
STREAKS = dict(y=ys_, L=rng.uniform(320, 1100, NS), v=rng.uniform(4200, 9000, NS),
               ts=rng.uniform(1.95, 3.15, NS), th=rng.uniform(1.6, 3.2, NS), b=rng.uniform(0.25, 0.7, NS))

# particules en orbite (Event)
NO = 190
EV = WORDS['event']
ORB = dict(a=rng.uniform(0, 2 * np.pi, NO), sa=rng.uniform(0, 2 * np.pi, NO), d=rng.uniform(0, 0.28, NO),
           r=rng.uniform(2.0, 5.0, NO), b=rng.uniform(0.35, 1.0, NO), k=rng.uniform(0.9, 1.12, NO))
ORB_RX, ORB_RY = EV.gw / 2 + 300, EV.gh / 2 + 330

# circuits (Technology)
TE = WORDS['technology']


def make_paths(n=16):
    paths = []
    bx, by = TE.gw / 2 + 70, TE.gh / 2 + 70
    for k in range(n):
        side = k % 4
        if side == 0:      # depuis le haut
            sx, sy = rng.uniform(0.12, 0.88) * W, -20
            ex, ey = CX + rng.uniform(-0.9, 0.9) * bx, CY - by
            mid = rng.uniform(0.25, 0.7)
            pts = [(sx, sy), (sx, sy + (ey - sy) * mid), (ex, sy + (ey - sy) * mid), (ex, ey)]
        elif side == 1:    # depuis le bas
            sx, sy = rng.uniform(0.12, 0.88) * W, H + 20
            ex, ey = CX + rng.uniform(-0.9, 0.9) * bx, CY + by
            mid = rng.uniform(0.25, 0.7)
            pts = [(sx, sy), (sx, sy + (ey - sy) * mid), (ex, sy + (ey - sy) * mid), (ex, ey)]
        else:              # depuis les cotes
            sgn = -1 if side == 2 else 1
            sx, sy = CX + sgn * (W / 2 + 20), rng.uniform(0.1, 0.9) * H
            ex, ey = CX + sgn * bx, CY + rng.uniform(-0.8, 0.8) * by
            mid = rng.uniform(0.3, 0.7)
            xm = sx + (ex - sx) * mid
            pts = [(sx, sy), (xm, sy), (xm, ey), (ex, ey)]
        pts = np.array(pts, np.float32)
        seglen = np.hypot(*(pts[1:] - pts[:-1]).T)
        paths.append((pts, np.concatenate([[0], np.cumsum(seglen)]), rng.uniform(7.95, 8.18)))
    return paths


PATHS = make_paths()


def along(pts, cum, d):
    d = clamp(d, 0, cum[-1])
    i = min(int(np.searchsorted(cum, d, side='right')) - 1, len(pts) - 2)
    f = (d - cum[i]) / max(1e-6, cum[i + 1] - cum[i])
    return pts[i] + (pts[i + 1] - pts[i]) * f, i


def make_grid():
    g = np.zeros((H, W), np.uint8)
    step = 120
    for x in range(int(CX) % step, W, step):
        cv2.line(g, (x, 0), (x, H), 255, 1)
    for y in range(int(CY) % step, H, step):
        cv2.line(g, (0, y), (W, y), 255, 1)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    rr = np.sqrt(((xx - CX) / (W * 0.42)) ** 2 + ((yy - CY) / (H * 0.42)) ** 2)
    return (g.astype(np.float32) / 255) * np.clip(1 - rr, 0, 1) ** 1.5


_GRID = None


def grid():
    global _GRID
    if _GRID is None:
        _GRID = make_grid()
    return _GRID


# blocs d'assemblage du mot Technology
CELL = 44
TCY, TCX = math.ceil(TE.h / CELL), math.ceil(TE.w / CELL)
TREV = rng.uniform(8.12, 8.50, (TCY, TCX)).astype(np.float32)
# les blocs se revelent globalement de la gauche vers la droite, avec du desordre
TREV = np.clip(TREV * 0.55 + (8.12 + 0.38 * np.linspace(0, 1, TCX))[None, :] * 0.45, 8.12, 8.52).astype(np.float32)

# particules emises par chaque ligne de la pile finale
ROW_Y = [CY + (k - 2) * STACK_GAP for k in range(5)]
ROWP = []
for k, n in enumerate(NAMES):
    sp = STACK[n]
    ys, xs = np.where(sp.full > 0.6)
    idx = rng.choice(len(xs), 80, replace=False)
    ROWP.append(dict(x=CX - sp.w / 2 + xs[idx], y=ROW_Y[k] - sp.h / 2 + ys[idx],
                     r=rng.uniform(1.8, 4.2, 80), b=rng.uniform(0.4, 1.0, 80), d=rng.uniform(0, 0.12, 80)))


# ---------------------------------------------------------------- scenes
def scene_group(c, t):
    # 1. ligne lumineuse qui traverse l'ecran
    u = prog(t, 0.10, 0.80)
    xh = -0.1 * W + 1.2 * W * eio_cubic(u)
    if 0.10 <= t < 1.02:
        charge = 0.20 + 0.40 * smooth(prog(t, 0.70, 1.0))
        hline(c.F, CY, 0, xh, 2.4, 1.0,
              lambda x: np.where(x <= xh, charge + (1 - charge) * np.exp(-np.maximum(xh - x, 0) / 700), 0))
        if u < 1:
            blob(c.X, xh, CY, 18, 0.95)
            hline(c.X, CY, xh - 520, xh, 1.5, 0.85, lambda x: np.clip(1 - (xh - x) / 520, 0, 1))
    # 2. particules qui convergent vers le centre
    P_ = INTRO
    for i in range(NP):
        uu = (t - P_['t0'][i]) / P_['dur'][i]
        if not 0 < uu < 1:
            continue
        e, ep = eio_cubic(uu), eio_cubic(max(0.0, uu - 0.022))
        x, y = P_['sx'][i] + (P_['tx'][i] - P_['sx'][i]) * e, P_['sy'][i] + (P_['ty'][i] - P_['sy'][i]) * e
        xp, yp = P_['sx'][i] + (P_['tx'][i] - P_['sx'][i]) * ep, P_['sy'][i] + (P_['ty'][i] - P_['sy'][i]) * ep
        it = P_['b'][i] * min(1, uu / 0.15) * (1 - smooth(prog(uu, 0.82, 1.0)))
        seg(c.F8, xp, yp, x, y, P_['r'][i] * 0.8, it * 0.35)
        dot(c.F8, x, y, P_['r'][i], it)
    # 3. ouverture : la ligne s'ouvre et revele le nom
    if t >= 1.0:
        uo = prog(t, 1.0, 1.32)
        hh = eo_expo(uo) * (GROUP.gh / 2 + 34)
        ie = 0.6 * (1 - prog(t, 1.0, 1.38)) ** 2
        hline(c.F, CY - hh, 0, W, 2.2, ie)
        hline(c.F, CY + hh, 0, W, 2.2, ie)
        track = 0.16 * (1 - eo_expo(prog(t, 1.0, 1.58))) + 0.010 * smooth(prog(t, 1.58, 2.15))
        for g, off in GROUP.glyphs:
            blit(c.T, g, CX + off * (1 + track), CY)
        if uo < 1:
            ya, yb = int(CY - hh), int(math.ceil(CY + hh))
            c.T[:max(0, ya)] = 0
            c.T[min(H, yb):] = 0
        c.gT = 0.32 + 1.0 * flash(t, 1.05, 0.30, 0.05)


def scene_fitness(c, t):
    wd = WORDS['fitness']
    n = len(wd.glyphs)

    def dx_of(i, tt):
        ts = 1.93 + 0.028 * i
        dx = -1500 * (1 - eo_expo(prog(tt, ts, ts + 0.42)))
        te = 3.30 + 0.012 * (n - 1 - i)
        return dx + 2600 * ei_cubic(prog(tt, te, te + 0.20))

    for i, (g, off) in enumerate(wd.glyphs):
        ts = 1.93 + 0.028 * i
        te = 3.30 + 0.012 * (n - 1 - i)
        op = min(1.0, prog(t, ts, ts + 0.42) * 5) * (1 - prog(t, te, te + 0.20) ** 2)
        dx = dx_of(i, t)
        mb = abs(dx - dx_of(i, t - 1 / FPS)) * 0.5
        blit(c.T, g, CX + off + dx, CY, op=op, mblur=min(mb, 260))
    env = smooth(prog(t, 1.95, 2.1)) * (1 - smooth(prog(t, 3.26, 3.46)))
    S = STREAKS
    for i in range(NS):
        xh = -S['L'][i] + S['v'][i] * (t - S['ts'][i])
        if t < S['ts'][i] or xh - S['L'][i] > W:
            continue
        L_ = S['L'][i]
        hline(c.F, S['y'][i], xh - L_, xh, S['th'][i] * 0.6, S['b'][i] * env,
              lambda x, xh=xh, L_=L_: np.clip(1 - (xh - x) / L_, 0, 1) ** 1.5)
    # impact : deux lignes qui s'ecartent depuis le centre
    ui = prog(t, 2.30, 2.75)
    if 0 < ui < 1:
        half = eo_cubic(ui) * (wd.gw / 2 + 260)
        for sgn in (-1, 1):
            hline(c.F, CY + sgn * (wd.gh / 2 + 72), CX - half, CX + half, 2.0, 0.75 * (1 - ui) ** 1.5)
    c.gT = 0.32 + 0.75 * flash(t, 2.32, 0.18) + 0.38 * flash(t, 2.80, 0.14) + 0.38 * flash(t, 3.12, 0.14)


def scene_academy(c, t):
    wd = WORDS['academy']
    n = len(wd.glyphs)
    base_y = CY + wd.gh / 2 + 50
    ex = prog(t, 4.84, 4.98)
    env = 1 - smooth(ex)
    half = eo_cubic(prog(t, 3.46, 3.70)) * (wd.gw / 2 + 60)
    hline(c.F, base_y, CX - half, CX + half, 1.8, 0.30 * env)
    t_full = 3.54 + 0.032 * (n - 1) + 0.42
    if t < t_full:
        for i, (g, off) in enumerate(wd.glyphs):
            ts = 3.54 + 0.032 * i
            v = prog(t, ts, ts + 0.42)
            blit(c.T, g, CX + off, CY + (1 - eo_cubic(v)) * (wd.gh + 70), op=min(1.0, v * 3))
        c.T[int(base_y - 8):] = 0
    else:
        blit(c.T, wd.full, CX, CY, scale=1 + 0.25 * ei_cubic(ex), op=(1 - ex) ** 2, blur=10 * ex)
    # barre de progression et paliers
    p = prog(t, 3.78, 4.72)
    full_w = wd.gw + 120
    x_left = CX - full_w / 2
    fx_ = x_left + eio_cubic(p) * full_w
    if p > 0:
        hline(c.F, base_y, x_left, fx_, 2.3, 0.95 * env)
        if p < 1:
            blob(c.X, fx_, base_y, 10, 0.85)
    for k in range(5):
        xk = x_left + full_w * k / 4
        tk = 3.78 + (4.72 - 3.78) * inv_eio(k / 4)
        lit = 0.8 + 0.2 * flash(t, tk, 0.15) if t >= tk and p > 0 else 0.22
        seg(c.F8, xk, base_y + 8, xk, base_y + 30, 4, lit * env * smooth(prog(t, 3.55, 3.75)))
        if t >= tk and p > 0:
            blob(c.X, xk, base_y + 18, 9, 0.7 * flash(t, tk, 0.12) * env)
    c.gT = 0.32 + 0.4 * flash(t, 4.74, 0.25)


def scene_event(c, t):
    wd = EV
    u = prog(t, 4.96, 5.26)
    s = 1.45 - 0.45 * eo_back(u, 1.3)
    xo = prog(t, 6.38, 6.58)
    op = prog(t, 4.96, 5.04) * (1 - smooth(xo))
    blur = 8 * (1 - prog(t, 4.96, 5.10)) + 12 * xo
    blit(c.T, wd.full, CX, CY, scale=s, op=op, blur=blur)
    blob(c.X, CX, CY, 700, 0.20 * flash(t, 5.02, 0.12), sy=240)
    env = 1 - smooth(prog(t, 6.36, 6.56))
    for te in (5.08, 5.50, 5.92):
        ur = prog(t, te, te + 1.15)
        if 0 < ur < 1:
            r = 300 + 2500 * eo_cubic(ur)
            v = int(255 * 0.6 * (1 - ur) ** 1.6 * env)
            if v > 0:
                cv2.circle(c.F8, (P(CX), P(CY)), P(r), v, max(2, int(5 - 3 * ur)), cv2.LINE_AA, 4)
    O = ORB
    burst = prog(t, 6.34, 6.58)
    for i in range(NO):
        ug = prog(t, 5.05 + O['d'][i], 5.05 + O['d'][i] + 0.7)
        if ug <= 0 or burst >= 1:
            continue
        a = O['a'][i] + 0.35 * (t - 5.0)
        k = O['k'][i] * (1 + 0.03 * math.sin(3 * a + 4 * t))
        ox, oy = CX + math.cos(a) * ORB_RX * k, CY + math.sin(a) * ORB_RY * k
        sx, sy = CX + math.cos(O['sa'][i]) * 1.15 * W, CY + math.sin(O['sa'][i]) * 0.75 * H
        e = eo_cubic(ug)
        x, y = sx + (ox - sx) * e, sy + (oy - sy) * e
        if burst > 0:
            f = 1 + 0.9 * eo_cubic(burst)
            x, y = CX + (x - CX) * f, CY + (y - CY) * f
        it = O['b'][i] * min(1, ug * 4) * (1 - burst)
        if ug < 1:
            ep = eo_cubic(max(0.0, ug - 0.02))
            seg(c.F8, sx + (ox - sx) * ep, sy + (oy - sy) * ep, x, y, O['r'][i] * 0.8, it * 0.3)
        dot(c.F8, x, y, O['r'][i], it)
    c.gT = 0.32 + 0.55 * flash(t, 5.10, 0.2)


def scene_security(c, t):
    wd = WORDS['security']
    u = prog(t, 6.48, 7.05)
    xs_ = prog(t, 7.92, 8.14)
    if t < 7.92:
        blit(c.T, wd.full, CX, CY, scale=1.025 - 0.025 * eo_cubic(u), op=smooth(u), blur=14 * (1 - smooth(u)))
    else:
        nsl = 6
        edges = np.linspace(0, wd.h, nsl + 1).astype(int)
        for k in range(nsl):
            e = prog(t, 7.92 + 0.008 * k, 8.12 + 0.008 * k)
            piece = wd.full[edges[k]:edges[k + 1]]
            yc = CY - wd.h / 2 + (edges[k] + edges[k + 1]) / 2
            blit(c.T, piece, CX + (1 if k % 2 else -1) * 520 * ei_cubic(e), yc, op=(1 - e) ** 2)
    env = smooth(prog(t, 6.55, 6.85)) * (1 - smooth(xs_))
    q = eo_expo(prog(t, 6.58, 7.12))
    axT, ayT = wd.gw / 2 + 150, wd.gh / 2 + 130
    ax = (W / 2 - 150) + (axT - (W / 2 - 150)) * q
    ay = (H / 2 - 150) + (ayT - (H / 2 - 150)) * q
    arm = 120
    for sx in (-1, 1):
        for sy in (-1, 1):
            x0, y0 = CX + sx * ax, CY + sy * ay
            seg(c.F8, x0, y0, x0 - sx * arm, y0, 5, 0.9 * env)
            seg(c.F8, x0, y0, x0, y0 - sy * arm, 5, 0.9 * env)
            blob(c.X, x0, y0, 12, 0.55 * flash(t, 7.14, 0.18) * env)
    # balayage de vigilance : descente puis remontee
    if 7.16 <= t < 7.92:
        d = prog(t, 7.16, 7.54)
        uu = prog(t, 7.54, 7.92)
        ys = CY - ayT + 2 * ayT * (eio_cubic(d) if t < 7.54 else 1 - eio_cubic(uu))
        prof = lambda x: np.clip(1 - np.abs(x - CX) / axT, 0, 1) ** 0.5
        hline(c.F, ys, CX - axT, CX + axT, 2.4, 0.55 * env, prof)
        hline(c.X, ys, CX - axT, CX + axT, 1.4, 0.35 * env, prof)
    c.gT = 0.32 + 0.35 * flash(t, 7.14, 0.2)


def scene_tech(c, t):
    wd = TE
    fx_env = smooth(prog(t, 7.95, 8.25)) * (1 - smooth(prog(t, 9.45, 9.72)))
    if fx_env > 0:
        c.F += grid() * (0.085 * fx_env)
    for k, (pts, cum, ts) in enumerate(PATHS):
        ud = prog(t, ts, ts + 0.42)
        if ud <= 0:
            continue
        d = cum[-1] * eo_cubic(ud)
        head, i = along(pts, cum, d)
        poly = np.vstack([pts[:i + 1], head[None, :]])
        cv2.polylines(c.F8, [np.round(poly * 16).astype(np.int32)], False, int(255 * 0.5 * fx_env), 3, cv2.LINE_AA, 4)
        sx_, sy_ = pts[0]
        if ud < 1:
            blob(c.X, head[0], head[1], 9, 0.9 * fx_env)
        else:
            ex_, ey_ = pts[-1]
            cv2.rectangle(c.F8, (P(ex_ - 8), P(ey_ - 8)), (P(ex_ + 8), P(ey_ + 8)), int(255 * fx_env), -1, cv2.LINE_AA, 4)
            blob(c.X, ex_, ey_, 12, 0.8 * flash(t, ts + 0.42, 0.14) * fx_env)
            # impulsions de donnees le long des circuits
            if t > 8.5:
                ph = ((t - 8.5) / 0.9 + k * 0.137) % 1.0
                pp, _ = along(pts, cum, cum[-1] * ph)
                blob(c.X, pp[0], pp[1], 6, 0.75 * fx_env * math.sin(math.pi * ph))
                dot(c.F8, pp[0], pp[1], 4, fx_env * math.sin(math.pi * ph))
    if t < 9.45:
        cell = np.clip((t - TREV) / 0.04, 0, 1)
        fl = np.where(t >= TREV, np.exp(-(t - TREV) / 0.06), 0).astype(np.float32)
        cm = np.repeat(np.repeat(cell, CELL, 0), CELL, 1)[:wd.h, :wd.w]
        fm = np.repeat(np.repeat(fl, CELL, 0), CELL, 1)[:wd.h, :wd.w]
        blit(c.T, wd.full * cm, CX, CY)
        blit(c.X, wd.full * fm * 0.55, CX, CY)
    c.gT = 0.32 + 0.3 * flash(t, 8.52, 0.25)


def scene_final(c, t):
    te = WORDS['technology']
    if 9.45 <= t < 9.75:
        u = eio_cubic(prog(t, 9.45, 9.75))
        blit(c.T, te.full, CX, CY + 300 * u, scale=1 + (STACK_H / WORD_H - 1) * u)
    for k, n in enumerate(NAMES):
        sp = STACK[n]
        if n == 'technology':
            a_in, dy = (1.0 if t >= 9.75 else 0.0), 0.0
        else:
            v = prog(t, 9.50 + 0.045 * k, 9.74 + 0.045 * k)
            a_in, dy = smooth(v), 26 * (1 - eo_cubic(v))
        t0 = 10.0 + 0.07 * k
        f = prog(t, t0, t0 + 0.24)
        blit(c.T, sp.full, CX, ROW_Y[k] + dy, op=a_in * (1 - smooth(f)), blur=7 * f)
        if f > 0:
            R = ROWP[k]
            for j in range(len(R['x'])):
                v = prog(t, t0 + R['d'][j], t0 + R['d'][j] + 0.62)
                if not 0 < v < 1:
                    continue
                e, ep = ei_cubic(v), ei_cubic(max(0.0, v - 0.025))
                x, y = R['x'][j] + (CX - R['x'][j]) * e, R['y'][j] + (CY - R['y'][j]) * e
                xp, yp = R['x'][j] + (CX - R['x'][j]) * ep, R['y'][j] + (CY - R['y'][j]) * ep
                it = R['b'][j] * min(1, v * 6) * (1 - smooth(prog(v, 0.8, 1.0)))
                seg(c.F8, xp, yp, x, y, R['r'][j] * 0.8, it * 0.35)
                dot(c.F8, x, y, R['r'][j], it)
    core = smooth(prog(t, 10.30, 10.68)) * (1 - smooth(prog(t, 10.78, 11.25)))
    blob(c.X, CX, CY, 6 + 26 * core, 0.95 * core)
    blob(c.F, CX, CY, 24 + 70 * core, 0.55 * core)
    if t >= 10.6:
        fl = flash(t, 10.70, 0.22, 0.10)
        sx = 200 + 1700 * eo_cubic(prog(t, 10.62, 10.95))
        blob(c.X, CX, CY, sx, 0.95 * fl, sy=3.2)
        blob(c.F, CX, CY, sx * 0.9, 0.5 * fl, sy=11)
    if t >= 10.66:
        c.La = np.zeros((H, W), np.float32)
        u = prog(t, 10.66, 11.0)
        s = 1.0 if t >= 11.30 else 0.94 + 0.06 * eo_cubic(prog(t, 10.66, 11.30))
        blit(c.La, LOGO.full, CX, CY, scale=s)
        if u < 1:
            hh = eo_expo(u) * (LOGO.gh / 2 + 40) * s
            c.La[:max(0, int(CY - hh))] = 0
            c.La[min(H, int(math.ceil(CY + hh))):] = 0
        c.gL = 0.20 + 0.80 * flash(t, 10.74, 0.35)


SCENES = [(scene_group, 0.0, 2.13), (scene_fitness, 1.92, 3.62), (scene_academy, 3.42, 5.00),
          (scene_event, 4.94, 6.60), (scene_security, 6.45, 8.16), (scene_tech, 7.90, 9.75),
          (scene_final, 9.45, 12.01)]


# ---------------------------------------------------------------- composition
NOISE = np.random.default_rng(5).uniform(-0.5, 0.5, (256, 256)).astype(np.float32)


def frame(i):
    t = i / FPS
    ctxs = []
    for fn, a, b in SCENES:
        if a <= t < b:
            c = Ctx()
            fn(c, t)
            ctxs.append((fn, c))
    over = Ctx()
    mask = None
    if 1.90 <= t < 2.14:      # balayage lumineux : Group -> Fitness
        bx = -0.15 * W + 1.3 * W * eio_cubic(prog(t, 1.90, 2.13))
        sweep(over, bx, 0.18, 0.85, 0.40)
        mask = wipe_mask(bx, 0.18)
    T = np.zeros((H, W), np.float32)
    F = over.fx()
    X = over.X.copy()
    E = over.emission(F)
    La, gL = None, 0
    for fn, c in ctxs:
        fx = c.fx()
        e = c.emission(fx)
        m = None
        if mask is not None and fn is scene_group:
            m = 1 - mask
        elif mask is not None and fn is scene_fitness:
            m = mask
        if m is not None:
            np.maximum(T, c.T * m, out=T)
            F += fx * m
            E += e * m
        else:
            np.maximum(T, c.T, out=T)
            F += fx
            E += e
        X += c.X
        if c.La is not None:
            La = c.La
    small = cv2.resize(E, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
    g = cv2.GaussianBlur(small, (0, 0), 5) * 0.6 + cv2.GaussianBlur(small, (0, 0), 22) * 0.9
    G = cv2.resize(g, (W, H), interpolation=cv2.INTER_LINEAR)
    base = np.clip(F, 0, 1)
    Xc = np.clip(X, 0, 1)
    nz = np.tile(NOISE, (H // 256 + 2, W // 256 + 2))
    oy, ox = (i * 37) % 256, (i * 91) % 256
    nz = nz[oy:oy + H, ox:ox + W]
    out = np.empty((H, W, 3), np.uint8)
    for ch in range(3):
        bg = 1 - (1 - C[ch] * base) * (1 - np.clip(C[ch] * G, 0, 1))
        o = C[ch] * T + (1 - T) * bg
        if La is not None:
            o = CL[ch] * La + (1 - La) * o
        o = 1 - (1 - o) * (1 - HOT[ch] * Xc)
        o = o * 255
        o = np.where(o > 0.75, o + nz, o)
        out[..., 2 - ch] = np.clip(np.rint(o), 0, 255).astype(np.uint8)   # ordre BGR pour OpenCV
    return out


def _work(args):
    i, outdir = args
    cv2.imwrite(os.path.join(outdir, f'f{i:04d}.png'), frame(i), [cv2.IMWRITE_PNG_COMPRESSION, 1])
    return i


if __name__ == '__main__':
    mode, outdir = sys.argv[1], sys.argv[2]
    os.makedirs(outdir, exist_ok=True)
    if mode == 'frames':
        idx = [int(v) for v in sys.argv[3:]]
    else:
        i0, i1 = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (0, N)
        idx = list(range(i0, i1))
    from multiprocessing import Pool
    with Pool(4) as pool:
        for k, _ in enumerate(pool.imap_unordered(_work, [(i, outdir) for i in idx], chunksize=2)):
            if (k + 1) % 60 == 0:
                print(k + 1, '/', len(idx), flush=True)
    print('ok', len(idx))
