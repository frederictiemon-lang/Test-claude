"""Visuals for the Fres'Beach 4 partnership and sponsoring dossier (PNG, 300 dpi)."""
import sys
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.patches import Circle, Polygon, Rectangle, FancyBboxPatch, PathPatch
from matplotlib.path import Path
from matplotlib.colors import LinearSegmentedColormap

OUT = sys.argv[1]
OCEAN, OCEAN_D, LAGON, TURQ = "#0B3C5D", "#072A42", "#127C8A", "#2BB3A8"
CORAL, SUN, SAND, IVORY, INK, GREY, GRID = "#E8613A", "#F6A83B", "#F3E2C3", "#FBF7EF", "#1F2B33", "#6B7780", "#E3DED4"

for f in font_manager.findSystemFonts():
    if "Inter" in f:
        font_manager.fontManager.addfont(f)
plt.rcParams["font.family"] = "Inter"


def grad(ax, y0, y1, stops, x0=0, x1=1, z=0):
    cmap = LinearSegmentedColormap.from_list("g", stops)  # stops listed bottom -> top
    g = np.linspace(0, 1, 512).reshape(-1, 1)
    ax.imshow(g, extent=[x0, x1, y0, y1], origin="lower", cmap=cmap, aspect="auto", zorder=z)


def wave(ax, base, amp, freq, phase, color, alpha=1.0, z=3, bottom=0.0, x0=0, x1=1):
    x = np.linspace(x0, x1, 600)
    y = base + amp * np.sin(2 * np.pi * freq * x + phase) + 0.35 * amp * np.sin(2 * np.pi * freq * 2.3 * x + phase * 1.7)
    ax.add_patch(Polygon(np.column_stack([np.r_[x, x1, x0], np.r_[y, bottom, bottom]]), closed=True, color=color, alpha=alpha, lw=0, zorder=z))
    return x, y


def flag(ax, x, yb, h, w, color, z=9, text=None):
    """Teardrop beach flag on a pole."""
    yt = yb + h
    ax.plot([x, x], [yb - 0.02 * h, yt + 0.02 * h], color="#3A4650", lw=1.6, zorder=z, solid_capstyle="round")
    verts = [(x, yb + 0.12 * h), (x + 0.55 * w, yb + 0.10 * h), (x + 1.05 * w, yb + 0.45 * h), (x + 0.95 * w, yb + 0.80 * h),
             (x + 0.85 * w, yb + 1.02 * h), (x + 0.25 * w, yt), (x, yt), (x, yb + 0.12 * h)]
    codes = [Path.MOVETO, Path.CURVE4, Path.CURVE4, Path.CURVE4, Path.CURVE4, Path.CURVE4, Path.LINETO, Path.CLOSEPOLY]
    ax.add_patch(PathPatch(Path(verts, codes), facecolor=color, edgecolor="none", zorder=z - 0.1))
    if text:
        ax.text(x + 0.45 * w, yb + 0.55 * h, text, rotation=90, ha="center", va="center", color="white",
                fontsize=6.5, fontweight="bold", zorder=z + 0.1)


def page(w=8.27, h=11.69):
    fig = plt.figure(figsize=(w, h), dpi=300)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, 1); ax.set_ylim(0, h / w); ax.axis("off")
    return fig, ax, h / w


def seascape(ax, H, horizon, sun_x, sun_r, sand_top, sky, flags=False):
    grad(ax, horizon, H, sky, z=0)
    for k in np.linspace(2.8, 1.02, 70):
        ax.add_patch(Circle((sun_x, horizon + 0.015), sun_r * k, color="#F7B04A", alpha=0.011, lw=0, zorder=1))
    clip = Rectangle((0, horizon), 1, H, transform=ax.transData)
    cols = LinearSegmentedColormap.from_list("s", [CORAL, "#F8B545"])
    for i in range(40):
        c = Circle((sun_x, horizon + 0.015), sun_r * (1 - i / 40), color=cols(i / 40), lw=0, zorder=2)
        c.set_clip_path(clip); ax.add_patch(c)
    grad(ax, 0, horizon, [OCEAN, "#0F6E80"], z=2.5)
    for j in range(4):
        w = sun_r * (1.45 - j * 0.28)
        ax.add_patch(FancyBboxPatch((sun_x - w / 2, horizon - 0.016 - j * 0.013), w, 0.0045,
                                    boxstyle="round,pad=0,rounding_size=0.002", color="#F8B545", alpha=0.6 - j * 0.12, lw=0, zorder=4.5))
    wave(ax, horizon - 0.06, 0.010, 2.0, 0.9, LAGON, 0.85, z=4)
    wave(ax, horizon - 0.12, 0.013, 1.6, 2.4, "#1A97A0", 0.9, z=5)
    x, y = wave(ax, sand_top + 0.07, 0.016, 1.2, 0.3, TURQ, 0.95, z=6)
    ax.plot(x, y + 0.004, color="white", lw=1.2, alpha=0.55, zorder=6.5)
    x, y = wave(ax, sand_top, 0.02, 0.8, 2.2, SAND, 1.0, z=7)
    ax.plot(x, y + 0.003, color="white", lw=2.2, alpha=0.9, zorder=7.5)
    if flags:
        for fx, col, hh in [(0.10, CORAL, 0.20), (0.19, SUN, 0.24), (0.29, TURQ, 0.18)]:
            flag(ax, fx, sand_top - 0.055, hh, 0.055, col)


