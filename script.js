// 1. Navigasi SPA + Reset Animasi Transisi Tulisan Bertahap
const navTabs = document.querySelectorAll('.nav-tab');
const pageViews = document.querySelectorAll('.page-view');
const switchButtons = document.querySelectorAll('.switch-page-btn, .logo');

function switchPage(pageName) {
    pageViews.forEach(view => {
        view.classList.remove('active');
        if (view.id === `page-${pageName}`) {
            void view.offsetWidth;
            view.classList.add('active');
        }
    });

    navTabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.page === pageName);
    });
}

navTabs.forEach(tab => {
    tab.addEventListener('click', () => switchPage(tab.dataset.page));
});

switchButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.dataset.page) switchPage(btn.dataset.page);
    });
});

// 2. Efek Cahaya Spotlight Kursor (GPU Accelerated) & 3D Tilt Card
const cursorGlow = document.getElementById('cursor-glow');
if (cursorGlow) {
    window.addEventListener('mousemove', (e) => {
        cursorGlow.style.transform = `translate3d(${e.clientX - 230}px, ${e.clientY - 230}px, 0)`;
    }, { passive: true });
}

document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
    });
});

// 3. Efek Ketik Otomatis
const roles = [
    "Pemrograman Web Dasar",
    "Struktur Data & Java",
    "Basis Data MySQL",
    "Pengolahan Data Python"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typing-text');

function typeEffect() {
    if (!typingElement) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentRole.length) {
        speed = 1800;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// 4. Simulasi Fisika Lanyard + Hologram Tilt Dinamis
const canvas = document.getElementById('lanyard-canvas');
const idCard = document.getElementById('id-card');
const holoSheen = document.querySelector('.card-holo-sheen');

if (canvas && idCard) {
    const ctx = canvas.getContext('2d');
    let anchorX = window.innerWidth * 0.90;
    const anchorY = 0;
    const restLength = 128;
    const maxPull = 260;

    function resizeLanyardCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        anchorX = window.innerWidth * 0.90;
    }
    resizeLanyardCanvas();
    window.addEventListener('resize', resizeLanyardCanvas);

    let posX = anchorX;
    let posY = restLength;
    let velX = 15;
    let velY = 0;

    let isDragging = false;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    const stiffness = 0.09;
    const damping = 0.88;
    const gravity = 1.2;

    idCard.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isDragging = true;
        dragOffsetX = e.clientX - posX;
        dragOffsetY = e.clientY - posY;
        velX = 0;
        velY = 0;
        document.body.style.userSelect = 'none';
        window.getSelection()?.removeAllRanges();
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        let targetX = e.clientX - dragOffsetX;
        let targetY = Math.max(55, e.clientY - dragOffsetY);

        let dx = targetX - anchorX;
        let dy = targetY - anchorY;
        let dist = Math.hypot(dx, dy);

        if (dist > maxPull) {
            targetX = anchorX + (dx / dist) * maxPull;
            targetY = anchorY + (dy / dist) * maxPull;
        }

        posX = targetX;
        posY = targetY;
    }, { passive: true });

    window.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            document.body.style.userSelect = '';
        }
    });

    function updateLanyard() {
        if (!isDragging) {
            const forceX = -stiffness * (posX - anchorX);
            const forceY = -stiffness * (posY - restLength) + gravity;

            velX = (velX + forceX) * damping;
            velY = (velY + forceY) * damping;

            posX += velX;
            posY += velY;
        }

        const dx = posX - anchorX;
        const dy = posY - anchorY;
        const angle = Math.atan2(dx, dy) * -0.6;

        idCard.style.transform = `translate3d(${posX - 88}px, ${posY}px, 0) rotate(${angle}rad)`;

        if (holoSheen) {
            holoSheen.style.transform = `translateX(${dx * 0.25}px)`;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.quadraticCurveTo(anchorX + dx * 0.45, dy * 0.5, posX, posY);
        ctx.lineWidth = 11;
        ctx.strokeStyle = '#0f172a';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.quadraticCurveTo(anchorX + dx * 0.45, dy * 0.5, posX, posY);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#38bdf8';
        ctx.stroke();

        requestAnimationFrame(updateLanyard);
    }

    updateLanyard();
}

