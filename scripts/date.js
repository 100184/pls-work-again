// --------------------
// Elementen
// --------------------
const addDateBtn = document.getElementById('addDateBtn');
const addDateModal = document.getElementById('addDateModal');
const closeAddModal = document.getElementById('closeAddModal');
const saveDateBtn = document.getElementById('saveDateBtn');

const dateGrid = document.getElementById('dateGrid');
const statusFilter = document.getElementById('statusFilter');

const detailModal = document.getElementById('detailModal');
const closeModal = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalImages = document.getElementById('modalImages');
const extraImagesContainer = document.getElementById('extraImagesContainer');
const doneCheckbox = document.getElementById('doneCheckbox');
const modalLinkContainer = document.getElementById('modalLinkContainer');
const extraImageInput = document.getElementById('extraImageInput');

const deleteDateBtn = document.createElement('button');
deleteDateBtn.textContent = 'Verwijder';
deleteDateBtn.style.cssText = `
    background-color:#ff4d4d; color:white; border:none; border-radius:25px;
    padding:10px 20px; margin-top:10px; cursor:pointer;
`;

let dateIdeas = [];
let currentDetailIndex = null;

// --------------------
// Lokaal opslaan en laden
// --------------------
function loadDates() {
    const data = localStorage.getItem('dateIdeas');
    dateIdeas = data ? JSON.parse(data) : [];
    renderDates();
}

function saveDates() {
    localStorage.setItem('dateIdeas', JSON.stringify(dateIdeas));
}

// --------------------
// Modals
// --------------------
addDateBtn.addEventListener('click', () => addDateModal.classList.remove('hidden'));
closeAddModal.addEventListener('click', () => addDateModal.classList.add('hidden'));
closeModal.addEventListener('click', () => detailModal.classList.add('hidden'));

saveDateBtn.addEventListener('click', () => {
    const title = document.getElementById('dateTitle').value.trim();
    const desc = document.getElementById('dateDesc').value.trim();
    const link = document.getElementById('dateLink').value.trim();
    const thumbFiles = Array.from(document.getElementById('dateThumb').files);

    if (!title || !desc) return;

    const images = thumbFiles.map(file => URL.createObjectURL(file));

    dateIdeas.push({ title, desc, link, images, done: false });
    saveDates();

    document.getElementById('dateTitle').value = '';
    document.getElementById('dateDesc').value = '';
    document.getElementById('dateLink').value = '';
    document.getElementById('dateThumb').value = '';

    addDateModal.classList.add('hidden');
    renderDates();
});

// Detail modal
function openDetail(index) {
    currentDetailIndex = index;
    const d = dateIdeas[index];

    modalTitle.textContent = d.title;
    modalDesc.textContent = d.desc;
    renderModalImages();

    if (d.link && d.link.trim() !== '') {
        modalLinkContainer.classList.remove('hidden');
        document.getElementById('modalLink').href = d.link;
    } else {
        modalLinkContainer.classList.add('hidden');
    }

    doneCheckbox.checked = d.done;

    if (!detailModal.querySelector('button')) {
        deleteDateBtn.addEventListener('click', deleteCurrentIdea);
        detailModal.querySelector('.modal-content').appendChild(deleteDateBtn);
    }

    detailModal.classList.remove('hidden');
}

// Checkbox done
doneCheckbox.addEventListener('change', () => {
    if (currentDetailIndex === null) return;
    dateIdeas[currentDetailIndex].done = doneCheckbox.checked;
    saveDates();
    renderDates();
});

// Extra afbeeldingen toevoegen
extraImageInput.addEventListener('change', (e) => {
    if (currentDetailIndex === null) return;
    Array.from(e.target.files).forEach(file => {
        dateIdeas[currentDetailIndex].images.push(URL.createObjectURL(file));
    });
    saveDates();
    renderModalImages();
    renderDates();
    extraImageInput.value = '';
});

// Render functies
function renderDates() {
    dateGrid.innerHTML = '';
    const filtered = dateIdeas.filter(d => {
        if (statusFilter.value === 'all') return true;
        if (statusFilter.value === 'done') return d.done;
        if (statusFilter.value === 'notdone') return !d.done;
    });

    filtered.forEach((d, index) => {
        const card = document.createElement('div');
        card.className = 'date-card';

        if (d.images.length) {
            const img = document.createElement('img');
            img.src = d.images[0];
            card.appendChild(img);
        }

        const title = document.createElement('h3');
        title.textContent = d.title;
        card.appendChild(title);

        const desc = document.createElement('p');
        desc.textContent = d.desc;
        card.appendChild(desc);

        card.addEventListener('click', () => openDetail(index));
        dateGrid.appendChild(card);
    });
}

function renderModalImages() {
    if (currentDetailIndex === null) return;
    const d = dateIdeas[currentDetailIndex];

    modalImages.innerHTML = '';
    extraImagesContainer.innerHTML = '';

    d.images.forEach((imgSrc, i) => {
        const img = document.createElement('img');
        img.src = imgSrc;
        if (i === 0) modalImages.appendChild(img);
        else extraImagesContainer.appendChild(img);
    });
}

// Delete
function deleteCurrentIdea() {
    if (currentDetailIndex === null) return;
    if (!confirm('Weet je zeker dat je dit date idee wilt verwijderen?')) return;

    dateIdeas.splice(currentDetailIndex, 1);
    currentDetailIndex = null;
    saveDates();
    detailModal.classList.add('hidden');
    renderDates();
}

statusFilter.addEventListener('change', renderDates);

// --------------------
// Initialisatie
// --------------------
loadDates();