def cover():
    fig, ax, H = page()
    seascape(ax, H, 0.50, 0.70, 0.15, 0.13, ["#D9714B", "#7A4A5E", "#123E5C", OCEAN_D], flags=True)
    fig.savefig(f"{OUT}/sp_cover.png", dpi=300); plt.close(fig)


def divider(name, sun_x, sky, horizon=0.36):
    fig, ax, H = page()
    seascape(ax, H, horizon, sun_x, 0.11, 0.09, sky)
    fig.savefig(f"{OUT}/{name}.png", dpi=300); plt.close(fig)


def stand():
    w, h = 6.5, 3.7
    fig = plt.figure(figsize=(w, h), dpi=300)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, w); ax.set_ylim(0, h); ax.axis("off")
    grad(ax, 1.55, h, ["#FBEBD3", "#D6EEF1", "#BFE3EA"], x1=w, z=0)
    grad(ax, 1.25, 1.55, [LAGON, TURQ], x1=w, z=1)
    wave(ax, 1.3, 0.025, 0.35, 0.5, "#E9D3AC", 1, z=2, x0=0, x1=w)
    ax.add_patch(Rectangle((0, 0), w, 1.25, color=SAND, zorder=1.5))
    # sun
    ax.add_patch(Circle((5.6, 2.95), 0.32, color="#F8B545", alpha=0.9, zorder=0.5))
    # tent
    cx, base, tw, th = 3.15, 0.55, 2.5, 1.45
    left, right = cx - tw / 2, cx + tw / 2
    ax.add_patch(Rectangle((left + 0.05, base), tw - 0.1, th, color=OCEAN, zorder=3))           # back wall
    ax.add_patch(FancyBboxPatch((cx - 0.55, base + 0.85), 1.1, 0.42, boxstyle="round,pad=0.02,rounding_size=0.06", fc="white", ec="none", zorder=3.2))
    ax.text(cx, base + 1.06, "VOTRE LOGO", ha="center", va="center", fontsize=9, fontweight="bold", color=OCEAN, zorder=3.3)
    ax.text(cx, base + 0.68, "ESPACE PARTENAIRE", ha="center", va="center", fontsize=6.5, fontweight="semibold", color="#CFE3EC", zorder=3.3)
    for lx in (left, right):
        ax.plot([lx, lx], [base - 0.25, base + th + 0.05], color="#9AA5AD", lw=2.2, zorder=3.4, solid_capstyle="round")
    roof = Polygon([(left - 0.12, base + th + 0.05), (right + 0.12, base + th + 0.05), (cx + 0.15, base + th + 0.75), (cx - 0.15, base + th + 0.75)], closed=True, color=CORAL, zorder=3.6)
    ax.add_patch(roof)
    ax.add_patch(Rectangle((left - 0.12, base + th - 0.2), tw + 0.24, 0.26, color="#C94F2D", zorder=3.7))
    ax.text(cx, base + th - 0.07, "VOTRE MARQUE", ha="center", va="center", fontsize=8.5, fontweight="bold", color="white", zorder=3.8)
    # counter
    ax.add_patch(Rectangle((cx - 0.95, base - 0.25), 1.9, 0.62, color="white", zorder=4))
    ax.add_patch(Rectangle((cx - 0.95, base + 0.27), 1.9, 0.1, color=SUN, zorder=4.1))
    ax.text(cx, base + 0.03, "Animations  ·  Jeux  ·  Démonstrations", ha="center", va="center", fontsize=6.3, color=OCEAN, zorder=4.2)
    # flags
    flag(ax, 0.75, 0.35, 1.55, 0.36, SUN, z=5, text="VOTRE LOGO")
    flag(ax, 1.3, 0.3, 1.3, 0.3, TURQ, z=5, text="LOGO")
    flag(ax, 5.05, 0.33, 1.5, 0.36, CORAL, z=5, text="VOTRE LOGO")
    # ground shadow
    ax.add_patch(Rectangle((cx - 1.2, base - 0.3), 2.4, 0.05, color="#E2CDA6", zorder=2.5))
    fig.savefig(f"{OUT}/stand.png", dpi=300, facecolor="white"); plt.close(fig)


