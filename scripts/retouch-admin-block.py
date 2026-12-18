"""One-off: python scripts/retouch-admin-block.py
Removes the seated person, table, flask and chair from the administration block photo by rebuilding the wall,
blue base strip and veranda tiles from clean parts of the SAME photo (mirror-tiled, with the roof pole kept in front).
Reads the untouched original, writes public/images/originals/admin-block-retouched.png (gitignored).
Then run: node scripts/optimize-extra-images.mjs
Coordinates below are in a 1400px-wide view of the crop starting at original pixel (1500, 1100); K converts them."""
import cv2, numpy as np

SRC = 'public/images/originals/WhatsApp Image 2026-12-17 at 14.06.21(2).jpeg'
OUT = 'public/images/originals/admin-block-retouched.png'
OX, OY, K = 1500, 1100, 1900 / 1400
S = 0.034  # slope of the wall lines (they drop slightly to the right)

img = cv2.imread(SRC, cv2.IMREAD_UNCHANGED)
# apply EXIF rotation like sharp's .rotate() does (original is already landscape 3968x2976 after EXIF)
try:
    from PIL import Image, ImageOps
    img = cv2.cvtColor(np.array(ImageOps.exif_transpose(Image.open(SRC)).convert('RGB')), cv2.COLOR_RGB2BGR)
except Exception:
    pass
H, W = img.shape[:2]
src = img.astype(np.float32)

def o(v, axis):  # display coordinate -> original pixel
    return (OX if axis == 'x' else OY) + v * K

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
map_x, map_y = xx.copy(), yy.copy()
alpha = np.zeros((H, W), np.float32)

# Region B: wall, base strip and floor behind the table. Left half is rebuilt from the clean strip to the LEFT of the table,
# right half from the clean strip to the RIGHT (each mirror-tiled), so both seams match their neighbours. They meet mid-way.
bx0, bx1, by0, by1 = o(538, 'x'), o(1135, 'x'), o(505, 'y'), o(892, 'y')
inB = (xx >= bx0) & (xx <= bx1) & (yy >= by0) & (yy <= by1)

def mirror_map(edge, strip_far, direction):
    """x source for each pixel: reflect inside the strip between `edge` (next to the hole) and `strip_far`."""
    width = abs(strip_far - edge)
    d = np.abs(xx - edge)
    m = np.mod(d, 2 * width)
    m = np.where(m > width, 2 * width - m, m)
    return edge + direction * m

xsR = mirror_map(o(1140, 'x'), o(1295, 'x'), +1)   # right strip (starts just right of the table)
xsL = mirror_map(o(535, 'x'), o(380, 'x'), -1)     # left strip (ends just left of the table)
mapRx, mapRy = xsR, yy + S * (xsR - xx)
mapLx, mapLy = xsL, yy + S * (xsL - xx)
alpha[inB] = 1

# Region A: head over the window sill. Source = clean sill/wall 150 display-px to the right.
ax0, ax1, ay0, ay1 = o(588, 'x'), o(735, 'x'), o(462, 'y'), o(505, 'y')
inA = (xx >= ax0) & (xx <= ax1) & (yy >= ay0) & (yy <= ay1)
shift = 150 * K
mapAx, mapAy = xx + shift, yy + S * shift
alpha[inA] = 1

# Region C: the roof pole is hidden behind the tablecloth for a stretch; redraw it by repeating a clean piece from higher up.
cx0, cx1 = o(917, 'x'), o(939, 'x')
cy0, cy1 = o(640, 'y'), o(800, 'y')
inC = (xx >= cx0) & (xx <= cx1) & (yy >= cy0) & (yy <= cy1)
period = 100 * K
mapCx, mapCy = xx, o(300, 'y') + np.mod(yy - cy0, period)

# Everything except the real pole columns (which stay original) is replaceable; pole columns are only replaced by region C
alpha[:, int(cx0):int(cx1)] = 0
f = int(18 * K) | 1
alpha = cv2.GaussianBlur(alpha, (f, f), 0)
alpha[:, int(cx0):int(cx1)] = 0
alphaC = np.zeros((H, W), np.float32)
alphaC[inC] = 1
fc = int(4 * K) | 1
alphaC = cv2.GaussianBlur(alphaC, (1, fc), 0)  # soften only vertically
alphaC[:, :int(cx0)] = 0
alphaC[:, int(cx1):] = 0

def remap(mx, my):
    return cv2.remap(src, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)

mid = (bx0 + bx1) / 2
wR = np.clip((xx - (mid - 20 * K)) / (40 * K), 0, 1)[..., None]
rebuiltB = remap(mapLx, mapLy) * (1 - wR) + remap(mapRx, mapRy) * wR
rebuiltA = remap(mapAx, mapAy)
# A and B regions never overlap vertically (A ends where B starts), so choose by row
isA = (yy < by0)[..., None]
rebuilt = np.where(isA, rebuiltA, rebuiltB)
alpha = alpha[..., None]
out = src * (1 - alpha) + rebuilt * alpha
rc = remap(mapCx, mapCy)
alphaC = alphaC[..., None]
out = out * (1 - alphaC) + rc * alphaC
cv2.imwrite(OUT, np.clip(out, 0, 255).astype(np.uint8))
print('wrote', OUT, W, H)
