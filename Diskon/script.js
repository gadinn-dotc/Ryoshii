function parseRupiahInput(value) {
  if (typeof value !== "string") value = String(value);
  const cleaned = value.replace(/[.\s,]/g, '');
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) return NaN;
  return parseFloat(cleaned);
}

function hitungDiskon() {
  const hargaInput = document.getElementById("harga").value;
  const diskonInput = document.getElementById("diskon").value;

  const harga = parseRupiahInput(hargaInput);
  const diskon = parseFloat(diskonInput);

  const hasilEl = document.getElementById("hasil");

  if (isNaN(harga) || isNaN(diskon)) {
    hasilEl.textContent = "Masukkan angka yang valid!";
    return;
  }

  const hasil = harga - (harga * diskon / 100);

  const formatted = hasil.toLocaleString("id-ID", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  hasilEl.textContent = "Harga setelah diskon: Rp " + formatted;
}

function resetForm() {
  document.getElementById("harga").value = "";
  document.getElementById("diskon").value = "";
  document.getElementById("hasil").textContent = "Harga setelah diskon: ";
}
