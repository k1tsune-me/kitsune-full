FILE = "buy.html"
TITLE = "Покупка билета — первый концерт k1tsune"
DESC = "Купить билет на первый концерт k1tsune 29 мая 2027. 1000 ₽, до 4 билетов в заказе, без регистрации."
SCRIPTS = ("assets/site.js", "assets/buy.js")

BODY = f'''
<div class="wrap page-head" style="padding-bottom:16px">
  <div class="crumb"><a href="index.html">Главная</a> / <a href="concert.html">Концерт</a> / <span>Покупка</span></div>
  <div class="invite" id="invite" role="status"><span id="inviteText"></span></div>
  <ol class="steps" aria-label="Шаги покупки"><li aria-current="step">1. Билеты и данные</li><li>2. Оплата</li><li>3. Твой билет</li></ol>
  <h1>Билеты на первый концерт k1tsune</h1>
  <p class="muted" style="margin:0">29 мая 2027 · сбор в 18:30, начало в 19:00 · Москва · 16+</p>
  <p class="small" style="margin:8px 0 0">Билет — 1 000 ₽ без сборов. После покупки увидишь адрес и сможешь нарисовать свой билет. <a class="link" href="concert.html">Подробнее о концерте</a></p>
</div>

<section style="padding-top:12px">
  <div class="wrap two">
    <form class="form paper" id="buyForm" novalidate>
      <div class="timer" id="timer" aria-live="off">время оформления <b id="timerVal">10:00</b></div>
      <div class="state err" id="expired" hidden><b>Время оформления вышло.</b> Твои данные сохранились — просто начни заново. <button type="button" class="mini" id="restart" style="margin-top:8px">Начать заново</button></div>

      <div class="field">
        <span class="lbl" id="qtyLbl">Сколько билетов</span>
        <div class="stepper" role="group" aria-labelledby="qtyLbl">
          <button type="button" id="qMinus" aria-label="Меньше">−</button>
          <output id="qty" aria-live="polite">1</output>
          <button type="button" id="qPlus" aria-label="Больше">+</button>
        </div>
        <p class="hint">1000 ₽ за билет, до 4 билетов в одном заказе.</p>
      </div>


      <div class="field">
        <label for="name">Как тебя зовут</label>
        <input id="name" name="name" autocomplete="given-name" maxlength="40" required>
        <p class="err" id="nameErr"></p>
      </div>
      <div class="field">
        <label for="email">Почта для билета</label>
        <input id="email" name="email" type="email" autocomplete="email" inputmode="email" required>
        <p class="hint">По этой почте можно найти билет в этом браузере. Для проверки подойдёт вымышленный адрес.</p>
        <p class="err" id="emailErr"></p>
      </div>
      <div class="state err" id="payErr" hidden role="alert"><span id="payMessage"></span> <a class="link" href="concert.html">К странице концерта</a></div>
      <p class="proto">Это прототип: настоящая оплата не подключена, деньги не списываются. В рабочей версии здесь будет виджет билетного оператора.</p>
    </form>

    <aside class="summary" aria-label="Итого">
      <h3 style="font-size:20px">Твой заказ</h3>
      <dl>
        <dt>Билеты</dt><dd id="sQty">1 × 1000 ₽</dd>
        <dt>Сборы</dt><dd>0 ₽</dd>
        <dt class="total">Итого</dt><dd class="total" id="sTotal">1000 ₽</dd>
      </dl>
      <button type="submit" form="buyForm" class="btn pink" id="payBtn" style="width:100%">Оплатить 1000 ₽</button>
      <p class="small muted" style="margin:12px 0 0">После оплаты сразу откроется билет с адресом. <a class="link" href="concert.html#refund">Правила возврата</a></p>
    </aside>
  </div>
</section>
'''
