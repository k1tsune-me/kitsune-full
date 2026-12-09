FILE = "design.html"
TITLE = "Создай свой дизайн билета — k1tsune"
DESC = "Нарисуй свой билет на первый концерт k1tsune: страничка из блокнота, стикеры с лисой, цветные карандаши и своя надпись."
SCRIPTS = ("assets/site.js", "assets/design.js")

BODY = f'''
<div class="dz">
  <div class="dz-head">
    <div class="crumb"><a href="index.html">Главная</a> / <a href="ticket.html" id="backTicket">Билет</a> / <span>Дизайн билета</span></div>
    <h1 class="amore">Свой билет</h1>
    <p class="dz-lead">Клей стикеры, рисуй карандашами, подписывай. Дата и код — на полях справа, их рисунок не закроет.</p>
    <div class="dz-act">
      <button type="button" class="btn pink" id="save">Сохранить билет</button>
      <button type="button" class="btn ghost" id="dl">Скачать</button>
      <button type="button" class="btn lilac" id="wall">Опубликовать на стену билетов в дневнике</button>
    </div>
  </div>
  <div class="state" id="noTicket" hidden>Билета в этом браузере пока нет — рисовать можно, но сохранить билет получится после покупки. <a class="link" href="buy.html">Купить билет</a></div>

  <div class="dz-stage-wrap">
    <p class="rotate-hint">Для рисунка с мелкими деталями поверни телефон набок.</p>
    <div class="ticket-viewport"><div class="stage" id="stage"><canvas id="cv" width="1500" height="700" aria-label="Билет, который можно нарисовать"></canvas></div></div>
    <div class="dz-sel" id="sel" role="group" aria-label="Выбранный элемент">
      <button type="button" data-act="up" disabled aria-label="Крупнее">＋</button>
      <button type="button" data-act="down" disabled aria-label="Мельче">－</button>
      <button type="button" data-act="rot" disabled aria-label="Повернуть">↻</button>
      <button type="button" data-act="del" disabled aria-label="Удалить">✕</button>
    </div>
  </div>

  <div class="dz-tools">
    <div class="dz-g">
      <div class="seg2" id="mode" role="group" aria-label="Инструмент"><button type="button" data-m="move" aria-pressed="true">Двигать</button><button type="button" data-m="pen" aria-pressed="false">Карандаш</button></div>
      <div class="sw round" id="cols" aria-label="Цвет карандаша"></div>
    </div>
    <div class="dz-g">
      <div class="seg2" id="papers" role="group" aria-label="Бумага"></div>
      <div class="sw" id="bgs" aria-label="Цвет листка"></div>
    </div>
    <div class="dz-g dz-stk">
      <div class="stk" id="stk" aria-label="Стикеры"></div>
    </div>
    <div class="dz-g">
      <form class="txt" id="txtForm"><input id="txtIn" maxlength="24" placeholder="своя надпись" aria-label="Своя надпись" autocomplete="off"><button class="mini" type="submit">Добавить</button></form>
      <div class="row-btns"><button type="button" id="undo">Отменить</button><button type="button" id="clear">Очистить</button></div>
    </div>
  </div>
  <div class="state ok" id="done" hidden role="status"></div>
</div>
'''
