"""Renders the sample social creatives to PNG.

Run:  python marketing/creatives/build.py "<path to chrome.exe>"

Each creative is plain HTML + SVG in brand colours, so wording is edited here
and re-rendered. Fonts come from Google Fonts, so the machine must be online.
"""

import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
LOGO = (ROOT / 'public/sneha-constructions-logo.png').as_uri()
PHOTO = (ROOT / 'public/construction_images/sneha_constructions_underconstruction_image6.webp').as_uri()
BUILT = (ROOT / 'src/assets/services/cutouts/residential.png').as_uri()
SKETCH = (ROOT / 'src/assets/services/cutouts/residential-sketch.png').as_uri()

NAVY, MAGENTA, TEAL = '#08365F', '#CE1C73', '#165F64'
PLASTER, PALE, RULE, SLATE = '#FAFCFF', '#F4F7FB', '#CBD5E1', '#475569'

CSS = f"""
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600&family=Noto+Sans+Kannada:wght@500;600;700&display=block');
* {{ box-sizing: border-box; margin: 0; padding: 0 }}
body {{ width: 1080px; overflow: hidden; background: {PLASTER}; color: {NAVY};
  font-family: Outfit, 'Noto Sans Kannada', sans-serif; position: relative }}
h1 {{ font-weight: 600; font-size: 104px; line-height: 1.02; letter-spacing: -.03em }}
.kn {{ font-family: 'Noto Sans Kannada', sans-serif; letter-spacing: 0; line-height: 1.32 }}
.small {{ font-family: 'Plus Jakarta Sans', 'Noto Sans Kannada', sans-serif; font-weight: 600; font-size: 30px; color: {SLATE} }}
.abs {{ position: absolute }}
.logo {{ position: absolute; top: 64px; right: 64px; width: 190px }}
.num {{ font-variant-numeric: tabular-nums }}
"""


def key_line(height: int) -> str:
    """The logo's roofline turning into a key: the signature on every creative."""
    y = height - 206
    return f"""
<svg class="abs" style="left:0;top:0" width="1080" height="{height}" viewBox="0 0 1080 {height}">
  <path fill="{NAVY}" d="M0 {y} H76 L236 {y - 152} L396 {y} H1080 V{y + 62}
    H1032 l-18 -24 h-44 l-18 24 H904 l-18 -24 h-44 l-18 24 H776 l-18 -24 h-44 l-18 24 H640
    V{y + 30} H382 L236 {y - 109} L90 {y + 30} H0 Z"/>
  <g fill="{TEAL}"><rect x="213" y="{y - 40}" width="21" height="21"/><rect x="239" y="{y - 40}" width="21" height="21"/>
  <rect x="213" y="{y - 14}" width="21" height="21"/><rect x="239" y="{y - 14}" width="21" height="21"/></g>
</svg>
<div class="abs small" style="left:64px;right:64px;top:{height - 102}px;display:flex;justify-content:space-between">
  <span>Sneha Construction &amp; Developers, Tumakuru</span><span class="num" style="color:{MAGENTA}">+91 80014 80064</span>
</div>"""


def page(height: int, body: str, logo: bool = True) -> str:
    mark = f'<img class="logo" src="{LOGO}">' if logo else ''
    return (
        f'<!doctype html><meta charset="utf-8"><style>{CSS}</style>'
        f'<body style="height:{height}px">{body}{mark}{key_line(height)}</body>'
    )


def slip_row(label: str, value: str, strong: bool = False) -> str:
    weight, size = (700, 62) if strong else (500, 42)
    colour = MAGENTA if strong else NAVY
    return (
        f'<div style="display:flex;justify-content:space-between;align-items:center;height:88px;'
        f'border-bottom:2px solid #D9E4F2;padding:0 44px 0 132px">'
        f'<span style="font-size:38px">{label}</span>'
        f'<span class="num" style="font-size:{size}px;font-weight:{weight};color:{colour}">{value}</span></div>'
    )


# 1. Estimate-book page: the cost carousel cover
rate_slip = page(1440, f"""
<h1 class="abs" style="left:64px;top:64px;width:760px">₹45.6 lakh is not the full cost.</h1>
<div class="abs" style="left:64px;right:64px;top:452px;background:#fff;border:2px solid {RULE}">
  <div class="abs" style="left:100px;top:0;bottom:0;width:3px;background:{MAGENTA};opacity:.55"></div>
  {slip_row('Built-up area', '2,400 sq ft')}
  {slip_row('Rate per sq ft', '₹1,900')}
  {slip_row('Construction', '₹45,60,000', True)}
  <div style="padding:30px 44px 34px 132px;font-size:36px;line-height:1.5;color:{SLATE}">
    <b style="color:{NAVY};font-weight:600">Ask about these separately:</b><br>
    compound wall, borewell, power meter deposit, plan sanction fees, modular kitchen</div>
</div>
""")

