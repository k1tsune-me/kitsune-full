# Сборка статических страниц сайта k1tsune из общих частей (шапка, подвал, значки).
# Запуск: python3 build/build.py  → пишет *.html в корень сайта.
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_URL = "https://k1tsune.vercel.app"  # поменять на свой адрес после публикации

# ---------- значки-рисунки (из лендинга) ----------
def dd(path_inner, cls="", label=None):
    aria = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return f'<svg viewBox="0 0 40 40" {aria} class="dd {cls}"><g filter="url(#sketch)">{path_inner}</g></svg>'

HEART = lambda c="#F28CC0": f'<path d="M20 34 C6 25 3 16 7.5 10.5 C11.5 6 17.5 7.5 20 12.5 C22.5 7.5 28.5 6 32.5 10.5 C37 16 34 25 20 34 Z" fill="{c}" stroke="#231F2B" stroke-width="1.8" stroke-linejoin="round"/>'
STAR = lambda c="#231F2B": f'<path d="M20 3 L24.6 14.2 L36.6 15 L27.4 22.8 L30.4 34.6 L20 28.2 L9.6 34.6 L12.6 22.8 L3.4 15 L15.4 14.2 Z" fill="{c}" stroke="#231F2B" stroke-width="1.8" stroke-linejoin="round"/>'
SPARK = lambda c="#8FD9C8": f'<path d="M20 3 C21.5 14 25 18.5 37 20 C25 21.5 21.5 26 20 37 C18.5 26 15 21.5 3 20 C15 18.5 18.5 14 20 3 Z" fill="{c}" stroke="#231F2B" stroke-width="1.8" stroke-linejoin="round"/>'
NOTE = lambda c="#C9A7EE": f'<path d="M15 30 V9 L32 5 V25 M15 9 L32 5" fill="none" stroke="#231F2B" stroke-width="2.2"/><ellipse cx="11" cy="30.5" rx="5.2" ry="4" fill="{c}" stroke="#231F2B" stroke-width="1.8" transform="rotate(-18 11 30.5)"/><ellipse cx="28" cy="26" rx="5.2" ry="4" fill="{c}" stroke="#231F2B" stroke-width="1.8" transform="rotate(-18 28 26)"/>'
FLOWER = '<path d="M20 20 m-4 -6 c0 -8 8 -8 8 0 c8 -3 10 5 2 7 c5 6 -2 11 -6 5 c-4 6 -11 1 -6 -5 c-8 -2 -6 -10 2 -7 z" fill="#FFD2F1" stroke="#231F2B" stroke-width="1.8" stroke-linejoin="round"/><circle cx="20" cy="20" r="3" fill="#8FD9C8" stroke="#231F2B" stroke-width="1.4"/>'
CAL = '<rect x="6" y="9" width="28" height="25" rx="4" fill="#FFD2F1" stroke="#231F2B" stroke-width="1.8"/><path d="M6 16 H34 M13 5 V12 M27 5 V12" stroke="#231F2B" stroke-width="1.8" stroke-linecap="round"/>'
PIN = '<path d="M20 36 C12 26 8 20 8 15 a12 12 0 0 1 24 0 c0 5 -4 11 -12 21z" fill="#D0F3EC" stroke="#231F2B" stroke-width="1.8"/><circle cx="20" cy="15" r="4.5" fill="#FDFEF9" stroke="#231F2B" stroke-width="1.6"/>'
CLOCK = '<circle cx="20" cy="20" r="14" fill="#F1D9FB" stroke="#231F2B" stroke-width="1.8"/><path d="M20 11 V20 L26 24" stroke="#231F2B" stroke-width="1.8" stroke-linecap="round" fill="none"/>'
TG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 20.5 4.5 17.5 19.5 11 15l-3 3.5-.5-5L17 7.5 8.5 13" fill="none" stroke="#231F2B" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>'
ARROW = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="#231F2B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