def tiers():
    w, h = 6.5, 3.6
    fig = plt.figure(figsize=(w, h), dpi=300)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, w); ax.set_ylim(0, h); ax.axis("off")
    rows = [("PARTENAIRE TITRE / OFFICIEL", "Partenaire majeur associé à l’identité de l’événement", OCEAN_D, 4.6),
            ("SPONSOR PLATINUM", "Partenaire stratégique", OCEAN, 4.0),
            ("SPONSOR GOLD", "Partenaire associé", LAGON, 3.4),
            ("SPONSOR SILVER", "Partenaire de soutien", "#1A97A0", 2.8),
            ("PARTENAIRE BRONZE", "Partenaire contributeur", TURQ, 2.2)]
    top, bh, gap = 3.25, 0.52, 0.09
    for i, (t, d, c, bw) in enumerate(rows):
        y = top - i * (bh + gap)
        ax.add_patch(FancyBboxPatch((0.25, y - bh), bw, bh, boxstyle="round,pad=0,rounding_size=0.06", fc=c, ec="none", zorder=2))
        ax.text(0.42, y - 0.19, t, ha="left", va="center", fontsize=8.2, fontweight="bold", color="white", zorder=3)
        ax.text(0.42, y - 0.38, d, ha="left", va="center", fontsize=6.6, color="#DCEBEF", zorder=3)
    # arrow: engagement level
    ax.annotate("", xy=(0.12, 3.25), xytext=(0.12, 0.17), arrowprops=dict(arrowstyle="-|>", color=GREY, lw=1.1))
    ax.text(0.04, 1.7, "Niveau d’engagement et de visibilité", rotation=90, ha="center", va="center", fontsize=6.4, color=GREY)
    # technical & media box
    bx, by, bw2, bh2 = 5.05, 0.17, 1.33, 3.08
    ax.add_patch(FancyBboxPatch((bx, by), bw2, bh2, boxstyle="round,pad=0,rounding_size=0.08", fc=IVORY, ec=CORAL, lw=1.4, zorder=2))
    ax.text(bx + bw2 / 2, by + bh2 - 0.32, "PARTENAIRE\nTECHNIQUE\nET MÉDIA", ha="center", va="top", fontsize=7.6, fontweight="bold", color=CORAL, linespacing=1.3, zorder=3)
    ax.text(bx + bw2 / 2, by + bh2 - 1.2, "Apport en nature\nou en visibilité :\nson, équipements,\ntransport,\nhébergement,\nrestauration,\ncouverture médiatique,\nproduction\naudiovisuelle", ha="center", va="top", fontsize=6.1, color=INK, linespacing=1.35, zorder=3)
    fig.savefig(f"{OUT}/tiers.png", dpi=300, facecolor="white"); plt.close(fig)


def process():
    w, h = 6.5, 2.9
    fig = plt.figure(figsize=(w, h), dpi=300)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, w); ax.set_ylim(0, h); ax.axis("off")
    steps = ["Prise\nde contact", "Présentation\nde l’offre", "Identification\ndes besoins", "Négociation\ndes modalités",
             "Validation de\nla contribution", "Signature de\nla convention", "Mise en œuvre des\ncontreparties", "Bilan et suivi\npost-événement"]
    cols = [LAGON] * 4 + [CORAL] * 2 + [OCEAN] * 2
    xs = np.linspace(0.75, w - 0.75, 4)
    y1, y2 = 2.2, 0.85
    ax.plot([xs[0], xs[3]], [y1, y1], color=GRID, lw=2.4, zorder=1)
    ax.plot([xs[3], xs[3] + 0.35, xs[3] + 0.35, xs[3]], [y1, y1, y2, y2], color=GRID, lw=2.4, zorder=1, solid_joinstyle="round")
    ax.plot([xs[0], xs[3]], [y2, y2], color=GRID, lw=2.4, zorder=1)
    pos = [(xs[i], y1) for i in range(4)] + [(xs[3 - i], y2) for i in range(4)]
    for i, ((x, y), s, c) in enumerate(zip(pos, steps, cols)):
        ax.add_patch(Circle((x, y), 0.23, color=c, zorder=3))
        ax.add_patch(Circle((x, y), 0.23, fill=False, ec="white", lw=2, zorder=3.5))
        ax.text(x, y, str(i + 1), ha="center", va="center", fontsize=11, fontweight="bold", color="white", zorder=4)
        ax.text(x, y - 0.33, s, ha="center", va="top", fontsize=7, color=INK, linespacing=1.25, zorder=4)
    fig.savefig(f"{OUT}/process.png", dpi=300, facecolor="white"); plt.close(fig)


cover()
divider("sp_div1", 0.30, ["#E58A5C", "#2B5E7A", OCEAN_D])
divider("sp_div2", 0.72, ["#F0A060", "#9A5A62", "#1C4466", OCEAN_D], horizon=0.34)
divider("sp_back", 0.50, ["#D9714B", "#3A5470", OCEAN_D], horizon=0.40)
stand()
tiers()
process()
print("ok")
