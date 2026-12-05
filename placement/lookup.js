'use strict';
const form = document.getElementById('seat-form');
const input = document.getElementById('seat-code');
const message = document.getElementById('message');
const result = document.getElementById('result');
const title = document.getElementById('table-title');
const seat = document.getElementById('seat-title');
const map = document.getElementById('hall');
const model = window.SaintEloiSeatCode;
const slots = [];
for (let row = 1; row <= 5; row += 1) {
  for (let column = 1; column <= 5; column += 1) {
    const item = document.createElement('span');
    item.style.gridColumn = column <= 3 ? column : column + 1;
    item.style.gridRow = row;
    const placement = model.lookup(String(column) + row + '1');
    if (placement) {
      item.textContent = placement.table;
      item.className = 'table';
      slots.push({ item, row, column });
    } else {
      item.setAttribute('aria-hidden', 'true');
    }
    map.appendChild(item);
  }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const placement = model.lookup(input.value);
  if (!placement) {
    message.textContent = input.value.trim()
      ? 'Ce code ne correspond pas à une place. Vérifie auprès de l’accueil.'
      : 'Saisis le code à 3 chiffres donné à l’accueil.';
    input.setAttribute('aria-invalid', 'true');
    result.hidden = true;
    input.focus();
    return;
  }
  message.textContent = '';
  input.removeAttribute('aria-invalid');
  title.textContent = placement.table;
  seat.textContent = 'Place ' + placement.seat;
  slots.forEach(({ item, row, column }) => {
    const current = placement.row === row && placement.column === column;
    item.classList.toggle('selected', current);
    if (current) item.setAttribute('aria-current', 'location');
    else item.removeAttribute('aria-current');
  });
  result.hidden = false;
  title.focus();
});
