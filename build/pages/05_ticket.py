FILE = "ticket.html"
TITLE = "Твой билет — первый концерт k1tsune"
DESC = "Билет на первый концерт k1tsune: дата, адрес, код на вход."
SCRIPTS = ("assets/site.js", "assets/ticket.js")

BODY = f'''
<div class="wrap page-head" style="padding-bottom:16px">
  <div class="crumb"><a href="index.html">Главная</a> / <a href="concert.html">Концерт</a> / <span>Мой билет</span></div>
  <h1>Мой билет</h1>
</div>

<p id="ticketLoad" class="wrap" role="status">Ищем билет…</p>
<!-- успех: билет найден -->
<section id="has" hidden style="padding-top:0">
  <div class="wrap">
    <ol class="steps" aria-label="Шаги покупки"><li>1. Билеты и данные</li><li>2. Демо-оплата</li><li aria-current="step">3. Твой билет</li></ol>
    <h2 style="font-size:clamp(28px,4vw,44px)" id="hello">Ура, ты идёшь!</h2>
    <p class="lead" style="margin-bottom:24px">Учебный билет готов. Сохрани личную ссылку, чтобы открыть его на другом устройстве. <button type="button" class="mini" id="personal">Скопировать личную ссылку</button></p>

    <article class="ticket" aria-label="Билет">
      <div class="main">
        <div>
          <h2>Первый концерт k1tsune</h2>
          <dl class="rows">
            <dt>Когда</dt><dd>29 мая 2027, суббота · сбор 18:30, начало 19:00</dd>
            <dt>Где</dt><dd id="addr">Креативное пространство «Чердак», Москва, Лисий переулок, 9, вход со двора <span class="muted" style="font-weight:600">(условный адрес прототипа)</span></dd>
            <dt>Кто</dt><dd id="tName">—</dd>
            <dt>Билетов</dt><dd id="tQty">—</dd>
            <dt>Сумма в прототипе</dt><dd id="tSum">—</dd>
          </dl>
        </div>
        <div class="design" id="tDesign" hidden><img alt="Твой дизайн билета" width="600" height="280"></div>
      </div>
      <div class="stub">
        
        <div class="code" id="tCode">——</div>
        <span class="small" style="font-weight:700">учебный код</span>
      </div>
      <div class="stamp" id="stamp" aria-hidden="true">демо-оплата</div>
    </article>

    <div class="after">
      <div class="card reveal">
        <h3>Создай свой дизайн билета</h3>
        <p class="small">Страничка из блокнота, стикеры, цветные карандаши и своя надпись — и билет станет только твоим.</p>
        <a class="btn" id="toDesign" href="design.html">Нарисовать билет</a>
      </div>
      <div class="card reveal" style="--rd:.08s">
        <h3>Пригласи друзей</h3>
        <p class="small">Отправь ссылку — она увидит, что её зовёшь ты, и купит свой билет.</p>
        <button type="button" class="btn lilac" id="share">Отправить ссылку</button>
      </div>
      <div class="card reveal" style="--rd:.16s">
        <h3>Как добраться</h3>
        <p class="small">Метро «Курская» (условно), 7 минут пешком. Ищи дверь с наклейкой лисы. В календарь — чтобы не забыть.</p>
        <button type="button" class="btn ghost" id="ics">Добавить в календарь</button>
      </div>
    </div>
    <p class="small muted" style="margin-top:24px">Изменились планы? <a class="link" href="concert.html#refund">Правила возврата</a> · Вопросы — <a class="link" href="https://t.me/svshme" target="_blank" rel="noopener">в Telegram</a></p>
  </div>
</section>

<!-- пусто: билета нет в этом браузере / ссылка без кода -->
<section id="none" hidden style="padding-top:0">
  <div class="wrap ticket-lookup">
    <div class="lookup-copy">
      <p class="lead">Введи почту из заказа. Если покупка была на другом устройстве, открой личную ссылку на билет.</p>
      <form class="paper form" id="findForm" novalidate>
        <div class="field">
          <label for="fEmail">Почта</label>
          <input id="fEmail" type="email" autocomplete="email" inputmode="email" required>
          <p class="err" id="fErr"></p>
        </div>
        <button class="btn pink" type="submit">Найти билет</button>
        <div class="state ok" id="fOk" hidden role="status"></div>
        <div class="state" id="fNo" hidden role="status"><b>В этом браузере нет билета на эту почту.</b> Проверь адрес или открой сайт в браузере, где был оформлен билет. Если билета ещё нет, <a class="link" href="concert.html">перейди к концерту</a>.</div>
      </form>
    </div>
    <img class="lookup-art" src="assets/img/fox-sleep.webp" width="245" height="250" alt="">
  </div>
</section>
'''
