const dateText = document.getElementById('dateText');
const timeText = document.getElementById('timeText');

const weekdays = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateClock() {
  const now = new Date();
  const dateLine = weekdays[now.getDay()] + ', ngày ' + now.getDate() + '/' + (now.getMonth() + 1) + '/' + now.getFullYear();
  const timeLine = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());

  dateText.textContent = dateLine;
  timeText.textContent = timeLine;
}

updateClock();
setInterval(updateClock, 1000);
