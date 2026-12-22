const daySel = document.getElementById('day');
const monthSel = document.getElementById('month');
const yearSel = document.getElementById('year');
const calendar = document.getElementById('calendar');
const printBtn = document.getElementById('printBtn');

const now = new Date();

for (let d = 1; d <= 31; d++) {
  daySel.add(new Option(d, d));
}
for (let m = 1; m <= 12; m++) {
  monthSel.add(new Option('Tháng ' + m, m));
}
for (let y = 1900; y <= 2100; y++) {
  yearSel.add(new Option(y, y));
}

daySel.value = now.getDate();
monthSel.value = now.getMonth() + 1;
yearSel.value = now.getFullYear();

function renderCalendar() {
  const day = Number(daySel.value);
  const month = Number(monthSel.value);
  const year = Number(yearSel.value);

  const daysInMonth = new Date(year, month, 0).getDate();
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7;

  let html = '<h2>Lịch tháng ' + month + ' năm ' + year + '</h2>';
  html += '<table><thead><tr>';
  ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach(function (d) {
    html += '<th>' + d + '</th>';
  });
  html += '</tr></thead><tbody><tr>';

  for (let i = 0; i < offset; i++) {
    html += '<td></td>';
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cls = d === day ? ' class="day selected"' : ' class="day"';
    html += '<td' + cls + '>' + d + '</td>';
    if ((offset + d) % 7 === 0) {
      html += '</tr><tr>';
    }
  }
  html += '</tr></tbody></table>';
  html += '<p class="note">Ngày đã chọn: <strong>' + day + '/' + month + '/' + year + '</strong></p>';

  calendar.innerHTML = html;
  printBtn.hidden = false;
}

document.getElementById('picker').addEventListener('submit', function (e) {
  e.preventDefault();
  renderCalendar();
});

printBtn.addEventListener('click', function () {
  window.print();
});

renderCalendar();