# 2. Plan sheet: site against house
hatch = '<pattern id="h" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="16" stroke="#9FB4CC" stroke-width="2.5"/></pattern>'
plan_sheet = page(1440, f"""
<h1 class="abs" style="left:64px;top:64px;width:760px">A 30×40 site is not a 30×40 house.</h1>
<svg class="abs" style="left:0;top:0" width="1080" height="1440" viewBox="0 0 1080 1440" font-family="Outfit" fill="none">
  <defs>{hatch}<marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0 1 L9 5 L0 9" fill="none" stroke="{NAVY}" stroke-width="1.6"/></marker></defs>
  <rect x="440" y="520" width="408" height="544" fill="url(#h)" stroke="{NAVY}" stroke-width="3" stroke-dasharray="14 10"/>
  <rect x="496" y="596" width="296" height="386" fill="{PLASTER}" stroke="{NAVY}" stroke-width="9"/>
  <path d="M496 790 H652 M652 596 V720 M652 790 V982 M652 850 H792" stroke="{NAVY}" stroke-width="6"/>
  <path d="M652 790 a64 64 0 0 1 64 64" stroke="{NAVY}" stroke-width="2.5"/>
  <g stroke="{NAVY}" stroke-width="2.5"><path d="M440 486 H848" marker-start="url(#a)" marker-end="url(#a)"/><path d="M886 520 V1064" marker-start="url(#a)" marker-end="url(#a)"/></g>
  <g fill="{NAVY}" font-size="38" font-weight="600"><text x="644" y="468" text-anchor="middle">30 ft</text><text x="906" y="806">40 ft</text><text x="574" y="900" text-anchor="middle" font-size="34" font-weight="500">House</text></g>
  <path d="M358 690 H466" stroke="{MAGENTA}" stroke-width="4"/><circle cx="468" cy="690" r="9" fill="{MAGENTA}"/>
</svg>
<div class="abs" style="left:64px;top:640px;width:310px;font-size:38px;line-height:1.3;font-weight:500"><span style="color:{MAGENTA};font-weight:600">Setback</span><br>Open space the rules make you leave on every side.</div>
""")

# 3. Material close-up: reading a TMT bar
ribs = ''.join(f'<path d="M{x} 0 l34 150" stroke="#7F97B0" stroke-width="13"/>' for x in range(-40, 1500, 46) if not 560 < x < 960)
steel = page(1440, f"""
<h1 class="abs" style="left:64px;top:64px;width:780px">Read the bar before it goes in.</h1>
<svg class="abs" style="left:0;top:0" width="1080" height="1440" viewBox="0 0 1080 1440" font-family="Outfit">
  <defs><clipPath id="c"><rect width="1500" height="150" rx="10"/></clipPath></defs>
  <g transform="translate(-170 940) rotate(-17)">
    <g clip-path="url(#c)"><rect width="1500" height="150" fill="#AFC0D1"/>{ribs}<rect y="66" width="1500" height="18" fill="#93A9BF"/><rect x="590" width="390" height="150" fill="#AFC0D1"/>
    <text x="785" y="106" text-anchor="middle" font-size="92" font-weight="700" letter-spacing="5" fill="{NAVY}">Fe 550D</text></g></g>
  <path d="M640 842 V1004 H700" fill="none" stroke="{MAGENTA}" stroke-width="4"/><circle cx="640" cy="838" r="9" fill="{MAGENTA}"/>
</svg>
<div class="abs" style="left:720px;top:966px;width:320px;font-size:36px;line-height:1.3;font-weight:500"><span style="color:{MAGENTA};font-weight:600">The grade.</span> Rolled into the steel itself, next to the maker’s name.</div>
<div class="abs" style="left:64px;top:420px;width:470px;font-size:38px;line-height:1.35;color:{SLATE}">No mark on the bar? Ask why before it is cut.</div>
""")


