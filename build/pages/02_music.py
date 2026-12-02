FILE = "music.html"
TITLE = "Музыка — k1tsune"
DESC = "Три песни из домашней студии k1tsune. Листай обложки и заметки о том, как рождаются треки."

TRACKS = [
    ("Утро", "girl-phones.webp", "Про утро, когда всё валится из рук, а потом становится нормально."),
    ("Выбор", "duo.webp", "Про трудный выбор: остаться или уйти, когда не знаешь, чем всё кончится."),
    ("Первые строки", "fox-sleep.webp", "Пока только бит и пара строк в заметках."),
]

def entry(i, track):
    theme, art, note = track
    return f'<li><button type="button" class="pod-entry" data-art="{art}" data-note="{note}" aria-controls="pod-display" aria-pressed="{str(i == 1).lower()}"><small>0{i}</small><span>{theme}</span></button></li>'

BODY = f"""
<section class="wrap pod-studio" aria-labelledby="music-title">
  <div class="pod-intro">
  <div class="crumb"><a href="index.html">Главная</a> / Музыка</div>
  <h1 class="amore lilac" id="music-title">Музыка</h1>
  <p class="lead">Я собираю свои песни дома. В этом iPod — рисунки и заметки к трём трекам, над которыми я работаю.</p>
  <p>Выбери тему из списка или листай стрелками на плеере.</p>
  </div>
  <div class="pod-mat">
    <div class="pocket-pod">
      <img class="pod-earbuds" src="assets/img/pod-earbuds.svg" alt="">
      <div class="pod-decals" aria-hidden="true">
        <img src="assets/img/beat-bear.svg" alt="">
        <img src="assets/img/fox-sleep.webp" alt="">
        {dd(STAR("#f5d485"),"decal-star")}
        {dd(HEART("#edbbd4"),"decal-heart")}
        {dd(FLOWER,"decal-flower")}
        {dd(NOTE("#a4ddd2"),"decal-note")}
        {dd(STAR("#b8c6f4"),"decal-tiny")}
        <img class="pod-bunny" src="assets/img/headphone-bunny.svg" alt="">
        <img class="pod-bird" src="assets/img/songbird.svg" alt="">
      </div>
      <div class="pod-lcd" id="pod-display" aria-live="polite" aria-atomic="true">
        <div class="pod-status"><span>k1tsune</span><span id="pod-count">01 / 03</span></div>
        <div class="pod-art"><img id="pod-image" src="assets/img/girl-phones.webp" alt="Рисунок к треку «Утро»"><p id="pod-note" hidden></p></div>
        <strong id="pod-title">Утро</strong>
      </div>
      <div class="pod-wheel" role="group" aria-label="Управление плеером">
        <button type="button" data-pod-step="-1" aria-label="Предыдущий трек">‹</button>
        <button type="button" id="pod-flip" aria-label="Показать заметку" aria-controls="pod-display"><span aria-hidden="true">♡</span><small>Заметка</small></button>
        <button type="button" data-pod-step="1" aria-label="Следующий трек">›</button>
      </div>
    </div>
  </div>
  <ul class="pod-list" aria-label="Темы треков">{''.join(entry(i,t) for i,t in enumerate(TRACKS,1))}</ul>
</section>
"""
BODY += f'''<section class="live-invite" aria-labelledby="h-rel">
  <div class="wrap live-poster">
    <div class="poster-copy">
      <p class="poster-date">29 мая 2027 · Москва · 19:00</p>
      <h2 id="h-rel">Увидимся<br><em>на концерте?</em></h2>
      <p>Первый концерт k1tsune. Маленький зал, новые песни и время поболтать после. Адрес узнаешь на билете.</p>
      <div class="btns"><a class="btn pink" href="buy.html">Купить билет · 1 000 ₽ {ARROW}</a><a class="link" href="concert.html">О концерте</a></div>
    </div>
    <div class="poster-art" aria-hidden="true">
      <span class="record-disc"></span>
      <img class="bunny-pal" src="assets/img/headphone-bunny.svg" alt="">
      <img class="cat-pal" src="assets/img/ticket-kitten.svg" alt="">
      {PX("star","--s:40px;left:8%;top:17%",anim="float")}
      {PX("note","--s:32px;right:9%;top:14%",anim="hop")}
      {PX("heart","--s:25px;right:9%;bottom:18%",anim="float")}
    </div>
  </div>
</section>
'''
