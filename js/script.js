// 起きたい時刻から、布団に入る目安の時刻を計算する
const wake = document.getElementById('wake');
const hours = document.getElementById('hours');
const bedtime = document.getElementById('bedtime');
const FALL_ASLEEP_MIN = 15; // 寝つくまでの時間（分）

function updateBedtime() {
  if (!wake.value) {
    bedtime.textContent = '--:--';
    return;
  }
  const [h, m] = wake.value.split(':').map(Number);
  const day = 24 * 60;
  const total = (h * 60 + m - Number(hours.value) * 60 - FALL_ASLEEP_MIN + day) % day;
  const pad = (n) => String(n).padStart(2, '0');
  bedtime.textContent = `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

// 計算欄があるページ（トップ）だけで動かす
if (wake) {
  wake.addEventListener('input', updateBedtime);
  hours.addEventListener('change', updateBedtime);
  updateBedtime();
}
