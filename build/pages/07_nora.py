FILE = "nora.html"
TITLE = "Лисий дневник — k1tsune"
DESC = "Лисий дневник k1tsune в духе нулевых: страничка «Обо мне», анкета для друзей и стена билетов."
SCRIPTS = ("assets/site.js", "assets/nora.js")
EXTRA_CSS = '\n<link rel="stylesheet" href="assets/nora.css?v=3">'

# обведённый от руки вариант (для вопросов с выбором)
CIRCLE = '<svg class="circ" viewBox="0 0 120 50" aria-hidden="true"><path d="M8 26 C 6 10, 60 2, 104 12 C 120 18, 114 40, 70 45 C 30 49, 4 40, 10 22 C 14 14, 30 9, 44 8" fill="none" stroke="#F28CC0" stroke-width="3.2" stroke-linecap="round"/></svg>'

def choice(opts, picked):
    return '<span class="pick">' + "".join(
        f'<span class="opt{" on" if o == picked else ""}">{o}{CIRCLE if o == picked else ""}</span>' for o in opts) + '</span>'

ME = [
    ("Как тебя называть?", '<span class="ans">k1tsune</span>'),
    ("Любимый цвет", '<span class="ans">чёрный <i class="chip" style="background:#231F2B"></i></span><span class="aside">в нём все мои контуры ♡</span>'),
    ("Любимое время года", choice(["зима", "весна", "лето", "осень"], "весна")),
    ("Любимая вкусняшка", '<span class="ans">пирожное «Картошка»</span>'),
    ("Какое животное тебе ближе всего?", '<span class="ans">лисичкой</span>'),
    ("О чём мечтаешь?", '<span class="ans">о мире во всём мире</span>'),
    ("Любимая песня", '<span class="ans">2hollis — Heaven Speaker</span>'),
    ("Рассвет или закат?", choice(["рассвет", "закат"], "рассвет")),
]

def field(key, q, maxlen=60, req=False, ph=""):
    return f'''<label class="q" for="a-{key}"><span class="qt">{q}{' <b class="req">*</b>' if req else ''}</span>
      <input id="a-{key}" name="{key}" maxlength="{maxlen}" autocomplete="off"{' required' if req else ''} placeholder="{ph}"></label>'''

def radio(key, q, opts):
    return f'''<fieldset class="q"><legend class="qt">{q}</legend><span class="pick">''' + "".join(
        f'<label class="opt"><input type="radio" name="{key}" value="{o}"><span>{o}</span></label>' for o in opts) + '</span></fieldset>'

STICKERS = [("heart", "сердечко"), ("star", "звёздочка"), ("flower", "цветочек"), ("note", "нотка")]

TABS_ = [(0, "Обо мне", "pink"), (1, "Анкета", "mint")]
TABS_HTML = "".join(f'<button type="button" class="{c}" data-go="{i}"' + (' aria-current="true"' if i == 0 else "") + f">{t}</button>" for i, t, c in TABS_)
RINGS = "".join('<i></i>' for _ in range(13))

