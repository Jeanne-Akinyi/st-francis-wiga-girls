"""One-off: python scripts/split-school-pdf.py
Splits the school's combined admission pack (public/images/originals/school-admission-pack.pdf) into separate PDFs.
Sections run into each other mid-page, so each piece is cut out with a clip rectangle (vector text stays sharp).
Public downloads go to public/docs/. The admission LETTER carries the Principal's signature and stamp, so it is written to
public/images/originals/ (gitignored) and is NOT published."""
import pymupdf, os

SRC = 'public/images/originals/school-admission-pack.pdf'
src = pymupdf.open(SRC)
W, H = src[0].rect.width, src[0].rect.height
MARGIN = 60

def find(pno, text, which=0):
    return src[pno].search_for(text)[which]

def footer_top(pno):  # the small "pg. N" footer line
    return min(r.y0 for r in src[pno].search_for('pg.') if r.y0 > H * 0.8) - 10

def top_of(pno, text, pad=14):   return find(pno, text).y0 - pad
def bottom_of(pno, text, pad=14): return find(pno, text).y1 + pad

def build(path, pages):
    """pages: list of pages; each page is a list of (src_page_index, y0, y1) clips stacked top to bottom."""
    out = pymupdf.open()
    for clips in pages:
        total = sum(y1 - y0 for _, y0, y1 in clips) + MARGIN * 2
        page = out.new_page(width=W, height=max(total, H * 0.5))
        y = MARGIN
        for pno, y0, y1 in clips:
            h = y1 - y0
            page.show_pdf_page(pymupdf.Rect(0, y, W, y + h), src, pno, clip=pymupdf.Rect(0, y0, W, y1))
            y += h
    os.makedirs(os.path.dirname(path), exist_ok=True)
    out.save(path, garbage=4, deflate=True)
    print(path, len(out), 'page(s)')

P = lambda n: n - 1  # 1-based page number -> index
TOP = 20             # below the very top edge of a page

# ---- public documents
build('public/docs/reporting-requirements-2027.pdf', [
    [(P(2), top_of(P(2), 'You are required to bring along'), footer_top(P(2)))],
    [(P(3), TOP, bottom_of(P(3), 'Gumboots (A must)'))],
])
build('public/docs/medical-form.pdf', [
    [(P(3), top_of(P(3), 'MEDICAL FORM', 30), footer_top(P(3)))],
    [(P(4), TOP, top_of(P(4), 'NEMIS FORM', 30))],
])
build('public/docs/nemis-form.pdf', [
    [(P(4), top_of(P(4), 'NEMIS FORM', 30), footer_top(P(4))),
     (P(5), TOP, top_of(P(5), 'UNIFORM REQUIREMENTS', 30))],  # last field (UPI) sits at the top of the next original page
])
build('public/docs/uniform-requirements.pdf', [
    [(P(5), top_of(P(5), 'UNIFORM REQUIREMENTS', 30), top_of(P(5), 'SCHOOL RULES AND REGULATIONS', 30))],
])
build('public/docs/school-rules-and-regulations.pdf', [
    [(P(5), top_of(P(5), 'SCHOOL RULES AND REGULATIONS', 10), bottom_of(P(5), 'SCHOOL RULES AND REGULATIONS', 20)),
     (P(6), TOP, footer_top(P(6)))],
    [(P(7), TOP, footer_top(P(7)))],
    [(P(8), TOP, footer_top(P(8)))],
    [(P(9), TOP, max(r.y1 for r in src[P(9)].search_for('Date:')) + 30)],
])
build('public/docs/fee-structure-2026-2027.pdf', [
    [(P(10), top_of(P(10), 'FEE STRUCTURE FOR 2026-2027', 30), bottom_of(P(10), 'A/C No.1160279054923', 30))],
])

# ---- private: admission letter (signature + stamp), NOT published
build('public/images/originals/admission-letter-2027.pdf', [
    [(P(1), TOP, footer_top(P(1)))],
    [(P(2), TOP, bottom_of(P(2), 'form of endorsement whatsoever', 10))],
])