# логотип: цветной маркер со смещённым тёмным контуром (вариант A)
WM_PATHS = [
  ("#F28CC0","M 66 58 C 62 100, 70 150, 67 210"),("#F28CC0","M 142 128 C 120 140, 95 158, 72 170"),("#F28CC0","M 96 152 C 112 170, 128 192, 145 210"),
  ("#8FD9C8","M 176 94 C 186 88, 194 80, 201 70"),("#8FD9C8","M 201 70 C 205 115, 199 165, 203 210"),
  ("#231F2B","M 274 62 C 271 110, 277 160, 275 185 C 274 200, 288 206, 303 199"),("#231F2B","M 249 122 C 268 118, 288 120, 308 116"),
  ("#C9A7EE","M 404 134 C 392 118, 356 116, 350 138 C 345 157, 390 156, 394 176 C 398 197, 358 202, 341 187"),
  ("#F28CC0","M 437 126 C 435 150, 433 172, 440 186 C 452 208, 490 205, 498 182"),("#F28CC0","M 500 126 C 503 155, 498 185, 503 210"),
  ("#231F2B","M 546 210 C 543 180, 548 150, 545 126"),("#231F2B","M 545 145 C 556 124, 600 116, 614 140 C 620 152, 616 180, 618 210"),
  ("#C9A7EE","M 650 166 C 674 162, 700 158, 722 154 C 728 130, 700 116, 676 126 C 650 137, 645 178, 670 194 C 690 206, 714 199, 728 184"),
]
# логотип — вариант A, светлый фон (файл k1tsune_wordmark_A_light.svg): цвета ровно из палитры
WM_COLORS = ["#FFD2F1"]*3 + ["#D0F3EC"]*2 + ["#231F2B"]*2 + ["#F1D9FB"] + ["#FFD2F1"]*2 + ["#231F2B"]*2 + ["#F1D9FB"]
def wordmark(label="k1tsune", width=8, cls="", outline=True):
    # outline: тонкий чернильный контур под пастельными буквами — чтобы логотип читался на светлом фоне
    under = "".join(f'<path pathLength="1" style="--i:{i}" d="{d}"/>' for i, ((_, d), c) in enumerate(zip(WM_PATHS, WM_COLORS)) if c != "#231F2B") if outline else ""
    paths = "".join(f'<path pathLength="1" style="--i:{i}" d="{d}" stroke="{c}"/>' for i, ((_, d), c) in enumerate(zip(WM_PATHS, WM_COLORS)))
    ug = f'<g stroke="#231F2B" stroke-width="{width + 5}">{under}</g>' if outline else ""
    return f'<svg class="wm {cls}" viewBox="34 34 732 212" role="img" aria-label="{label}"><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="{width}">{ug}{paths}</g></svg>'

# плавающие кавайные символы (как на лендинге): прыгают, по нажатию делают «бойнг»
SYM = {
 "heart": lambda c="#F28CC0": HEART(c), "star": lambda c="#FDFEF9": STAR(c), "spark": lambda c="#8FD9C8": SPARK(c),
 "note": lambda c="#C9A7EE": NOTE(c), "flower": lambda c=None: FLOWER,
 "swirl": lambda c="#F28CC0": f'<path d="M20 20 c3 -2 6 1 4 5 c-3 4 -10 2 -10 -4 c0 -8 11 -11 16 -5 c6 7 0 18 -9 19 c-11 1 -18 -9 -14 -19" fill="none" stroke="{c}" stroke-width="4" stroke-linecap="round"/><path d="M20 20 c3 -2 6 1 4 5 c-3 4 -10 2 -10 -4 c0 -8 11 -11 16 -5 c6 7 0 18 -9 19 c-11 1 -18 -9 -14 -19" fill="none" stroke="#231F2B" stroke-width="1.4" stroke-linecap="round"/>',
 "bow": lambda c="#FFD2F1": f'<path d="M20 20 c-5 -7 -16 -9 -16 -1 s11 8 16 1z M20 20 c5 -7 16 -9 16 -1 s-11 8 -16 1z" fill="{c}" stroke="#231F2B" stroke-width="1.8" stroke-linejoin="round"/><path d="M19 21 l-5 13 M21 21 l5 13" stroke="#231F2B" stroke-width="1.8" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="{c}" stroke="#231F2B" stroke-width="1.6"/>',
 "cherry": lambda c="#F28CC0": f'<path d="M14 26 c1 -9 5 -15 13 -20 M25 27 c0 -9 1 -15 2 -21" fill="none" stroke="#231F2B" stroke-width="1.8"/><path d="M27 6 c4 -3 9 -1 8 3 c-4 1 -6 0 -8 -3z" fill="#8FD9C8" stroke="#231F2B" stroke-width="1.4"/><circle cx="13" cy="30" r="6" fill="{c}" stroke="#231F2B" stroke-width="1.8"/><circle cx="26" cy="31" r="6" fill="{c}" stroke="#231F2B" stroke-width="1.8"/>',
}
def PX(kind, style, color=None, anim="hop", hide_m=False):
    inner = SYM[kind](color) if color else SYM[kind]()
    return f'<span class="px {anim}{" hide-m" if hide_m else ""}" style="{style}" aria-hidden="true"><svg viewBox="0 0 40 40"><g filter="url(#sketch)">{inner}</g></svg></span>'
