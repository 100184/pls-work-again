// --------------------
// Elementen
// --------------------
const toineText = document.getElementById('toineText');
const alyssaText = document.getElementById('alyssaText');

// --------------------
// Lokaal opslaan en laden
// --------------------
function loadText() {
    const data = localStorage.getItem('texts');
    if (data) {
        const parsed = JSON.parse(data);
        toineText.value = parsed.toine || '';
        alyssaText.value = parsed.alyssa || '';
    } else {
        toineText.value = '';
        alyssaText.value = '';
    }
}

function saveText() {
    const payload = { toine: toineText.value, alyssa: alyssaText.value };
    localStorage.setItem('texts', JSON.stringify(payload));
}

// --------------------
// Event listeners
// --------------------
toineText.addEventListener('input', saveText);
alyssaText.addEventListener('input', saveText);

// --------------------
// Initialisatie
// --------------------
loadText();
