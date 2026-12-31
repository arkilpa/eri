# Crea les capes del ram amb moonlit_sakura.py i les millora; flors.js les anima en directe
import numpy as np, pygame
import moonlit_sakura as m

pygame.font.init()

def lletres(sp, paraula):
    # textura de lletres, com al PY original
    a = sp.image.reshape(sp.height, sp.width, 7)
    alfa = a[..., 6]
    font = pygame.font.Font(None, 9)
    fila = font.render(paraula * (sp.width // len(paraula) + 2), False, (255, 255, 255), (0, 0, 0))
    g = pygame.surfarray.array3d(fila)[..., 0].T / 255.0
    g = np.tile(g, (sp.height // g.shape[0] + 1, 1))[:sp.height, :sp.width]
    rgb = (a[..., :3] + a[..., 3:6]) / np.maximum(alfa, 1e-3)[..., None]
    rgb = rgb * (1.02 + 0.45 * g)[..., None]
    out = np.dstack([np.clip(rgb, 0, 1), np.clip(alfa, 0, 1)])
    return (out * 255).astype(np.uint8).tobytes()

def capa(nom, sp, x, y, paraula="sakura", **extra):
    return dict(nom=nom, x=float(x), y=float(y), ox=float(sp.low[0]), oy=float(sp.low[1]),
                w=sp.width / sp.detail, h=sp.height / sp.detail,
                pw=sp.width, ph=sp.height, pixels=lletres(sp, paraula), **extra)

def crea(ample=600):
    s = m.Scene(ample, round(ample * m.FRAME_HEIGHT / m.FRAME_WIDTH))
    k = m.KNOT
    capes = [capa("lluna", s.moon, *m.MOON_CENTER, "moonlight"),
             capa("darrere", s.wrap_back, 0, 0, "\\|/"),
             capa("tiges", s.lower_stems, 0, 0, "stem"),
             capa("branques", s.branches, 0, 0, "branch")]
    capes += [capa("fulla", sp, *spec[0], "leaf") for sp, spec in zip(s.leaves, m.LEAVES)]
    def flors(n):
        return [capa("flor", sp, f[0], f[1], "sakurabloom") for sp, f in zip(s.flowers, m.FLOWERS) if f[6] == n]
    capes += flors(-1) + flors(0) + [capa("paper", s.wrap_front, 0, 0, "\\|/")] + flors(1)
    capes += [capa("faldilla", s.wrap_skirt, 0, 0, "\\|/")]
    capes += [capa("cinta", sp, *k, "ribbon") for sp in s.tails]
    capes += [capa("llac", s.bow, *k, "ribbon")]
    petals, s.stamp = [], lambda sp, *a, **kw: petals.append(sp)
    for i in range(3):
        s._petal((0, 0), 22, 0.15, 1.0, (-0.3, 0.5), i * 2.0, s.petal_waves[i])
    capes += [capa("petal", sp, 0, 0, "petal") for sp in petals]
    return capes
