/* =====================================================
   AlgoMath - Mediathek & Player
   Audio-Podcasts, Videos, Infografiken, Mindmaps
   ===================================================== */

(function () {
    'use strict';

    let manifest = null;
    let currentAudio = null;
    const audioElement = new Audio();

    // =====================================================
    // Initialization
    // =====================================================

    async function initMediaPlayer() {
        await loadManifest();
        createMediaSection();
        addMediaNavLink();
        addMediaCard();
        setupAudioEvents();
    }

    async function loadManifest() {
        try {
            // Für lokale Dateien: manifest als JS-Objekt laden
            if (window.mediaManifest) {
                manifest = window.mediaManifest;
            } else {
                // Fallback: Versuche fetch (funktioniert auf Server)
                const response = await fetch('media/manifest.json');
                manifest = await response.json();
            }
            console.log('Media manifest loaded:', manifest);
        } catch (e) {
            console.warn('Could not load media manifest, using defaults');
            manifest = { audio: [], video: [], infographics: [], mindmaps: [] };
        }
    }

    // =====================================================
    // UI Creation
    // =====================================================

    function createMediaSection() {
        const main = document.querySelector('.main-content');
        if (!main || document.getElementById('mediathek')) return;

        const section = document.createElement('section');
        section.id = 'mediathek';
        section.className = 'section';
        section.innerHTML = `
            <div class="section-header">
                <button class="back-btn" data-section="dashboard">← Zurück</button>
                <h1>🎧 Mediathek</h1>
            </div>
            
            <div class="media-tabs">
                <button class="media-tab active" data-tab="audio">🎵 Audio</button>
                <button class="media-tab" data-tab="video">🎬 Videos</button>
                <button class="media-tab" data-tab="infographics">📊 Infografiken</button>
                <button class="media-tab" data-tab="mindmaps">🧠 Mindmaps</button>
            </div>

            <!-- Audio Player -->
            <div class="media-panel active" id="panel-audio">
                <div class="audio-player-container" id="audio-player">
                    <div class="player-info">
                        <div class="player-title" id="player-title">Wähle einen Podcast</div>
                        <div class="player-subtitle" id="player-subtitle">Klicke auf einen Eintrag unten</div>
                    </div>
                    <div class="player-progress">
                        <span class="time-current" id="time-current">0:00</span>
                        <input type="range" class="progress-bar" id="progress-bar" min="0" max="100" value="0">
                        <span class="time-total" id="time-total">0:00</span>
                    </div>
                    <div class="player-controls">
                        <button class="ctrl-btn" onclick="AlgoMath.MediaPlayer.seek(-30)">⏪ 30s</button>
                        <button class="ctrl-btn ctrl-play" id="btn-play" onclick="AlgoMath.MediaPlayer.togglePlay()">▶</button>
                        <button class="ctrl-btn" onclick="AlgoMath.MediaPlayer.seek(30)">30s ⏩</button>
                        <div class="volume-control">
                            <span>🔊</span>
                            <input type="range" id="volume-slider" min="0" max="100" value="80" onchange="AlgoMath.MediaPlayer.setVolume(this.value)">
                        </div>
                        <select id="speed-select" onchange="AlgoMath.MediaPlayer.setSpeed(this.value)">
                            <option value="1">1x</option>
                            <option value="1.25">1.25x</option>
                            <option value="1.5">1.5x</option>
                            <option value="2">2x</option>
                        </select>
                    </div>
                </div>
                <div class="audio-list" id="audio-list"></div>
            </div>

            <!-- Video Panel -->
            <div class="media-panel" id="panel-video">
                <div class="media-grid" id="video-grid"></div>
            </div>

            <!-- Infographics Panel -->
            <div class="media-panel" id="panel-infographics">
                <div class="media-grid" id="infographics-grid"></div>
            </div>

            <!-- Mindmaps Panel -->
            <div class="media-panel" id="panel-mindmaps">
                <div class="media-grid" id="mindmaps-grid"></div>
            </div>
        `;
        main.appendChild(section);

        // Event Listeners
        section.querySelector('.back-btn').addEventListener('click', () => navigateToSection('dashboard'));
        section.querySelectorAll('.media-tab').forEach(tab => {
            tab.addEventListener('click', () => switchTab(tab.dataset.tab));
        });

        renderAudioList();
        renderVideoGrid();
        renderInfographicsGrid();
        renderMindmapsGrid();
    }

    function switchTab(tabName) {
        document.querySelectorAll('.media-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.media-panel').forEach(p => p.classList.remove('active'));
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`panel-${tabName}`).classList.add('active');
    }

    // =====================================================
    // Audio Functions
    // =====================================================

    function renderAudioList() {
        const container = document.getElementById('audio-list');
        if (!container || !manifest) return;

        if (manifest.audio.length === 0) {
            container.innerHTML = `<div class="empty-state">📭 Noch keine Audio-Dateien vorhanden.<br>Lege MP3s in <code>media/audio/</code> ab.</div>`;
            return;
        }

        container.innerHTML = manifest.audio.map(item => `
            <div class="audio-item ${!item.file ? 'unavailable' : ''}" data-id="${item.id}" onclick="AlgoMath.MediaPlayer.playAudio('${item.id}')">
                <div class="audio-icon">🎧</div>
                <div class="audio-info">
                    <div class="audio-title">${item.title}</div>
                    <div class="audio-topics">${(item.tags || []).map(t => `<span class="topic-tag">${t}</span>`).join('')}</div>
                </div>
                <div class="audio-duration">${item.duration || '--:--'}</div>
            </div>
        `).join('');
    }

    function playAudio(id) {
        const item = manifest.audio.find(a => a.id === id);
        if (!item || !item.file) {
            showToast('Audio-Datei nicht verfügbar', 'warning');
            return;
        }

        currentAudio = item;
        audioElement.src = item.file;
        audioElement.play();

        document.getElementById('player-title').textContent = item.title;
        document.getElementById('player-subtitle').textContent = item.subtitle || '';
        document.getElementById('btn-play').textContent = '⏸';

        // Highlight active
        document.querySelectorAll('.audio-item').forEach(el => el.classList.remove('playing'));
        document.querySelector(`[data-id="${id}"]`)?.classList.add('playing');
    }

    function togglePlay() {
        if (audioElement.paused) {
            audioElement.play();
            document.getElementById('btn-play').textContent = '⏸';
        } else {
            audioElement.pause();
            document.getElementById('btn-play').textContent = '▶';
        }
    }

    function seek(seconds) {
        audioElement.currentTime = Math.max(0, audioElement.currentTime + seconds);
    }

    function setVolume(value) {
        audioElement.volume = value / 100;
    }

    function setSpeed(value) {
        audioElement.playbackRate = parseFloat(value);
    }

    function setupAudioEvents() {
        audioElement.addEventListener('timeupdate', () => {
            const current = audioElement.currentTime;
            const total = audioElement.duration || 0;
            document.getElementById('time-current').textContent = formatTime(current);
            document.getElementById('time-total').textContent = formatTime(total);
            document.getElementById('progress-bar').value = total ? (current / total) * 100 : 0;
        });

        audioElement.addEventListener('ended', () => {
            document.getElementById('btn-play').textContent = '▶';
            saveProgress();
        });

        document.getElementById('progress-bar')?.addEventListener('input', (e) => {
            const pct = e.target.value / 100;
            audioElement.currentTime = pct * audioElement.duration;
        });

        // Load saved progress
        loadProgress();
    }

    function formatTime(secs) {
        const m = Math.floor(secs / 60);
        const s = Math.floor(secs % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    }

    function saveProgress() {
        if (!currentAudio) return;
        const progress = JSON.parse(localStorage.getItem('media-progress') || '{}');
        progress[currentAudio.id] = audioElement.currentTime;
        localStorage.setItem('media-progress', JSON.stringify(progress));
    }

    function loadProgress() {
        // Auto-resume last played
        const progress = JSON.parse(localStorage.getItem('media-progress') || '{}');
        // Could implement auto-resume here
    }

    // =====================================================
    // Video, Infographics, Mindmaps (Image Grids)
    // =====================================================

    function renderVideoGrid() {
        const container = document.getElementById('video-grid');
        if (!container || !manifest) return;

        if (!manifest.video || manifest.video.length === 0) {
            container.innerHTML = `<div class="empty-state">📭 Noch keine Videos vorhanden.</div>`;
            return;
        }

        container.innerHTML = manifest.video.map(item => `
            <div class="video-card" onclick="AlgoMath.MediaPlayer.playVideo('${item.id}')">
                <div class="video-thumbnail">
                    <span class="play-icon">▶</span>
                </div>
                <div class="video-info">
                    <div class="video-title">${item.title}</div>
                    <div class="video-duration">${item.duration || ''}</div>
                    <div class="video-tags">${(item.tags || []).map(t => `<span class="topic-tag">${t}</span>`).join('')}</div>
                </div>
            </div>
        `).join('');
    }

    function playVideo(id) {
        const item = manifest.video.find(v => v.id === id);
        if (!item || !item.file) {
            showToast('Video nicht verfügbar', 'warning');
            return;
        }

        // Lightbox mit Video
        const overlay = document.createElement('div');
        overlay.className = 'image-lightbox video-lightbox';
        overlay.innerHTML = `
            <div class="lightbox-content video-content">
                <button class="lightbox-close" onclick="this.parentElement.parentElement.remove()">✕</button>
                <h3>${item.title}</h3>
                <video controls autoplay>
                    <source src="${item.file}" type="video/mp4">
                </video>
            </div>
        `;
        overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
        document.body.appendChild(overlay);
    }

    function renderInfographicsGrid() {
        const container = document.getElementById('infographics-grid');
        if (!container || !manifest) return;

        if (manifest.infographics.length === 0) {
            container.innerHTML = `<div class="empty-state">📭 Noch keine Infografiken.<br>Lege PNGs in <code>media/infographics/</code> ab.</div>`;
            return;
        }

        container.innerHTML = manifest.infographics.map(item => `
            <div class="media-card" onclick="AlgoMath.MediaPlayer.showImage('${item.file}', '${item.title}')">
                <img src="${item.file}" alt="${item.title}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2280%22>📊</text></svg>'">
                <div class="media-card-title">${item.title}</div>
            </div>
        `).join('');
    }

    function renderMindmapsGrid() {
        const container = document.getElementById('mindmaps-grid');
        if (!container || !manifest) return;

        if (manifest.mindmaps.length === 0) {
            container.innerHTML = `<div class="empty-state">📭 Noch keine Mindmaps.<br>Lege PNGs in <code>media/mindmaps/</code> ab.</div>`;
            return;
        }

        container.innerHTML = manifest.mindmaps.map(item => `
            <div class="media-card" onclick="AlgoMath.MediaPlayer.showImage('${item.file}', '${item.title}')">
                <img src="${item.file}" alt="${item.title}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2280%22>🧠</text></svg>'">
                <div class="media-card-title">${item.title}</div>
            </div>
        `).join('');
    }

    function showImage(src, title) {
        // Simple lightbox
        const overlay = document.createElement('div');
        overlay.className = 'image-lightbox';
        overlay.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close" onclick="this.parentElement.parentElement.remove()">✕</button>
                <h3>${title}</h3>
                <img src="${src}" alt="${title}">
            </div>
        `;
        overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
        document.body.appendChild(overlay);
    }

    // =====================================================
    // Navigation Integration
    // =====================================================

    function addMediaNavLink() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.querySelector('[data-section="mediathek"]')) {
            const link = document.createElement('a');
            link.href = '#';
            link.className = 'nav-link';
            link.dataset.section = 'mediathek';
            link.textContent = 'Mediathek';
            navLinks.insertBefore(link, navLinks.lastElementChild);
            link.addEventListener('click', (e) => { e.preventDefault(); navigateToSection('mediathek'); });
        }
    }

    function addMediaCard() {
        const container = document.querySelector('.cards-container');
        if (!container || document.querySelector('[data-topic="mediathek"]')) return;

        const card = document.createElement('div');
        card.className = 'topic-card';
        card.dataset.topic = 'mediathek';
        card.innerHTML = `
            <div class="card-icon" style="background: linear-gradient(135deg, #8b5cf6, #ec4899);">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 18V5l12-2v13"/>
                    <circle cx="6" cy="18" r="3"/>
                    <circle cx="18" cy="16" r="3"/>
                </svg>
            </div>
            <h3 class="card-title">Mediathek</h3>
            <p class="card-description">Audio-Podcasts & Lernvideos</p>
            <div class="card-topics">
                <span class="topic-tag">🎧 Audio</span>
                <span class="topic-tag">🧠 Mindmaps</span>
            </div>
        `;
        card.addEventListener('click', () => navigateToSection('mediathek'));
        container.insertBefore(card, container.lastElementChild);
    }

    // =====================================================
    // Export & Init
    // =====================================================

    document.addEventListener('DOMContentLoaded', initMediaPlayer);

    window.AlgoMath = window.AlgoMath || {};
    AlgoMath.MediaPlayer = {
        playAudio,
        togglePlay,
        seek,
        setVolume,
        setSpeed,
        showImage,
        playVideo
    };

})();
