"""Generate the visuals of the Fres'Beach institutional dossier (PNG, 300 dpi)."""
import sys
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.patches import Circle, Polygon, Rectangle, FancyBboxPatch
from matplotlib.colors import LinearSegmentedColormap, to_rgb

OUT = sys.argv[1]

# Brand palette (proposed art direction, no official charter supplied)
OCEAN = "#0B3C5D"
OCEAN_D = "#072A42"
LAGON = "#127C8A"
TURQ = "#2BB3A8"
CORAL = "#E8613A"
SUN = "#F6A83B"
SAND = "#F3E2C3"
IVORY = "#FBF7EF"
INK = "#1F2B33"
GREY = "#6B7780"
GRID = "#E3DED4"

for f in font_manager.findSystemFonts():
    if "Inter" in f:
        font_manager.fontManager.addfont(f)
plt.rcParams["font.family"] = "Inter"


def vgradient(ax, y0, y1, c_top, c_bottom, x0=0, x1=1, z=0):
    cmap = LinearSegmentedColormap.from_list("g", [c_bottom, c_top])
    grad = np.linspace(0, 1, 512).reshape(-1, 1)
    ax.imshow(grad, extent=[x0, x1, y0, y1], origin="lower", cmap=cmap,
              aspect="auto", zorder=z)


def wave(ax, base, amp, freq, phase, color, alpha=1.0, z=3, bottom=0.0):
    x = np.linspace(0, 1, 600)
    y = base + amp * np.sin(2 * np.pi * freq * x + phase) + 0.35 * amp * np.sin(2 * np.pi * freq * 2.3 * x + phase * 1.7)
    pts = np.column_stack([np.r_[x, 1, 0], np.r_[y, bottom, bottom]])
    ax.add_patch(Polygon(pts, closed=True, color=color, alpha=alpha, lw=0, zorder=z))
    return x, y


def page_axes(w_in=8.27, h_in=11.69):
    fig = plt.figure(figsize=(w_in, h_in), dpi=300)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, 1)
    ax.set_ylim(0, h_in / w_in)
    ax.axis("off")
    return fig, ax, h_in / w_in


def seascape(ax, H, horizon, sun_x, sun_r, sand_top):
    # sky
    vgradient(ax, horizon, H, OCEAN_D, "#11607A", z=0)
    # sun glow
    for k in np.linspace(2.6, 1.02, 60):
        ax.add_patch(Circle((sun_x, horizon + 0.02), sun_r * k, color=SUN, alpha=0.012, lw=0, zorder=1))
    # sun disc with banded gradient, clipped at horizon
    clip = Rectangle((0, horizon), 1, H, transform=ax.transData)
    cols = LinearSegmentedColormap.from_list("s", [CORAL, SUN])
    n = 40
    for i in range(n):
        r = sun_r * (1 - i / n)
        c = Circle((sun_x, horizon + 0.02), r, color=cols(i / n), lw=0, zorder=2)
        c.set_clip_path(clip)
        ax.add_patch(c)
    # sea body
    vgradient(ax, 0, horizon, "#0F6E80", OCEAN, z=2.5)
    # reflection of the sun on the water
    for j in range(4):
        y = horizon - 0.016 - j * 0.013
        w = sun_r * (1.45 - j * 0.28)
        ax.add_patch(FancyBboxPatch((sun_x - w / 2, y), w, 0.0045, boxstyle="round,pad=0,rounding_size=0.002",
                                    color=SUN, alpha=0.6 - j * 0.12, lw=0, zorder=4.5))
    # wave layers
    wave(ax, horizon - 0.06, 0.010, 2.2, 0.4, LAGON, 0.85, z=4)
    wave(ax, horizon - 0.12, 0.013, 1.7, 1.9, "#1A97A0", 0.9, z=5)
    x, y = wave(ax, sand_top + 0.07, 0.016, 1.3, 2.7, TURQ, 0.95, z=6)
    ax.plot(x, y + 0.004, color="white", lw=1.2, alpha=0.55, zorder=6.5)
    # sand
    x, y = wave(ax, sand_top, 0.018, 0.9, 0.9, SAND, 1.0, z=7)
    ax.plot(x, y + 0.003, color="white", lw=2.2, alpha=0.9, zorder=7.5)
    # thin decorative wave lines in the sky band
    for k in range(3):
        xx = np.linspace(0.06, 0.94, 300)
        yy = horizon + 0.05 + k * 0.012 + 0.004 * np.sin(2 * np.pi * 3 * xx + k)
        ax.plot(xx, yy, color="white", lw=0.6, alpha=0.10, zorder=1.5)


def cover():
    fig, ax, H = page_axes()
    seascape(ax, H, horizon=0.47, sun_x=0.70, sun_r=0.16, sand_top=0.12)
    # thin coral accent bar on the left of the title zone
    fig.savefig(f"{OUT}/cover.png", dpi=300)
    plt.close(fig)


def backcover():
    fig, ax, H = page_axes()
    seascape(ax, H, horizon=0.40, sun_x=0.50, sun_r=0.13, sand_top=0.10)
    fig.savefig(f"{OUT}/backcover.png", dpi=300)
    plt.close(fig)