# 4. Sankranti: sugarcane leaning into the roof shape
def cane(x: int, y: int, angle: int, length: int) -> str:
    parts, top = [], 0
    for i in range(length):
        parts.append(f'<rect x="-21" y="{top}" width="42" height="104" rx="7" fill="{MAGENTA if i % 2 else "#B81564"}"/>')
        parts.append(f'<rect x="-25" y="{top + 100}" width="50" height="11" rx="5" fill="#F4C9DE"/>')
        top += 110
    leaves = (
        f'<g fill="none" stroke="{TEAL}" stroke-width="15" stroke-linecap="round">'
        '<path d="M0 6 C-10 -70 -60 -120 -150 -128"/><path d="M0 6 C0 -90 -20 -160 -64 -218"/>'
        '<path d="M0 6 C14 -80 60 -140 148 -150"/><path d="M0 6 C8 -90 24 -150 40 -226"/></g>'
    )
    return f'<g transform="translate({x} {y}) rotate({angle})">{leaves}{"".join(parts)}</g>'


sankranti = page(1440, f"""
<svg class="abs" style="left:0;top:0" width="1080" height="1440" viewBox="0 0 1080 1440">{cane(610, 300, 44, 7)}{cane(470, 300, -44, 7)}</svg>
<div class="abs kn" style="left:300px;width:480px;top:690px;text-align:center;font-weight:700;font-size:66px">ಮಕರ ಸಂಕ್ರಾಂತಿ ಶುಭಾಶಯಗಳು</div>
<div class="abs kn" style="left:200px;right:200px;top:940px;text-align:center;font-weight:500;font-size:40px;color:{SLATE}">ಎಳ್ಳು ಬೆಲ್ಲ ತಿಂದು, ಒಳ್ಳೆಯ ಮಾತನಾಡಿ.</div>
""", logo=False)

# 5. Site diary: a real photo and one plain sentence
site_diary = page(1440, f"""
<div class="abs" style="left:0;right:0;top:0;height:800px;background:url('{PHOTO}') 38% 60%/cover"></div>
<h1 class="abs" style="left:64px;top:850px;width:940px;font-size:76px;line-height:1.06">Straight edge on the wall, before any plaster.</h1>
""", logo=False)

# 6. Enquiry ad: half drawing, half building
# Two multiplied copies thicken the sketch lines without greying the paper.
SKETCH_HALF = f'''<img src="{SKETCH}" class="abs" style="inset:0;width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply;filter:contrast(1.5);clip-path:polygon(14% 3%,87% 3%,87% 50%,11% 50%,11% 18%,14% 18%)">'''
visit_ad = page(1350, f"""
<div class="abs" style="left:64px;top:56px;width:740px">
  <div class="kn" style="font-weight:700;font-size:78px;line-height:1.3">ಉಚಿತ ಸೈಟ್ ಭೇಟಿ</div>
  <div style="margin-top:14px;font-size:42px;line-height:1.25;font-weight:500">Our engineer visits your plot, free.</div>
</div>
<div class="abs" style="left:64px;top:282px;font-size:34px;font-weight:500;color:{SLATE}">Drawing first. Itemised quote next. Then we build.</div>
<div class="abs" style="left:30px;top:385px;width:1020px;height:590px">
  {SKETCH_HALF * 3}
  <img src="{BUILT}" class="abs" style="inset:0;width:100%;height:100%;object-fit:contain;clip-path:inset(50% 0 0 0)">
  <div class="abs" style="left:34px;right:-30px;top:50%;height:5px;background:{MAGENTA}"></div>
</div>
<div class="abs small" style="right:64px;top:1040px;font-size:22px">Concept design</div>
""")

CREATIVES = {
    '01-rate-slip': (1440, rate_slip),
    '02-plan-sheet': (1440, plan_sheet),
    '03-material-steel': (1440, steel),
    '04-sankranti': (1440, sankranti),
    '05-site-diary': (1440, site_diary),
    '06-free-visit-ad': (1350, visit_ad),
}

if __name__ == '__main__':
    chrome = sys.argv[1]
    with tempfile.TemporaryDirectory() as tmp:
        for name, (height, html) in CREATIVES.items():
            source = Path(tmp) / f'{name}.html'
            source.write_text(html, encoding='utf-8')
            subprocess.run(
                [chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
                 '--force-device-scale-factor=1', '--virtual-time-budget=9000', f'--window-size=1080,{height}',
                 f'--screenshot={HERE / (name + ".png")}', source.as_uri()],
                check=True, capture_output=True,
            )
            print(name)
