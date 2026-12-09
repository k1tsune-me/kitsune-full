FILE = "concert.html"
TITLE = "Первый концерт k1tsune — 29 мая 2027"
DESC = "Первый концерт k1tsune: 29 мая 2027, Москва. Билет 1000 ₽. После покупки можно создать свой дизайн билета."

def ic(x):
    return dd(x).replace('class="dd "', 'class="dd"')

BODY = f'''
<div class="wrap page-head collage-head gig" style="padding-bottom:12px">
  <div class="crumb"><a href="index.html">Главная</a> / <span>Концерт</span></div>
  <div class="invite" id="invite" role="status">{ic(HEART())}<span id="inviteText">Тебя зовут на концерт ♡</span></div>
  <div class="gig-date" aria-hidden="true">29<span>мая</span></div>
  {PX("star", "--s:32px;right:28%;top:13%", anim="inked")}
  <h1 class="amore">Первый концерт <span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2483.7209% 1181.5385%;--sheet-position:54.7317% 10.8108%;--sheet-ratio:43/65;--sheet-mask:url(img/sketch-masks/tall-pink-note.svg)"></span></h1>
  <p><time datetime="2027-05-29T19:00">29 мая · 19:00</time> · Москва</p>
  <a id="concertBuy" class="btn pink" href="buy.html" data-invite-checkout>Купить билет · 1 000 ₽</a>
  <p class="lead">Маленький вечер для своих: живой звук, новые треки и разговоры после.</p>
</div>

<section style="padding-top:12px" aria-label="Билеты">
  <div class="wrap two" style="align-items:start">
    <div>
      <ul class="facts reveal">
        <li>{ic(CAL)}<span><b>29 мая 2027, суббота</b><br><span class="muted">сбор в 18:30, начало в 19:00</span></span></li>
        <li>{ic(PIN)}<span><b>Место пока в секрете</b><br><span class="muted">креативное пространство в центре Москвы — адрес увидишь сразу после покупки</span></span></li>
        <li>{ic(CLOCK)}<span><b>16+</b></span></li>
      </ul>

      <div class="paper reveal" id="buyBox">
        <img class="ticket-pal" src="assets/img/ticket-kitten.svg" alt="">
        {PX("spark","--s:25px;right:22%;top:10%",anim="float")}
        <div class="price"><b>1000 ₽</b><span class="muted">за билет · без сборов</span></div>
        <div id="seatsWrap">
          <div class="seats" id="seats" aria-hidden="true"></div>
          <p class="small muted" id="seatsText" style="min-height:1.6em">Осталось мест: —</p>
        </div>
        <div class="btns" id="buyBtns" style="margin-top:14px">
          <a class="btn pink" href="buy.html" id="buyBtn" data-invite-checkout>Купить билет</a>
          <a class="link" href="ticket.html">Уже есть билет? Открыть</a>
        </div>
        <div class="state" id="soldout" hidden style="margin-top:16px">
          <b>Билеты закончились.</b> Оставь почту в листе ожидания.
          <form class="txt" id="waitForm" style="margin-top:10px"><input type="email" required placeholder="твоя почта" aria-label="Почта для листа ожидания"><button class="mini" type="submit">В лист ожидания</button></form><p id="waitStatus" role="status"></p>
        </div>
      </div>

    </div>

    <div class="ticket-gallery"><h2>Каким будет твой билет? <span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2738.4615% 1786.0465%;--sheet-position:52.9640% 24.2759%;--sheet-ratio:39/43;--sheet-mask:url(img/sketch-masks/outlined-heart.svg)"></span></h2><p>После покупки оформи билет по-своему. Вот несколько примеров с рисунками, наклейками и надписями.</p>    <div class="tickets-ex reveal" style="--rd:.1s" aria-label="Примеры билетов, нарисованных в конструкторе">
      <div class="mtk grid" style="--tint:#FDFEF9;--rot:-4deg">
        <span class="mtk-tape" style="background-color:rgba(208,243,236,.9)"></span>
        <div class="mtk-sheet"><img src="assets/img/fox-wave.webp" width="269" height="341" alt=""><span class="mtk-txt">иду!!</span></div>
        <div class="mtk-stub"><span>первый концерт</span><b class="mtk-k">k1tsune</b><span>29.05.2027</span><span>19:00 · Москва</span><span class="muted">маша · K1-7HQ2PA</span></div>
      </div>
      <div class="mtk lines" style="--tint:#FFEAF6;--rot:2deg">
        <span class="mtk-tape" style="background-color:rgba(255,210,241,.9)"></span>
        <div class="mtk-sheet"><img src="assets/img/duo.webp" width="230" height="390" alt=""><span class="mtk-txt">мы идём ♡</span></div>
        <div class="mtk-stub"><span>первый концерт</span><b class="mtk-k">k1tsune</b><span>29.05.2027</span><span>19:00 · Москва</span><span class="muted">аня · K1-M3XK9D</span></div>
      </div>
      <div class="mtk dots" style="--tint:#EEFAF6;--rot:-1.5deg">
        <span class="mtk-tape" style="background-color:rgba(241,217,251,.95)"></span>
        <div class="mtk-sheet"><img src="assets/img/fox-sleep.webp" width="245" height="250" alt=""><span class="mtk-txt">k1tsune</span></div>
        <div class="mtk-stub"><span>первый концерт</span><b class="mtk-k">k1tsune</b><span>29.05.2027</span><span>19:00 · Москва</span><span class="muted">соня · K1-QW8R2B</span></div>
      </div>
    </div>
  </div>
  </div>
</section>


<section aria-labelledby="h-faq">
  <div class="wrap" style="max-width:820px">
    <p class="eyebrow mint reveal">Вопросы</p>
    <h2 id="h-faq" class="reveal">Что нужно знать <span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:1780.0000% 1396.3636%;--sheet-position:79.8611% 6.3114%;--sheet-ratio:60/55;--sheet-mask:url(img/sketch-masks/paired-notes.svg)"></span></h2>
    <details class="faq reveal"><summary>Сколько стоит билет? <span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2966.6667% 1828.5714%;--sheet-position:79.5543% 22.3140%;--sheet-ratio:36/42;--sheet-mask:url(img/sketch-masks/pink-heart.svg)"></span></summary><div>1000 ₽ за билет. Сборов сверху нет: сумма на этой странице и при оплате одна и та же.</div></details>
    <details class="faq reveal"><summary>Можно купить на компанию? <span class="sheet-sketch sketch-mark" aria-hidden="true" style="--sheet-size:2094.1176% 1505.8824%;--sheet-position:52.2124% 63.7378%;--sheet-ratio:51/51;--sheet-mask:url(img/sketch-masks/outlined-star.svg)"></span></summary><div>Да, до 4 билетов в одном заказе. А ещё после покупки можно поделиться ссылкой с друзьями — каждый билет можно оформить отдельно.</div></details>
    <details class="faq reveal"><summary>Когда я узнаю адрес?</summary><div>Адрес и маршрут появятся на странице билета сразу после учебной покупки.</div></details>
    <details class="faq reveal" id="refund"><summary>Можно вернуть билет?</summary><div>Да, по закону о возврате билетов на концерты: не позже чем за 10 дней — 100%, за 5–9 дней — 50%, за 3–4 дня — 30%. Позже вернуть нельзя, кроме уважительных причин. Если концерт перенесут или отменят — вернём всё.</div></details>
    <details class="faq reveal"><summary>Как снова открыть билет? {dd(HEART("#dfb4e9"), "faq-heart")}</summary><div>Открой <a class="link" href="ticket.html">страницу билета</a> по личной ссылке с любого устройства. В браузере покупки его также можно найти по почте.</div></details>
  </div>
</section>
'''