BODY = f'''
<div class="nora-page">
<div class="book-wrap">
<div class="book is-closed" id="diary">
  <span class="bk-board" aria-hidden="true"></span>
  <span class="ribbon" aria-hidden="true"></span>
  <nav class="bk-tabs" aria-label="Закладки дневника">
    {TABS_HTML}
  </nav>

  <div class="spread" data-i="0" id="me" aria-label="Обо мне">
    <section class="page left lined">
      <h2 id="h-me" class="ph amore">Обо мне<img class="sketch-walk" loading="lazy" decoding="async" src="assets/img/girl-bag.webp" alt="k1tsune с розовой сумкой"></h2>
      <div class="me-top">
        <div class="polaroid"><img src="assets/img/duo.webp" width="230" height="390" alt="k1tsune и лисичка — рисунок"></div>
        <div class="status"><span class="st-l">сейчас:</span> <span id="stText">свожу трек №2 (｡•ᴗ•｡)</span></div>
      </div>
      <dl class="qa">{"".join(f'<div class="qrow"><dt>{q}</dt><dd>{a}</dd></div>' for q, a in ME[:3])}</dl>
      <span class="pgno">1</span>
    </section>
    <section class="page right lined">
      <dl class="qa">{"".join(f'<div class="qrow"><dt>{q}</dt><dd>{a}</dd></div>' for q, a in ME[3:])}</dl>
      <button type="button" class="turn next" data-go="1">анкета для друзей →</button>
      <span class="pgno">2</span>
    </section>
  </div>

  <form class="spread" data-i="1" id="ankForm" novalidate hidden aria-label="Анкета для друзей">
    <section class="page left grid" id="anketa">
      <h2 id="h-ank" class="ph amore ank-title">Анкета для друзей<span class="sheet-sketch sketch-feature" role="img" aria-label="Лиса рисует карандашом" style="--sheet-size:406.0837% 313.4694%;--sheet-position:36.0248% 95.7935%;--sheet-ratio:263/245;--sheet-mask:url(img/sketch-masks/drawing-fox.svg)"></span></h2>
      <p class="ank-lead">Выбери любые вопросы. Придумай ник и оставь личные данные за пределами дневника.</p>
      {field("name", "Как тебя называть?", 24, ph="выдуманный ник")}
      {field("color", "Любимый цвет")}
      {radio("season", "Любимое время года", ["зима", "весна", "лето", "осень"])}
      {field("food", "Любимая вкусняшка")}
      {field("animal", "Какое животное тебе ближе всего?")}
      <button type="button" class="turn prev" data-go="0">← обо мне</button>
      <span class="pgno">3</span>
    </section>
    <section class="page right grid">
      {field("dream", "О чём мечтаешь?", 80)}
      {field("song", "Любимая песня", 80, ph="исполнитель — песня")}
      {radio("sun", "Рассвет или закат?", ["рассвет", "закат"])}
      {field("think", "Что ты думаешь о хозяйке анкеты?", 140)}
      {field("wish", "Пожелание хозяйке анкеты", 140)}
      <div class="ank-end">
        <fieldset class="q stk-q"><legend class="qt">Наклейка</legend>
          <span class="stk-pick">{"".join(f'<label><input type="radio" name="sticker" value="{k}"{" checked" if k == "heart" else ""}><span aria-label="{n}"><svg viewBox="0 0 40 40" aria-hidden="true">{SYM[k]()}</svg></span></label>' for k, n in STICKERS)}</span>
        </fieldset>
        <button class="btn pink" type="submit" id="ankSend">Опубликовать анкету</button>
      </div>
      <p class="ank-err" id="ankErr" role="alert"></p>
      <span class="pgno">4</span>
    </section>
  </form>

  <div class="rings" aria-hidden="true">{RINGS}</div>
  <div class="leaf" id="leaf" aria-hidden="true"><span class="lf lf-a"></span><span class="lf lf-b"></span></div>

  <div class="bstage" id="bstage">
    <span class="bpages" aria-hidden="true"></span>
    <button type="button" class="bcover" id="bcover" aria-label="Открыть «Лисий дневник»">
      <span class="bface front">
        <span class="spine" aria-hidden="true"></span>
        {PX("bow", "--s:34px;left:15%;top:20%", anim="inked")}
        <span class="cover-title"><span class="amore special">Лисий дневник</span></span>
        <span class="cover-logo">{wordmark("k1tsune")}</span>
        <span class="cover-lock">✿ чужим не читать (тебе можно) ✿</span>
        <span class="counter">ты гость номер <span id="visits" class="digits">000000</span></span>
        {PX("star", "--s:26px;right:32%;bottom:21%", anim="inked")}
        <img class="cover-fox" src="assets/img/fox-wave.webp" width="269" height="341" alt="">
        <span class="band" aria-hidden="true"><i>♡</i></span>
        <span class="open-hint">нажми, чтобы открыть ♡</span>
      </span>
      <span class="bface back" aria-hidden="true"><span class="owner">этот дневник принадлежит:<b>k1tsune</b></span></span>
    </button>
  </div>
</div>
<div class="bk-below">
  <a href="#friends">Анкеты друзей ↓</a><a href="#wall">Стена билетов ↓</a><button type="button" data-close>Закрыть дневник</button>
</div>
</div>


<section class="board" id="friends" aria-labelledby="h-fr">
  <h2 id="h-fr" class="plate-h amore">Анкеты друзей</h2>
  <p class="board-lead">Анкеты, которые заполнили гости. Новые — сверху.</p>
  <p class="gnote" id="ankNote" hidden></p>
  <div class="stack" id="ankList" aria-live="polite"><p class="empty">Листаю анкеты…</p></div>
  <div class="board-more"><button class="btn ghost more" type="button" id="ankMore" hidden>Ещё анкеты</button></div>
</section>

<section class="board" id="wall" aria-labelledby="h-wall">
  <h2 id="h-wall" class="plate-h amore">Стена билетов<span class="sheet-sketch sketch-object" aria-hidden="true" style="--sheet-size:905.0847% 1163.6364%;--sheet-position:80.0000% 63.9601%;--sheet-ratio:118/66;--sheet-mask:url(img/sketch-masks/cloud.svg)"></span></h2>
  <p class="board-lead">Билеты-странички, которые нарисовали гости. <a href="design.html">Нарисовать свой</a></p>
  <p class="gnote" id="wallNote" hidden></p>
  <ul class="wall-grid" id="wallGrid"><li class="empty">Загружаю стену…</li></ul>
</section>
</div>
'''