def KF(text, style, hide_m=True):
    return f'<span class="kf{" hide-m" if hide_m else ""}" style="{style}" aria-hidden="true">{text}</span>'

FILTERS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="sketch" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.8" xChannelSelector="R" yChannelSelector="G"/></filter></svg>'

NAV = [("index.html", "Главная"), ("music.html", "Музыка"), ("concert.html", "Концерт"), ("nora.html", "Дневник"), ("ticket.html", "Мой билет")]

def head(title, desc, page, extra_css=""):
    return f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="icon" type="image/x-icon" href="/favicon.ico?v=2">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{SITE_URL}/assets/img/og-card.png">
<meta property="og:url" content="{SITE_URL}/{page if page != "index.html" else ""}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFD2F1">
<link rel="stylesheet" href="assets/style.css?v=8">{extra_css}
<script>document.documentElement.classList.add('js');try{{if(localStorage.getItem('k1-still')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('still')}}catch(e){{}}</script>
</head>'''

def top(page):
    items = "".join(
        f'<li><a href="{href}"{" aria-current=\"page\"" if href == page else ""}>{name}</a></li>' for href, name in NAV)
    return f'''<body>
{FILTERS}
<a class="sr" href="#main">К содержанию</a>
<header class="top">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="k1tsune — на главную">{wordmark(width=10)}</a>
    <nav aria-label="Разделы"><ul class="nav">{items}</ul></nav>
    <a class="btn pink" href="buy.html">Купить билет</a>
  </div>
</header>
<button type="button" class="still-btn" id="still" aria-pressed="false">⏸ пауза</button>
<main id="main">'''

def foot(scripts=("assets/site.js",)):
    sc = "".join(f'\n<script src="{s}" defer></script>' for s in scripts)
    return f'''</main>
<footer class="foot">
  <div class="wrap">
    <div style="display:flex;align-items:flex-end;gap:6px">
      <img class="art fox" src="assets/img/fox-sleep.webp" width="245" height="250" alt="" aria-hidden="true">
      <div class="label">{dd(HEART(), "", None).replace('class="dd "', 'class="dd" style="width:18px;height:18px"')}<b>k1tsune</b><span>сделано дома<br>Москва · 2026</span><img class="label-bird" src="assets/img/songbird.svg" width="40" height="35" alt=""></div>
    </div>
    <nav aria-label="Подвал"><details><summary>Данные в браузере</summary><p>Этот браузер хранит билет, черновик рисунка и настройки движения. Удалить их можно в настройках данных сайта. Анкеты и билеты, опубликованные в дневнике, видны другим посетителям.</p></details>
      <a href="music.html">Музыка</a><a href="concert.html">Первый концерт</a><a href="ticket.html">Найти мой билет</a><a href="nora.html">Дневник</a><a href="https://t.me/svshme" target="_blank" rel="noopener">Telegram ↗</a>
      <span class="foot-plats">{"".join(f'<a href="#" data-link="{k}">{n}</a>' for k, n, i in PLATS[1:])}</span>
    </nav>
  </div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>{sc}
</body>
</html>
'''

PLATS = [("bandlink", "Все площадки", "★"), ("yandex", "Яндекс Музыка", "♪"), ("vk", "VK Музыка", "♪"), ("zvuk", "Звук", "♪"),
         ("apple", "Apple Music", "♪"), ("spotify", "Spotify", "♪"), ("youtube", "YouTube Music", "▶")]

def SNIP(title="трек №1 · сниппет", sub="15 секунд нового трека — пока он готовится к релизу", n=1):
    return f'''<figure class="vsnip">
  <div class="vframe" data-video="" data-n="{n}">
    <div class="vposter">
      <span class="vt"><i></i>0:15</span>
      {PX("heart", "--s:30px;right:8%;top:14%;--d:.3s")}
      {PX("note", "--s:28px;left:12%;top:38%;--d:1.1s", anim="float")}
      {PX("flower", "--s:32px;right:14%;bottom:16%;--d:.7s", anim="float")}
      <button type="button" class="vplay" aria-label="Смотреть сниппет"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="#231F2B"/></svg></button>
      <span class="vname">трек №1</span>
    </div>
  </div>
  <figcaption><h3>{title}</h3><p>{sub}</p><p class="vnote small" aria-live="polite"></p></figcaption>
</figure>'''

def STREAMS(title="Слушать k1tsune"):
    items = "".join(f'<li><a href="#" data-link="{k}"><span class="pi" aria-hidden="true">{i}</span>{n}</a></li>' for k, n, i in PLATS[1:])
    return f'''<div class="streams">
  <h3>{title}</h3>
  <a class="btn pink" href="#" data-link="bandlink">Все площадки в одной ссылке {ARROW}</a>
  <ul class="plats">{items}</ul>
  <p class="small muted">Ссылки заработают с первым релизом.</p>
</div>'''

def page(fname, title, desc, body, scripts=("assets/site.js",), extra_css=""):
    html = head(title, desc, fname, extra_css) + "\n" + top(fname) + "\n" + body + "\n" + foot(scripts)
    with open(os.path.join(ROOT, fname), "w", encoding="utf-8") as f:
        f.write(html)
    print("wrote", fname, len(html))

SWIRL = '<svg class="doodle tr" viewBox="0 0 240 180" aria-hidden="true"><path d="M8 10 C 70 4, 160 6, 232 12 C 236 60, 230 120, 226 172"/><path d="M60 40 c 20 -18 52 -6 46 18 c -5 18 -32 20 -38 4 c -4 -12 12 -20 20 -10"/><path d="M190 70 c -22 -6 -40 14 -26 30 c 12 14 36 2 30 -14 M170 110 c -18 0 -26 22 -10 30 c 14 6 28 -10 18 -20 M150 76 c -14 -12 -32 -2 -28 14"/></svg>'
FLOWER_OUT = lambda cls="bl": f'<svg class="doodle {cls}" viewBox="0 0 120 170" aria-hidden="true"><path d="M60 168 C 58 140, 62 110, 60 80"/><path d="M60 80 c -26 -6 -36 -34 -14 -44 c 8 -26 38 -22 36 4 c 24 4 20 34 -4 38 c -4 4 -12 4 -18 2 z"/><path d="M60 120 c -18 -10 -34 -6 -40 6 M60 104 c 16 -12 32 -10 38 0"/><path d="M28 18 l -6 -10 M60 8 V-2 M92 18 l 6 -10"/></svg>'

ctx = dict(SNIP=SNIP, STREAMS=STREAMS, PX=PX, KF=KF, SYM=SYM, SWIRL=SWIRL, FLOWER_OUT=FLOWER_OUT, dd=dd, HEART=HEART, STAR=STAR, SPARK=SPARK, NOTE=NOTE, FLOWER=FLOWER, CAL=CAL, PIN=PIN, CLOCK=CLOCK, TG=TG, ARROW=ARROW, wordmark=wordmark)

if __name__ == "__main__":
    import importlib.util, glob
    for p in sorted(glob.glob(os.path.join(ROOT, "build", "pages", "*.py"))):
        spec = importlib.util.spec_from_file_location("pg", p)
        m = importlib.util.module_from_spec(spec)
        m.__dict__.update(ctx)
        spec.loader.exec_module(m)
        page(m.FILE, m.TITLE, m.DESC, m.BODY, getattr(m, "SCRIPTS", ("assets/site.js",)), getattr(m, "EXTRA_CSS", ""))
