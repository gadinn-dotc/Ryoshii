const display = document.getElementById('display');

function appendValue(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = '';
}

function calculate() {
  try {
    const result = eval(display.value);

    // Cek hasil agar tidak tampil Infinity, -Infinity, atau NaN
    if (!isFinite(result) || isNaN(result)) {
      display.value = 'Error';
    } else {
      display.value = result;
    }
  } catch {
    display.value = 'Error';
  }
}
