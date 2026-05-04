const costInput = document.getElementById('cost');
const priceInput = document.getElementById('price');
const vatVal = document.getElementById('vatVal');
const marginVal = document.getElementById('marginVal');
const fcVal = document.getElementById('fcVal');

function calculate() {
    const cost = parseFloat(costInput.value) || 0;
    const price = parseFloat(priceInput.value) || 0;

    // Logika z dokumentu sekcja 7.3
    const vat = price * 0.08;
    const margin = price - cost;
    const foodCost = price > 0 ? (cost / price) * 100 : 0;

    vatVal.innerText = vat.toFixed(2) + ' zł';
    marginVal.innerText = margin.toFixed(2) + ' zł';
    fcVal.innerText = foodCost.toFixed(1) + '%';

    // Kolorowanie Food Costu (Alert jeśli > 30%)
    const fcContainer = fcVal.parentElement;
    if (foodCost > 30) {
        fcContainer.style.background = '#dc3545';
    } else {
        fcContainer.style.background = '#C65911';
    }
}

costInput.addEventListener('input', calculate);
priceInput.addEventListener('input', calculate);
window.onload = calculate;
