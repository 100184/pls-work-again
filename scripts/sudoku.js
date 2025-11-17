let sudokuLevels = [];

async function loadSudokuLevels(){
    const res = await fetch('/api/sudoku');
    sudokuLevels = await res.json();
    renderLevelButtons();
}

async function saveProgress(levelIndex, progress){
    await fetch(`/api/sudoku/${levelIndex}`, {
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({progress})
    });
}

// Render levels
function renderLevelButtons(){
    const container = document.getElementById('levelContainer');
    container.innerHTML='';
    sudokuLevels.forEach((lvl,i)=>{
        const btn = document.createElement('button');
        btn.textContent=`Level ${i+1} (Difficulty: ${lvl.difficulty})`;
        btn.addEventListener('click', ()=>openLevel(i));
        container.appendChild(btn);
    });
}

// Open level
function openLevel(index){
    document.getElementById('levelContainer').classList.add('hidden');
    const board = document.getElementById('board');
    document.getElementById('sudokuBoard').classList.remove('hidden');
    board.innerHTML='...'; // Render sudoku board
}

loadSudokuLevels();
