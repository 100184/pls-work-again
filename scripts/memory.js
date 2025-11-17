// --------------------
// Elementen
// --------------------
const addMemoryBtn = document.getElementById('addMemoryBtn');
const memoryGrid = document.getElementById('memoryGrid');
const dateFilter = document.getElementById('dateFilter');
const typeFilter = document.getElementById('typeFilter');

const addMemoryModal = document.getElementById('addMemoryModal');
const closeAddMemory = document.getElementById('closeAddMemory');
const saveMemoryBtn = document.getElementById('saveMemoryBtn');
const memoryTitle = document.getElementById('memoryTitle');
const memoryDesc = document.getElementById('memoryDesc');
const memoryDate = document.getElementById('memoryDate');
const memoryFile = document.getElementById('memoryFile');

const detailModal = document.getElementById('detailModal');
const closeDetailModal = document.getElementById('closeDetailModal');
const detailTitle = document.getElementById('detailTitle');
const detailDesc = document.getElementById('detailDesc');
const detailDate = document.getElementById('detailDate');
const detailMedia = document.getElementById('detailMedia');
const extraMediaInput = document.getElementById('extraMediaInput');

const deleteAlbumBtn = document.createElement('button');
deleteAlbumBtn.textContent = 'Verwijder album';
deleteAlbumBtn.style.cssText = `
    background-color: #ff4d4d;
    color: white;
    border: none;
    border-radius: 25px;
    padding: 10px 20px;
    margin-top: 10px;
    cursor: pointer;
`;



let memories = [];
let currentDetailIndex = null;

// --------------------
// Lokaal opslaan en laden
// --------------------
function loadMemories() {
    const data = localStorage.getItem('memories');
    memories = data ? JSON.parse(data) : [];
    renderMemories();
}

function saveMemories() {
    localStorage.setItem('memories', JSON.stringify(memories));
}

// --------------------
// Modals
// --------------------
addMemoryBtn.addEventListener('click', () => addMemoryModal.classList.remove('hidden'));
closeAddMemory.addEventListener('click', () => addMemoryModal.classList.add('hidden'));
closeDetailModal.addEventListener('click', () => detailModal.classList.add('hidden'));

saveMemoryBtn.addEventListener('click', () => {
    const title = memoryTitle.value.trim();
    const desc = memoryDesc.value.trim();
    const date = memoryDate.value || new Date().toISOString().split('T')[0];
    const files = Array.from(memoryFile.files);

    if(!title || !desc || !files.length) return;

    const mediaArray = files.map(f => ({
        url: URL.createObjectURL(f),
        type: f.type.startsWith('image') ? 'image' : 'video'
    }));

    memories.push({ title, desc, date, media: mediaArray });
    saveMemories();

    resetAddMemoryForm();
    addMemoryModal.classList.add('hidden');
    renderMemories();
});

// Extra media toevoegen
extraMediaInput.addEventListener('change', (e) => {
    if(currentDetailIndex === null) return;

    const files = Array.from(e.target.files);
    files.forEach(f => {
        memories[currentDetailIndex].media.push({
            url: URL.createObjectURL(f),
            type: f.type.startsWith('image') ? 'image' : 'video'
        });
    });

    saveMemories();
    renderDetailMedia(currentDetailIndex);
    renderMemories();
    extraMediaInput.value = '';
});

// Detail Modal
function openDetail(index) {
    currentDetailIndex = index;
    const album = memories[index];

    detailTitle.textContent = album.title;
    detailDesc.textContent = album.desc;
    detailDate.textContent = 'Datum: ' + album.date;

    renderDetailMedia(index);

    if(!detailMedia.parentElement.contains(deleteAlbumBtn)){
        detailMedia.parentElement.appendChild(deleteAlbumBtn);
    }

    detailModal.classList.remove('hidden');
}

deleteAlbumBtn.addEventListener('click', () => {
    if(currentDetailIndex === null) return;
    if(!confirm('Weet je zeker dat je dit album wilt verwijderen?')) return;

    memories.splice(currentDetailIndex, 1);
    saveMemories();
    detailModal.classList.add('hidden');
    currentDetailIndex = null;
    renderMemories();
});

// --------------------
// Render functies
// --------------------
function renderMemories() {
    memoryGrid.innerHTML = '';
    const filtered = memories.filter(m => {
        const matchDate = !dateFilter.value || m.date === dateFilter.value;
        const matchType = !typeFilter.value || m.media.some(media => media.type === typeFilter.value);
        return matchDate && matchType;
    });

    filtered.forEach((m, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';

        if(m.media.length){
            const mediaEl = createMediaElement(m.media[0]);
            card.appendChild(mediaEl);
        }

        const titleEl = document.createElement('h3');
        titleEl.textContent = m.title;
        const descEl = document.createElement('p');
        descEl.textContent = m.desc;

        card.append(titleEl, descEl);
        card.addEventListener('click', () => openDetail(index));
        memoryGrid.appendChild(card);
    });
}

function renderDetailMedia(index) {
    const album = memories[index];
    detailMedia.innerHTML = '';

    album.media.forEach((media, i) => {
        const mediaEl = createMediaElement(media);
        const container = document.createElement('div');
        container.className = 'detail-media-container';
        container.appendChild(mediaEl);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-media-btn';
        deleteBtn.textContent = '×';
        deleteBtn.addEventListener('click', e => {
            e.stopPropagation();
            if(confirm('Weet je zeker dat je deze media wilt verwijderen?')) {
                album.media.splice(i, 1);
                saveMemories();
                renderDetailMedia(currentDetailIndex);
                renderMemories();
            }
        });

        container.appendChild(deleteBtn);
        detailMedia.appendChild(container);
    });
}

function createMediaElement(media) {
    const el = document.createElement(media.type === 'image' ? 'img' : 'video');
    el.src = media.url;
    if(media.type === 'video') el.controls = true;
    return el;
}

function resetAddMemoryForm() {
    memoryTitle.value = '';
    memoryDesc.value = '';
    memoryDate.value = '';
    memoryFile.value = '';
}

// --------------------
// Filters
// --------------------
dateFilter.addEventListener('input', renderMemories);
typeFilter.addEventListener('change', renderMemories);

// --------------------
// Initialisatie
// --------------------
loadMemories();
