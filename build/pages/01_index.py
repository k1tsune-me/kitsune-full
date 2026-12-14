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
  <div class="wrap studio-story">
    <div>
      <h2 id="h-track">Песни из домашней студии</h2>
      <p>Я сама собираю песни — от бита и текста до сведения. Пишу о том, что замечаю каждый день.</p>
      <div class="beat-pals" aria-hidden="true">
        <img class="beat-bear" src="assets/img/beat-bear.svg" alt="">
        <img class="beat-bird" src="assets/img/songbird.svg" alt="">
      </div>
    </div>
    <ul class="song-themes" aria-label="О чём мои песни">
      <li>{dd(FLOWER, "ic")}<div><b>Обычная жизнь</b>Утро, дорога и дела, о которых редко пишут песни.</div></li>
      <li>{dd(STAR("#C9A7EE"), "ic")}<div><b>Трудный выбор</b>Когда пора решиться, а чем всё закончится, пока не знаешь.</div></li>
      <li>{dd(HEART(), "ic")}<div><b>Радость в простом</b>Маленькие вещи, от которых становится тепло.</div></li>
    </ul>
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
