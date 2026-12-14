FILE = "index.html"
TITLE = "k1tsune — электронный инди-поп, сделанный одним человеком"
DESC = "k1tsune — электронный инди-поп про обычную жизнь. Каждый трек от бита до релиза артистка делает сама."

BODY = f'''
<section class="hero" aria-label="Знакомство">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="wrap">
    <div class="copy">
      <h1>Что будет, если сделать песню <span class="mark">целиком самой?</span></h1>
      <p class="sub">Я k1tsune. Делаю электронный инди-поп про обычную жизнь — и каждый трек от бита до релиза собираю сама.</p>
      <p class="show-date">Первый концерт · 29 мая 2027 · Москва</p>
      <div class="btns">
        <a class="btn pink" href="buy.html" data-buy>Купить билет · 1 000 ₽ {ARROW}</a>
      </div>
    </div>
    <div class="sketch" aria-hidden="true" data-par="-0.04">
      <span class="tape-s a"></span><span class="tape-s b"></span>
      {PX("bow", "--s:48px;left:9%;top:3%", anim="inked")}
      <img class="sketch-pal" src="assets/img/headphone-bunny.svg" alt="">
      {PX("note","--s:24px;left:18%;bottom:14%",anim="float")}
      <div class="rec"><i></i>REC</div>
      {wordmark("k1tsune", 9, "draw")}
      <span class="hand">сделано дома ♡</span>
      <img class="art foxp" data-par="0.1" src="assets/img/fox-wave.webp" width="269" height="341" alt="">
      <img class="art girl" data-par="0.07" src="assets/img/girl-phones.webp" width="212" height="339" alt="">
      {PX("heart", "--s:30px;right:10%;top:34%;--d:.4s", color="#C9A7EE")}
      {PX("spark", "--s:26px;left:10%;bottom:34%;--d:1.3s", anim="float")}
    </div>
    <nav class="plates" aria-label="Что нового">
      <a class="plate reveal" href="nora.html">
        <span class="ic">{dd(HEART("#F28CC0"))}</span>
        <span><small>Лисий дневник</small><b>Анкеты и стена билетов</b></span>
        <span class="go" aria-hidden="true">→</span>
      </a>
      <a class="plate reveal" style="--rd:.08s" href="concert.html">
        <span class="ic">{dd(STAR("#FDFEF9"))}</span>
        <span><small>Ближайший концерт</small><b>Живой звук в Москве</b></span>
        <span class="go" aria-hidden="true">→</span>
      </a>
    </nav>
  </div>
</section>

<section class="knit who on-color" id="fox" aria-labelledby="h-fox">
  <div class="wrap grid">
    <div class="paper tape reveal">
      <p class="eyebrow lilac">Символ</p>
      <h2 id="h-fox">Кицунэ — это лиса. И&nbsp;это я</h2>
      <p>«Кицунэ» по-японски — лиса. Так меня называют близкие из-за внешней схожести. А цифра 1 вместо i — потому что музыка электронная.</p>
      <ul class="chips"><li class="chip">непосредственная</li><li class="chip">нежная</li><li class="chip">искренняя</li></ul>
      <p class="def">Непосредственность — говорить и чувствовать как есть, не подстраиваясь под ожидания. В проекте я выражаю именно свои мысли и переживания.</p>
    </div>
    <div class="reveal" style="--rd:.1s;text-align:center;position:relative">
      {PX("star", "--s:38px;left:22%;top:18%", anim="inked")}
      {PX("cherry", "--s:36px;right:17%;bottom:9%", anim="inked")}
      <img class="art fox" src="assets/img/fox-wave.webp" width="269" height="341" alt="Лисичка машет лапой — рисунок">
      <p class="note" style="margin:6px auto 0">кицунэ = лиса</p>
      {KF("ฅ^•ﻌ•^ฅ", "left:0;top:0;--d:.8s", hide_m=False)}
    </div>
  </div>
</section>

<section class="mint-grid on-color" id="track" aria-labelledby="h-track">
  <div class="wrap">
    <div class="studio-intro"><div>
    <p class="eyebrow pink reveal">Процесс</p>
    <h2 id="h-track" class="reveal">Кто сделал этот трек</h2>
    <p class="lead reveal">Над одним треком часто работает целая команда. У меня вместо команды — одна домашняя студия.</p>
    <div class="switch reveal" role="group" aria-label="Сравнение">
      <button type="button" data-mode="often" aria-pressed="true">В команде</button>
      <button type="button" data-mode="mine" aria-pressed="false">У k1tsune <span aria-hidden="true">→</span></button>
    </div>
    </div><div class="beat-pals" aria-hidden="true">
      <img class="beat-bear" src="assets/img/beat-bear.svg" alt="">
      <img class="beat-bird" src="assets/img/songbird.svg" alt="">
      {PX("note","--s:28px;right:9%;top:13%;--d:.35s",anim="hop")}
      {PX("spark","--s:22px;left:8%;top:27%;--d:1.2s",anim="float")}
    </div></div>
    <div class="daw reveal" id="daw">
      <div class="daw-top"><i style="background:#FFD2F1"></i><i style="background:#F1D9FB"></i><i style="background:#D0F3EC"></i> <span id="mix-name" aria-live="polite">Трек 01 · командная запись</span></div>
      <div class="lane"><div class="name">Бит</div><div class="clip" style="--dl:0s" data-often="купленный бит" data-mine="собираю сама в Ableton">купленный бит</div></div>
      <div class="lane"><div class="name">Текст</div><div class="clip" style="--dl:.08s" data-often="автор-песенник" data-mine="пишу про себя, а иногда придумываю истории">автор-песенник</div></div>
      <div class="lane"><div class="name">Вокал</div><div class="clip" style="--dl:.16s" data-often="правка голоса с помощью ИИ" data-mine="записываю дома, в свой микрофон">правка голоса с помощью ИИ</div></div>
      <div class="lane"><div class="name">Сведение</div><div class="clip" style="--dl:.24s" data-often="звукорежиссёр" data-mine="свожу сама на своих мониторах">звукорежиссёр</div></div>
      <div class="lane"><div class="name">Мастеринг</div><div class="clip" style="--dl:.32s" data-often="студия мастеринга" data-mine="довожу звук сама">студия мастеринга</div></div>
      <div class="lane"><div class="name">Релиз</div><div class="clip" style="--dl:.4s" data-often="лейбл и релиз-менеджер" data-mine="питч, обложка, дата выхода — тоже на мне">лейбл и релиз-менеджер</div></div>
    </div>
  </div>
</section>

<div class="sketch-band sketch-band-motifs"><span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2886.4865% 1969.2308%;--sheet-position:3.8797% 4.9383%;--sheet-ratio:37/39;--sheet-mask:url(img/sketch-masks/charcoal-star.svg)"></span><span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2373.3333% 1600.0000%;--sheet-position:22.6784% 6.3889%;--sheet-ratio:45/48;--sheet-mask:url(img/sketch-masks/pink-note.svg)"></span><span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2373.3333% 1669.5652%;--sheet-position:29.4233% 4.7091%;--sheet-ratio:45/46;--sheet-mask:url(img/sketch-masks/silver-star.svg)"></span><span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:3051.4286% 2021.0526%;--sheet-position:25.6534% 16.3014%;--sheet-ratio:35/38;--sheet-mask:url(img/sketch-masks/lilac-note.svg)"></span><span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:3560.0000% 2258.8235%;--sheet-position:4.4316% 27.2480%;--sheet-ratio:30/34;--sheet-mask:url(img/sketch-masks/tiny-pink-note.svg)"></span><span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2542.8571% 1219.0476%;--sheet-position:29.9220% 30.2128%;--sheet-ratio:42/63;--sheet-mask:url(img/sketch-masks/outlined-note.svg)"></span><span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2373.3333% 1669.5652%;--sheet-position:2.9326% 36.8421%;--sheet-ratio:45/46;--sheet-mask:url(img/sketch-masks/left-silver-star.svg)"></span><span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2272.3404% 1505.8824%;--sheet-position:3.8198% 49.9303%;--sheet-ratio:47/51;--sheet-mask:url(img/sketch-masks/lower-charcoal-star.svg)"></span><span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2542.8571% 1745.4545%;--sheet-position:29.1423% 63.1215%;--sheet-ratio:42/44;--sheet-mask:url(img/sketch-masks/lower-silver-star.svg)"></span></div>
<section class="lilac-check own on-color" aria-labelledby="h-own">
  <div class="wrap grid">
    <div class="reveal">
      <p class="eyebrow pink">О чём песни</p>
      <h2 id="h-own">Музыки много, а человека в ней не слышно</h2>
      <p>Меня раздражает вылизанность и неискренность. Не хватает стильной музыки, через которую чувствуешь связь с тем, кто её сделал.</p>
    </div>
    <div>
      <p class="reveal" style="font-weight:700;font-size:clamp(20px,2.4vw,26px);margin-bottom:14px">Моя музыка про</p>
      <ul class="tcards">
        <li class="tc reveal">{dd(FLOWER, "ic")}<div><b>обычную жизнь</b><span>утро, дорога, дела — то, о чём обычно не пишут песен</span></div></li>
        <li class="tc reveal" style="--rd:.08s">{dd(STAR("#C9A7EE"), "ic")}<div><b>трудный выбор в пути</b><span>когда нужно решиться и не знаешь, чем всё кончится</span></div></li>
        <li class="tc reveal" style="--rd:.16s">{dd(HEART(), "ic")}<div><b>радость в простом</b><span>маленькие вещи, от которых становится тепло</span></div></li>
      </ul>
    </div>
  </div>
</section>

<section class="finale on-color" aria-labelledby="h-final">
  <img loading="lazy" decoding="async" class="art m-duo" src="assets/img/duo.webp" width="230" height="390" alt="">
  <img loading="lazy" decoding="async" class="art m-fox" src="assets/img/fox-wave.webp" width="269" height="341" alt="">
  <div class="wrap">
    <span class="bubble reveal">{PX("heart", "--s:30px;right:-16px;top:-11px", anim="inked")}Зачем делать всё самой?</span>
    <h2 id="h-final" class="answer reveal">Чтобы через музыку прочувствовать настоящие переживания конкретного человека</h2>
    <p class="amore special reveal" style="font-size:clamp(34px,4vw,46px);margin:0 auto 18px">k1tsune ♡</p>
    <p class="reveal">Приходи на первый концерт, заглядывай в дневник или просто напиши мне.</p>
    <div class="btns reveal">
      <a class="btn" href="concert.html">О концерте</a>
      <a class="btn lilac" href="nora.html">В дневник</a>
      <a class="btn ghost" href="https://t.me/svshme" target="_blank" rel="noopener">{TG} Написать в Telegram</a>
    </div>
  </div>
</section>
'''