// 5. Pixel-Art Husky & Golden Puppy (Default OFF & Zero-CPU saat OFF)
const petCanvas = document.getElementById('pet-canvas');
const petToggle = document.getElementById('pet-toggle');
let petsEnabled = false;
let petAnimId = null;

if (petCanvas) {
    petCanvas.style.display = 'none';
}

if (petToggle && petCanvas) {
    petToggle.addEventListener('click', () => {
        petsEnabled = !petsEnabled;
        petToggle.textContent = petsEnabled ? '🐾 Pet: ON' : '🐾 Pet: OFF';
        petCanvas.style.display = petsEnabled ? 'block' : 'none';

        if (petsEnabled) {
            updateAllPets();
        } else {
            cancelAnimationFrame(petAnimId);
            if (document.body.style.cursor === 'grab') {
                document.body.style.cursor = 'default';
            }
        }
    });
}

if (petCanvas) {
    const pCtx = petCanvas.getContext('2d');

    function resizePetCanvas() {
        petCanvas.width = window.innerWidth;
        petCanvas.height = window.innerHeight;
    }
    resizePetCanvas();
    window.addEventListener('resize', resizePetCanvas);

    const huskyPalette = {
        'K': '#090d16',
        'D': '#334155',
        'M': '#64748b',
        'W': '#f8fafc',
        'E': '#38bdf8',
        'P': '#fda4af'
    };

    const goldenPalette = {
        'K': '#451a03',
        'D': '#b45309',
        'M': '#f59e0b',
        'W': '#fef08a',
        'E': '#ffffff',
        'P': '#fb7185'
    };

    const huskyWalk1 = [
        "..............KK....KK..",
        ".............KDDK..KDDK.",
        ".............KDWKKKKWDK.",
        "............KDDDDDDDDDDK",
        "...........KDDDDDDDDDDDDK",
        "...........KDDWWKDDKWWDDK",
        ".KK........KWWWEKWWKEWWWK",
        "KWWK.......KWWWWKWWKWWWWK",
        "KDDK.......KWWWWWWWWWWWWK",
        "KDDDK.......KWWWPWWPWWWK.",
        ".KDDDKKKKKK..KWWWWWWWWK..",
        "..KDDDDDDDDKK.KWWWWWWK...",
        "..KDDDDDDDDDDKWWWWWWK....",
        "...KDDDDDDDDWWWWWWWWK....",
        "....KDDDDDDDWWWWWWWWK....",
        ".....KWWWK......KWWWK....",
        ".....KWWK........KWWK....",
        "....KWWK........KWWK.....",
        ".........................",
        "........................."
    ];

    const huskyWalk2 = [
        "..............KK....KK..",
        ".............KDDK..KDDK.",
        ".............KDWKKKKWDK.",
        "............KDDDDDDDDDDK",
        "...........KDDDDDDDDDDDDK",
        "...........KDDWWKDDKWWDDK",
        "KK.........KWWWEKWWKEWWWK",
        "WWK........KWWWWKWWKWWWWK",
        "KDDK.......KWWWWWWWWWWWWK",
        "KDDDK.......KWWWPWWPWWWK.",
        ".KDDDKKKKKK..KWWWWWWWWK..",
        "..KDDDDDDDDKK.KWWWWWWK...",
        "..KDDDDDDDDDDKWWWWWWK....",
        "...KDDDDDDDDWWWWWWWWK....",
        "....KDDDDDDDWWWWWWWWK....",
        "......KWWK......KWWK.....",
        ".....KWWK........KWWK....",
        ".........................",
        ".........................",
        "........................."
    ];

    const huskyGrabbed = [
        "..............KK....KK..",
        ".............KDDK..KDDK.",
        ".............KDWKKKKWDK.",
        "............KDDDDDDDDDDK",
        "...........KDDDDDDDDDDDDK",
        "...........KDDKDDDDDDKDDK",
        "KK.........KWWWDKWWKDWWWK",
        "WWK........KWWWWKWWKWWWWK",
        "KDDK.......KWWWWWWWWWWWWK",
        "KDDDK.......KWWWPWWPWWWK.",
        ".KDDDKKKKKK..KWWWWWWWWK..",
        "..KDDDDDDDDKK.KWWWWWWK...",
        "..KDDDDDDDDDDKWWWWWWK....",
        "...KDDDDDDDDWWWWWWWWK....",
        "....KDDDDDDDWWWWWWWWK....",
        "....KWWK..........KWWK...",
        "...KWWK............KWWK..",
        ".........................",
        ".........................",
        "........................."
    ];

    const goldenWalk1 = [
        ".............KKKKKKKK...",
        "............KWWWWWWWWK..",
        "...........KDDWWWWWWWWK.",
        "..........KDDDWWWWWWWWWK",
        ".........KDDDDWWWWWWWWWK",
        ".........KDDDDWKWKKWKWK.",
        ".KK......KDDDDWEWKKWEWK.",
        "KWWK.....KDDDDWWWWWWWWK.",
        "KMMK.....KDDDDWWWWWWWWK.",
        "KMMMK.....KDDDWWPWWPWWK.",
        ".KMMMKKKKKK.KKWWWWWWWWK.",
        "..KMMMMMMMMK..KWWWWWWK..",
        "..KMMMMMMMMMMKWWWWWWK...",
        "...KMMMMMMMMWWWWWWWWK...",
        "....KMMMMMMMWWWWWWWWK...",
        ".....KWWWK......KWWWK...",
        ".....KWWK........KWWK...",
        "....KWWK........KWWK....",
        "........................",
        "........................"
    ];

    const goldenWalk2 = [
        ".............KKKKKKKK...",
        "............KWWWWWWWWK..",
        "...........KDDWWWWWWWWK.",
        "..........KDDDWWWWWWWWWK",
        ".........KDDDDWWWWWWWWWK",
        ".........KDDDDWKWKKWKWK.",
        "KK.......KDDDDWEWKKWEWK.",
        "WWK......KDDDDWWWWWWWWK.",
        "KMMK.....KDDDDWWWWWWWWK.",
        "KMMMK.....KDDDWWPWWPWWK.",
        ".KMMMKKKKKK.KKWWWWWWWWK.",
        "..KMMMMMMMMK..KWWWWWWK..",
        "..KMMMMMMMMMMKWWWWWWK...",
        "...KMMMMMMMMWWWWWWWWK...",
        "....KMMMMMMMWWWWWWWWK...",
        "......KWWK......KWWK....",
        ".....KWWK........KWWK...",
        "........................",
        "........................",
        "........................"
    ];

    const goldenGrabbed = [
        ".............KKKKKKKK...",
        "............KWWWWWWWWK..",
        "...........KDDWWWWWWWWK.",
        "..........KDDDWWWWWWWWWK",
        ".........KDDDDWWWWWWWWWK",
        ".........KDDDDKWWKKWWKK.",
        "KK.......KDDDDWKWKKWKWK.",
        "WWK......KDDDDWWWWWWWWK.",
        "KMMK.....KDDDDWWWWWWWWK.",
        "KMMMK.....KDDDWWPWWPWWK.",
        ".KMMMKKKKKK.KKWWWWWWWWK.",
        "..KMMMMMMMMK..KWWWWWWK..",
        "..KMMMMMMMMMMKWWWWWWK...",
        "...KMMMMMMMMWWWWWWWWK...",
        "....KMMMMMMMWWWWWWWWK...",
        "....KWWK..........KWWK..",
        "...KWWK............KWWK.",
        "........................",
        "........................",
        "........................"
    ];

    const pixelSize = 3.0;
    const spriteW = 24 * pixelSize;
    const spriteH = 20 * pixelSize;

    const pets = [
        {
            palette: huskyPalette,
            sprites: { w1: huskyWalk1, w2: huskyWalk2, grab: huskyGrabbed },
            isGolden: false,
            x: 110,
            y: window.innerHeight - spriteH - 2,
            vx: 1.1,
            vy: 0,
            speed: 1.05,
            isGrabbed: false,
            frameTimer: 0,
            currentFrame: 0,
            dir: 1
        },
        {
            palette: goldenPalette,
            sprites: { w1: goldenWalk1, w2: goldenWalk2, grab: goldenGrabbed },
            isGolden: true,
            x: 215,
            y: window.innerHeight - spriteH - 2,
            vx: 1.25,
            vy: 0,
            speed: 1.2,
            isGrabbed: false,
            frameTimer: 5,
            currentFrame: 1,
            dir: 1
        }
    ];

    const goldParticles = [];

    function spawnGoldParticle(x, y, burst = false) {
        if (goldParticles.length > 26) return;
        goldParticles.push({
            x: x + (Math.random() - 0.5) * spriteW,
            y: y + (Math.random() - 0.5) * spriteH,
            vx: (Math.random() - 0.5) * (burst ? 3.2 : 1.0),
            vy: -Math.random() * (burst ? 2.8 : 1.3) - 0.3,
            size: Math.random() * 2.8 + 1.8,
            alpha: 1,
            decay: 0.025,
            isStar: Math.random() > 0.4
        });
    }

    function updateAndDrawParticles() {
        for (let i = goldParticles.length - 1; i >= 0; i--) {
            const p = goldParticles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                goldParticles.splice(i, 1);
                continue;
            }

            pCtx.globalAlpha = p.alpha;
            pCtx.fillStyle = p.isStar ? '#fef08a' : '#f59e0b';

            if (p.isStar) {
                const s = p.size;
                pCtx.fillRect(p.x - s, p.y - 1, s * 2 + 1, 2);
                pCtx.fillRect(p.x - 1, p.y - s, 2, s * 2 + 1);
            } else {
                pCtx.fillRect(p.x, p.y, p.size, p.size);
            }
        }
        pCtx.globalAlpha = 1;
    }

    window.addEventListener('mousemove', (e) => {
        if (!petsEnabled) return;
        let hoveringAny = false;

        pets.forEach((pet) => {
            const centerX = pet.x + spriteW / 2;
            const centerY = pet.y + spriteH / 2;
            const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);

            if (pet.isGrabbed) {
                pet.vx = (e.clientX - centerX) * 0.35;
                pet.vy = (e.clientY - centerY) * 0.35;
                pet.x = e.clientX - spriteW / 2;
                pet.y = e.clientY - spriteH / 2;
                hoveringAny = true;
            } else if (dist < 44) {
                hoveringAny = true;
            }
        });

        const anyGrabbed = pets.some(p => p.isGrabbed);
        if (anyGrabbed) {
            document.body.style.cursor = 'grabbing';
        } else if (hoveringAny) {
            document.body.style.cursor = 'grab';
        } else if (document.body.style.cursor === 'grab') {
            document.body.style.cursor = 'default';
        }
    }, { passive: true });

    window.addEventListener('mousedown', (e) => {
        if (!petsEnabled) return;
        for (let i = pets.length - 1; i >= 0; i--) {
            const pet = pets[i];
            const centerX = pet.x + spriteW / 2;
            const centerY = pet.y + spriteH / 2;
            const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);

            if (dist < 44) {
                e.preventDefault();
                pet.isGrabbed = true;
                pet.vx = 0;
                pet.vy = 0;
                document.body.style.userSelect = 'none';
                window.getSelection()?.removeAllRanges();

                if (pet.isGolden) {
                    for (let k = 0; k < 10; k++) {
                        spawnGoldParticle(centerX, centerY, true);
                    }
                }
                break;
            }
        }
    });

    window.addEventListener('mouseup', () => {
        const wasGrabbed = pets.some(p => p.isGrabbed);
        if (wasGrabbed) {
            pets.forEach(p => p.isGrabbed = false);
            document.body.style.cursor = 'default';
            document.body.style.userSelect = '';
        }
    });

    function renderPixelSprite(sprite, palette, flipX) {
        pCtx.save();
        if (flipX) {
            pCtx.scale(-1, 1);
            pCtx.translate(-spriteW, 0);
        }

        for (let r = 0; r < sprite.length; r++) {
            for (let c = 0; c < sprite[r].length; c++) {
                const char = sprite[r][c];
                if (palette[char]) {
                    pCtx.fillStyle = palette[char];
                    pCtx.fillRect(
                        Math.floor(c * pixelSize),
                        Math.floor(r * pixelSize),
                        Math.ceil(pixelSize),
                        Math.ceil(pixelSize)
                    );
                }
            }
        }
        pCtx.restore();
    }

    function updateAllPets() {
        if (!petsEnabled) return;

        pCtx.clearRect(0, 0, petCanvas.width, petCanvas.height);
        const floorY = petCanvas.height - spriteH - 2;

        pets.forEach((pet) => {
            if (!pet.isGrabbed) {
                if (pet.y < floorY) {
                    pet.vy += 0.65;
                    pet.x += pet.vx;
                    pet.y += pet.vy;

                    if (pet.y >= floorY) {
                        pet.y = floorY;
                        pet.vy = -pet.vy * 0.35;
                        if (Math.abs(pet.vy) < 1.5) pet.vy = 0;
                        pet.vx = pet.dir * pet.speed;
                    }
                } else {
                    pet.y = floorY;
                    pet.x += pet.dir * pet.speed;

                    if (pet.x > petCanvas.width - spriteW - 20) pet.dir = -1;
                    if (pet.x < 20) pet.dir = 1;
                }
            }

            pet.x = Math.max(10, Math.min(petCanvas.width - spriteW - 10, pet.x));

            if (pet.isGolden) {
                const spawnChance = pet.isGrabbed ? 0.5 : 0.16;
                if (Math.random() < spawnChance) {
                    spawnGoldParticle(pet.x + spriteW / 2, pet.y + spriteH / 2, pet.isGrabbed);
                }
            }

            pet.frameTimer++;
            const animSpeed = pet.isGrabbed ? 5 : 10;
            if (pet.frameTimer >= animSpeed) {
                pet.currentFrame = pet.currentFrame === 0 ? 1 : 0;
                pet.frameTimer = 0;
            }

            pCtx.save();
            pCtx.translate(pet.x + spriteW / 2, pet.y + spriteH / 2);

            const tilt = pet.isGrabbed ? Math.max(-0.45, Math.min(0.45, pet.vx * 0.04)) : 0;
            pCtx.rotate(tilt);
            pCtx.translate(-spriteW / 2, -spriteH / 2);

            let activeSprite;
            if (pet.isGrabbed) {
                activeSprite = pet.sprites.grab;
            } else {
                activeSprite = pet.currentFrame === 0 ? pet.sprites.w1 : pet.sprites.w2;
            }

            renderPixelSprite(activeSprite, pet.palette, pet.dir === -1);
            pCtx.restore();
        });

        updateAndDrawParticles();
        petAnimId = requestAnimationFrame(updateAllPets);
    }

    if (petsEnabled) updateAllPets();
}
// 6. Penyesuaian Link Email (Desktop vs HP)
const emailLink = document.getElementById('email-link');
if (emailLink) {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) {
        emailLink.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=rasengrow@gmail.com&su=Halo%20Rasendrya';
        emailLink.target = '_blank';
        emailLink.rel = 'noopener noreferrer';
    }
}
// 7. Pop-up Modal Sertifikat
function openCertModal(imgSrc, title) {
    const modal = document.getElementById('cert-modal');
    const modalImg = document.getElementById('cert-modal-img');
    const modalTitle = document.getElementById('cert-modal-title');
    if (!modal || !modalImg) return;

    modalImg.src = imgSrc;
    modalTitle.textContent = title;
    modal.classList.add('active');
}

function closeCertModal(e) {
    const modal = document.getElementById('cert-modal');
    if (!modal) return;
    if (!e || e.target === modal || e.target.classList.contains('cert-close-btn')) {
        modal.classList.remove('active');
    }
}