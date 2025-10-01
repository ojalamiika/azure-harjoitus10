function calculateVAT() {
  const amount = parseFloat(document.getElementById("amount").value);
  const vatRate = 25.5 / 100;
  const vat = amount * vatRate;
  const total = amount + vat;

  document.getElementById("vat").textContent = "VAT: " + vat.toFixed(2);
  document.getElementById("total").textContent = "Total: " + total.toFixed(2);
}