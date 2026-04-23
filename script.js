const ARCHIVE_DATA = [
    {
        id: 'ayb-2001',
        title: 'Zero Wing / All Your Base',
        year: 2001,
        type: 'Flash Animation',
        lowRes: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBD...[compressed]',
        fact: 'Originally a localized intro for the Mega Drive port of Zero Wing.'
    },
    {
        id: 'badger-2003',
        title: 'Badgers',
        year: 2003,
        type: 'GIF/Flash',
        lowRes: 'data:image/gif;base64,...',
        fact: 'Created by Jonti Picking, it defined early repetitive humor.'
    },
    {
        id: 'numa-2004',
        title: 'Numa Numa',
        year: 2004,
        type: 'Webcam Video',
        lowRes: 'data:image/jpeg;base64,...',
        fact: 'Gary Brolsma became one of the first viral video stars.'
    }
];

const state = {
    isRestoring: false,
    currentArtifact: null,
    scanlinesActive: true,
    noiseLevel: 0.15
};

const UI = {
    grid: document.getElementById('artifact-grid'),
    modal: document.getElementById('restoration-lab'),
    slider: document.getElementById('restore-slider'),
    output: document.getElementById('render-view'),
    excavateBtn: document.getElementById('excavate-btn'),
    statusText: document.getElementById('status-readout'),
    crtOverlay: document.getElementById('crt-overlay')
};

function init() {
    renderArchive();
    setupEventListeners();
    bootSequence();
}

function bootSequence() {
    const lines = [
        "> INITIALIZING ARCHIVE_OS 1.0...",
        "> MOUNTING VIRTUAL DRIVE D:...",
        "> SCANNING FOR CORRUPTED .FLV FILES...",
        "> CONNECTION ESTABLISHED: 56KBPS",
        "> READY."
    ];
    
    let i = 0;
    const interval = setInterval(() => {
        UI.statusText.innerText = lines[i];
        i++;
        if (i === lines.length) clearInterval(interval);
    }, 400);
}

function renderArchive() {
    if (!UI.grid) return;
    UI.grid.innerHTML = ARCHIVE_DATA.map(item => `
        <div class="artifact-card" data-id="${item.id}">
            <div class="pixel-thumb" style="filter: blur(2px) contrast(1.2) brightness(0.8);"></div>
            <div class="card-meta">
                <span class="year">${item.year}</span>
                <span class="title">${item.title}</span>
            </div>
        </div>
    `).join('');
}

function setupEventListeners() {
    if (UI.grid) {
        UI.grid.addEventListener('click', (e) => {
            const card = e.target.closest('.artifact-card');
            if (card) openRestorationLab(card.dataset.id);
        });
    }

    if (UI.slider) {
        UI.slider.addEventListener('input', (e) => {
            const val = e.target.value;
            applyRestorationEffect(val);
        });
    }

    if (UI.excavateBtn) {
        UI.excavateBtn.addEventListener('click', excavateNewArtifact);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'c') toggleCRT();
    });
}

function openRestorationLab(id) {
    state.currentArtifact = ARCHIVE_DATA.find(a => a.id === id);
    UI.modal.classList.add('active');
    UI.slider.value = 0;
    applyRestorationEffect(0);
    
    UI.statusText.innerText = `> EXAMINING: ${state.currentArtifact.title}...`;
}

function applyRestorationEffect(value) {
    // Simulates "upscaling" by adjusting CSS filters based on slider
    const blur = (100 - value) / 10;
    const contrast = 1 + (value / 100);
    const pixelation = (100 - value) / 5;
    
    UI.output.style.filter = `blur(${blur}px) contrast(${contrast}) saturate(${contrast})`;
    
    if (value > 90) {
        UI.output.classList.add('hd-sharp');
        UI.statusText.innerText = "> RESTORATION COMPLETE. HIGH-DEF SIGNAL DETECTED.";
    } else {
        UI.output.classList.remove('hd-sharp');
        UI.statusText.innerText = `> RECONSTRUCTING DATA: ${value}%`;
    }
}

async function excavateNewArtifact() {
    UI.excavateBtn.disabled = true;
    UI.excavateBtn.innerText = "DIGGING...";
    
    const steps = ["PIERCING FIREWALL", "ACCESSING GEOCITIES CACHE", "DEFRAGGING SECTORS", "DOWNLOADING..."];
    
    for (const step of steps) {
        UI.statusText.innerText = `> ${step}`;
        await new Promise(r => setTimeout(r, 800));
    }

    UI.statusText.innerText = "> NEW ARTIFACT FOUND: 'Dancing_Baby.avi'";
    UI.excavateBtn.innerText = "EXCAVATE";
    UI.excavateBtn.disabled = false;
    
    triggerGlitchEffect();
}

function toggleCRT() {
    state.scanlinesActive = !state.scanlinesActive;
    UI.crtOverlay.style.display = state.scanlinesActive ? 'block' : 'none';
}

function triggerGlitchEffect() {
    document.body.classList.add('glitching');
    setTimeout(() => {
        document.body.classList.remove('glitching');
    }, 200);
}

function closeModal() {
    UI.modal.classList.remove('active');
    state.currentArtifact = null;
    UI.statusText.innerText = "> IDLE.";
}

// Simulated buffer delay for 2000s authenticity
window.addEventListener('load', () => {
    setTimeout(init, 500);
});

// Custom cursors and hover sounds
document.querySelectorAll('button, a').forEach(el => {
    el.addEventListener('mouseenter', () => {
        const hoverSound = new Audio('data:audio/wav;base64,UklGRl9vT1...[beep]');
        // hoverSound.play().catch(()=>{}); 
    });
});

console.log("PROJECT_RECOLLECT: SCRIPT LOADED. SYSTEM STABLE.");