def timeline():
    w, h = 6.5, 2.75
    fig = plt.figure(figsize=(w, h), dpi=300)
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, w)
    ax.set_ylim(0, h)
    ax.axis("off")
    items = [
        ("2024", "Fres’Beach 1", "La naissance\nd’une initiative", "Plage d’Obougoudou\n500 à 700 participants\nattendus", OCEAN, True),
        ("2025", "Fres’Beach 2", "La consolidation\ndu concept", "20 avril 2025\nPlage d’Obougoudou\n1 000 à 1 500 annoncés", LAGON, True),
        ("2026", "Fres’Beach 3", "Un changement\nd’échelle", "5 avril 2026\n5 000 participants\ncommuniqués", TURQ, True),
        ("2027", "Fres’Beach 4", "Jeunesse consciente,\navenir prometteur", "Date et lieu\nà confirmer", CORAL, False),
    ]
    xs = np.linspace(0.85, w - 0.85, 4)
    yl = 1.62
    ax.plot([0.3, xs[-1]], [yl, yl], color=GRID, lw=2.2, solid_capstyle="round", zorder=1)
    ax.plot([0.3, xs[2]], [yl, yl], color=OCEAN, lw=2.2, solid_capstyle="round", zorder=1.5)
    ax.plot([xs[2], xs[3]], [yl, yl], color=CORAL, lw=1.6, ls=(0, (4, 3)), zorder=1.6)
    for x, (yr, ed, tag, det, col, done) in zip(xs, items):
        ax.text(x, yl + 0.42, yr, ha="center", va="bottom", fontsize=17, fontweight="bold", color=INK)
        ax.text(x, yl + 0.22, ed.upper(), ha="center", va="bottom", fontsize=6.6, fontweight="semibold", color=GREY)
        if done:
            ax.add_patch(Circle((x, yl), 0.105, color=col, zorder=3))
            ax.add_patch(Circle((x, yl), 0.105, fill=False, ec="white", lw=2, zorder=3.5))
        else:
            ax.add_patch(Circle((x, yl), 0.105, color="white", ec=col, lw=2, zorder=3))
            ax.add_patch(Circle((x, yl), 0.045, color=col, zorder=3.5))
        ax.text(x, yl - 0.22, tag, ha="center", va="top", fontsize=7.8, fontweight="semibold", color=INK, linespacing=1.25)
        ax.text(x, yl - 0.68, det, ha="center", va="top", fontsize=6.6, color=GREY, linespacing=1.35)
    fig.savefig(f"{OUT}/frise.png", dpi=300, facecolor="white")
    plt.close(fig)


def attendance():
    w, h = 6.3, 3.5
    fig = plt.figure(figsize=(w, h), dpi=300)
    ax = fig.add_axes([0.10, 0.25, 0.86, 0.70])
    years = ["2024", "2025", "2026"]
    low = [500, 1000, 5000]
    high = [700, 1500, 5000]
    labels = ["500 à 700", "1 000 à 1 500", "5 000"]
    status = ["Fres’Beach 1 · 2024\nfréquentation attendue\n(prévision)",
              "Fres’Beach 2 · 2025\nfréquentation annoncée\n(statut à confirmer)",
              "Fres’Beach 3 · 2026\nfréquentation communiquée\n(méthode à préciser)"]
    x = np.arange(3)
    bw = 0.30
    tint = tuple(0.62 + 0.38 * c for c in to_rgb(OCEAN))
    for i in range(3):
        ax.add_patch(Rectangle((x[i] - bw / 2, 0), bw, low[i], color=OCEAN, lw=0, zorder=3))
        if high[i] > low[i]:
            ax.add_patch(Rectangle((x[i] - bw / 2, low[i] + 25), bw, high[i] - low[i] - 25,
                                   facecolor=tint, edgecolor=OCEAN, hatch="////", lw=0, zorder=3))
        ax.text(x[i], high[i] + 140, labels[i], ha="center", va="bottom", fontsize=9.5,
                fontweight="semibold", color=INK)
    ax.set_xlim(-0.6, 2.6)
    ax.set_ylim(0, 6000)
    ax.set_yticks(range(0, 6001, 1000))
    ax.set_yticklabels(["0" if v == 0 else f"{v:,}".replace(",", " ") for v in range(0, 6001, 1000)],
                       fontsize=7.5, color=GREY)
    ax.set_xticks(x)
    ax.set_xticklabels(status, fontsize=7.4, color=INK, linespacing=1.35)
    ax.tick_params(axis="both", length=0, pad=6)
    ax.grid(axis="y", color=GRID, lw=0.7, zorder=0)
    for s in ["top", "right", "left"]:
        ax.spines[s].set_visible(False)
    ax.spines["bottom"].set_color("#B9B2A6")
    ax.set_ylabel("Participants", fontsize=7.5, color=GREY)
    # legend (two marks: value / range)
    lx, ly = 0.05, 0.035
    fig.patches.append(Rectangle((lx, ly), 0.018, 0.03, transform=fig.transFigure, color=OCEAN))
    fig.text(lx + 0.026, ly + 0.015, "Valeur basse ou valeur unique", va="center", fontsize=7, color=GREY)
    fig.patches.append(Rectangle((lx + 0.33, ly), 0.018, 0.03, transform=fig.transFigure,
                                 facecolor=tint, edgecolor=OCEAN, hatch="////", lw=0))
    fig.text(lx + 0.356, ly + 0.015, "Écart de la fourchette communiquée", va="center", fontsize=7, color=GREY)
    fig.savefig(f"{OUT}/frequentation.png", dpi=300, facecolor="white")
    plt.close(fig)


cover()
backcover()
timeline()
attendance()
print("ok")
