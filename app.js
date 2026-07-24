/* ==========================================================================
   LAUNCHHUB - PERSONAL WEB APP & DIRECTORY CORE APPLICATION LOGIC
   ========================================================================== */

(function () {
    'use strict';

    // --------------------------------------------------------------------------
    // 1. Initial State & Sample Dataset
    // --------------------------------------------------------------------------
    const STORAGE_KEY = 'launchhub_links_v2';
    const THEME_KEY = 'launchhub_theme';
    const ACCENT_KEY = 'launchhub_accent';
    const SCRATCHPAD_KEY = 'launchhub_scratchpad';
    const VIEW_KEY = 'launchhub_view';

    const DEFAULT_LINKS = [
        {
            id: 'link-1',
            title: 'Book Library Web App',
            url: 'https://book-library-app.netlify.app',
            localUrl: 'http://localhost:3000',
            category: 'webapps',
            status: 'live',
            icon: '📚',
            accent: 'gradient-blue',
            description: 'Interactive book management, reading lists (To Read, Currently Reading, Completed), statistics tracking, and purchase links.',
            tags: ['react', 'reading', 'library', 'web-app', 'books'],
            favorite: true,
            clicks: 45,
            createdAt: Date.now() - 86400000 * 12
        },
        {
            id: 'link-2',
            title: 'Book Cover Designer',
            url: 'https://book-cover-designer.netlify.app',
            localUrl: 'http://localhost:8080',
            category: 'tools',
            status: 'live',
            icon: '🎨',
            accent: 'gradient-amber',
            description: 'Canvas-based book cover generator with custom typography, templates, layout tools, and high-res export.',
            tags: ['canvas', 'design', 'book-cover', 'tool'],
            favorite: true,
            clicks: 38,
            createdAt: Date.now() - 86400000 * 10
        },
        {
            id: 'link-3',
            title: 'Nexa Web Studio / Agency',
            url: 'https://nexawebstudios.netlify.app',
            localUrl: 'http://localhost:5500',
            category: 'websites',
            status: 'live',
            icon: '💎',
            accent: 'gradient-emerald',
            description: 'Official agency portfolio showcase, digital services, custom web design solutions, and contact forms.',
            tags: ['agency', 'portfolio', 'services', 'nexa', 'live'],
            favorite: true,
            clicks: 95,
            createdAt: Date.now() - 86400000 * 15
        },
        {
            id: 'link-4',
            title: 'Quiz & Assessment Web App',
            url: 'https://quiz-app-master.vercel.app',
            localUrl: 'http://localhost:5173',
            category: 'webapps',
            status: 'live',
            icon: '🧠',
            accent: 'gradient-purple',
            description: 'Interactive multi-topic quiz and assessment engine with score analytics and instant results.',
            tags: ['quiz', 'learning', 'assessment', 'web-app', 'vercel'],
            favorite: true,
            clicks: 42,
            createdAt: Date.now() - 86400000 * 6
        },
        {
            id: 'link-5',
            title: 'Vasudev Kutumbkam',
            url: 'https://vasudev-kutumbkam.netlify.app',
            localUrl: 'http://localhost:3000',
            category: 'websites',
            status: 'live',
            icon: '🌍',
            accent: 'gradient-emerald',
            description: 'Cultural & philosophy platform featuring interactive Earth visuals, philosophy archives, and responsive layout.',
            tags: ['website', 'culture', 'earth', 'philosophy'],
            favorite: true,
            clicks: 52,
            createdAt: Date.now() - 86400000 * 7
        },
        {
            id: 'link-6',
            title: 'Audio Trimmer Utility',
            url: 'https://audio-trimmer-app.netlify.app',
            localUrl: 'http://localhost:8000',
            category: 'tools',
            status: 'dev',
            icon: '✂️',
            accent: 'gradient-rose',
            description: 'Web-based audio cutter and waveform editor for trimming audio files directly in the browser.',
            tags: ['audio', 'trimmer', 'utility', 'media'],
            favorite: false,
            clicks: 19,
            createdAt: Date.now() - 86400000 * 8
        },
        {
            id: 'link-7',
            title: 'CodeCraft V2 Studio',
            url: 'https://codecraft-studio.netlify.app',
            localUrl: 'http://localhost:3001',
            category: 'tools',
            status: 'live',
            icon: '⚡',
            accent: 'gradient-emerald',
            description: 'Developer coding environment, live code playground, snippet saver, and syntax tools.',
            tags: ['ide', 'code', 'developer', 'tools'],
            favorite: true,
            clicks: 64,
            createdAt: Date.now() - 86400000 * 9
        },
        {
            id: 'link-8',
            title: 'Pixel Web Tech Showcase',
            url: 'https://pixelwebtech.netlify.app',
            localUrl: 'http://localhost:8080',
            category: 'websites',
            status: 'live',
            icon: '🚀',
            accent: 'gradient-blue',
            description: 'Digital agency portfolio showcase, client service offerings, and web technology solutions.',
            tags: ['agency', 'portfolio', 'services', 'landing'],
            favorite: false,
            clicks: 22,
            createdAt: Date.now() - 86400000 * 5
        },
        {
            id: 'link-9',
            title: 'Bhaj Oshom Spiritual App (v2)',
            url: 'https://bhaj-oshom.netlify.app',
            localUrl: 'http://localhost:4000',
            category: 'webapps',
            status: 'dev',
            icon: '🧘',
            accent: 'gradient-purple',
            description: 'Spiritual discourse audio platform, discourse player, and archive management system.',
            tags: ['audio', 'discourse', 'osho', 'player'],
            favorite: false,
            clicks: 14,
            createdAt: Date.now() - 86400000 * 3
        },
        {
            id: 'link-10',
            title: 'Google Ads PPC Landing Page',
            url: 'https://google-ads-landing.netlify.app',
            localUrl: 'http://localhost:8000',
            category: 'websites',
            status: 'live',
            icon: '📢',
            accent: 'gradient-amber',
            description: 'High-converting landing page optimized for paid search, lead generation, and Google Ads campaigns.',
            tags: ['ppc', 'marketing', 'ads', 'landing-page'],
            favorite: false,
            clicks: 11,
            createdAt: Date.now() - 86400000 * 2
        },
        {
            id: 'link-11',
            title: 'Rapid Web Development Portal',
            url: 'https://rapid-web-dev.netlify.app',
            localUrl: 'http://localhost:8080/portal.html',
            category: 'projects',
            status: 'dev',
            icon: '📖',
            accent: 'gradient-rose',
            description: 'Developer workflow documentation portal, UX laws reference, API deployment guides, and quiz portal.',
            tags: ['docs', 'workflow', 'guidelines', 'portal'],
            favorite: false,
            clicks: 35,
            createdAt: Date.now() - 86400000 * 11
        },
        {
            id: 'link-12',
            title: 'E-Commerce Store (Singtronics)',
            url: 'https://singtronics-store.netlify.app',
            localUrl: 'http://localhost:3000',
            category: 'webapps',
            status: 'staging',
            icon: '🛒',
            accent: 'gradient-blue',
            description: 'Online electronic store with product catalog, cart manager, checkout flow, and deals section.',
            tags: ['ecommerce', 'shop', 'store', 'cart'],
            favorite: false,
            clicks: 27,
            createdAt: Date.now() - 86400000 * 1
        }
    ];

    // App State Variables
    let links = [];
    let activeCategory = 'all';
    let activeStatus = 'all';
    let activeTag = null;
    let searchQuery = '';
    let sortMode = 'fav';
    let isFavoritesOnly = false;
    let viewMode = 'grid'; // 'grid' or 'list'
    let currentTheme = 'dark';
    let currentAccent = 'indigo';

    // --------------------------------------------------------------------------
    // 2. DOM Elements Selection
    // --------------------------------------------------------------------------
    const linksContainer = document.getElementById('links-container');
    const emptyState = document.getElementById('empty-state');
    const emptyStateMsg = document.getElementById('empty-state-msg');
    const searchInput = document.getElementById('search-input');
    const searchClearBtn = document.getElementById('search-clear-btn');
    const categoryFilters = document.getElementById('category-filters');
    const filterStatus = document.getElementById('filter-status');
    const sortSelect = document.getElementById('sort-select');
    const favOnlyBtn = document.getElementById('fav-only-btn');
    const viewGridBtn = document.getElementById('view-grid-btn');
    const viewListBtn = document.getElementById('view-list-btn');
    const activeTagBar = document.getElementById('active-tag-bar');
    const activeTagText = document.getElementById('active-tag-text');
    const removeTagFilter = document.getElementById('remove-tag-filter');

    // Header & Stats
    const currentTimeEl = document.getElementById('current-time');
    const currentDateEl = document.getElementById('current-date');
    const statTotalEl = document.getElementById('stat-total');
    const statLiveEl = document.getElementById('stat-live');
    const statFavEl = document.getElementById('stat-fav');
    const btnThemeToggle = document.getElementById('btn-theme-toggle');
    const btnAccentToggle = document.getElementById('btn-accent-toggle');
    const accentPicker = document.getElementById('accent-picker');

    // Modals
    const btnAddLink = document.getElementById('btn-add-link');
    const modalLink = document.getElementById('modal-link');
    const modalLinkTitle = document.getElementById('modal-link-title');
    const modalLinkClose = document.getElementById('modal-link-close');
    const modalLinkCancel = document.getElementById('modal-link-cancel');
    const linkForm = document.getElementById('link-form');
    const btnFetchFavicon = document.getElementById('btn-fetch-favicon');

    const modalQR = document.getElementById('modal-qr');
    const modalQRClose = document.getElementById('modal-qr-close');
    const qrModalCloseBtn = document.getElementById('qr-modal-close-btn');
    const qrTargetTitle = document.getElementById('qr-target-title');
    const qrTargetUrl = document.getElementById('qr-target-url');
    const qrCodeDisplay = document.getElementById('qr-code-display');

    const btnBackupModal = document.getElementById('btn-backup-modal');
    const modalBackup = document.getElementById('modal-backup');
    const modalBackupClose = document.getElementById('modal-backup-close');
    const btnExportJSON = document.getElementById('btn-export-json');
    const importJSONFile = document.getElementById('import-json-file');
    const btnResetDefaults = document.getElementById('btn-reset-defaults');

    // Scratchpad Widget
    const scratchpadWidget = document.getElementById('scratchpad-widget');
    const scratchpadToggle = document.getElementById('scratchpad-toggle');
    const scratchpadInput = document.getElementById('scratchpad-input');
    const scratchpadClear = document.getElementById('scratchpad-clear');
    const scratchpadStatus = document.getElementById('scratchpad-status');

    const toastContainer = document.getElementById('toast-container');

    // --------------------------------------------------------------------------
    // 3. Initialization & Data Loading
    // --------------------------------------------------------------------------
    function init() {
        loadSettings();
        loadLinks();
        setupClock();
        setupEventListeners();
        render();
    }

    function loadSettings() {
        // Theme
        currentTheme = localStorage.getItem(THEME_KEY) || 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateThemeIcon();

        // Accent
        currentAccent = localStorage.getItem(ACCENT_KEY) || 'indigo';
        document.documentElement.setAttribute('data-accent', currentAccent);
        updateAccentPickerActive();

        // View mode
        viewMode = localStorage.getItem(VIEW_KEY) || 'grid';
        if (viewMode === 'list') {
            linksContainer.classList.add('list-view');
            viewGridBtn.classList.remove('active');
            viewListBtn.classList.add('active');
        }

        // Scratchpad
        const savedNotes = localStorage.getItem(SCRATCHPAD_KEY) || '';
        scratchpadInput.value = savedNotes;
    }

    function loadLinks() {
        const rawData = localStorage.getItem(STORAGE_KEY);
        if (rawData) {
            try {
                links = JSON.parse(rawData);
            } catch (e) {
                console.error('Failed to parse links from localStorage, loading defaults:', e);
                links = [...DEFAULT_LINKS];
            }
        } else {
            links = [...DEFAULT_LINKS];
            saveLinks();
        }
    }

    function saveLinks() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
        updateStats();
    }

    // --------------------------------------------------------------------------
    // 4. Clock & Header Stats Widget
    // --------------------------------------------------------------------------
    function setupClock() {
        function updateTime() {
            const now = new Date();
            currentTimeEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            currentDateEl.textContent = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
        }
        updateTime();
        setInterval(updateTime, 1000);
    }

    function updateStats() {
        statTotalEl.textContent = links.length;
        const liveCount = links.filter(l => l.status === 'live').length;
        statLiveEl.textContent = liveCount;
        const favCount = links.filter(l => l.favorite).length;
        statFavEl.textContent = favCount;
    }

    // --------------------------------------------------------------------------
    // 5. Render Pipeline & Filtering
    // --------------------------------------------------------------------------
    function render() {
        updateStats();
        let filtered = [...links];

        // Search Query Filter
        if (searchQuery.trim() !== '') {
            const q = searchQuery.toLowerCase().trim();
            filtered = filtered.filter(item => {
                const titleMatch = item.title.toLowerCase().includes(q);
                const urlMatch = item.url.toLowerCase().includes(q);
                const localMatch = (item.localUrl || '').toLowerCase().includes(q);
                const descMatch = (item.description || '').toLowerCase().includes(q);
                const categoryMatch = item.category.toLowerCase().includes(q);
                const tagMatch = item.tags && item.tags.some(t => t.toLowerCase().includes(q));
                return titleMatch || urlMatch || localMatch || descMatch || categoryMatch || tagMatch;
            });
        }

        // Category Filter
        if (activeCategory !== 'all') {
            filtered = filtered.filter(item => item.category === activeCategory);
        }

        // Status Filter
        if (activeStatus !== 'all') {
            filtered = filtered.filter(item => item.status === activeStatus);
        }

        // Active Tag Filter
        if (activeTag) {
            filtered = filtered.filter(item => item.tags && item.tags.includes(activeTag));
            activeTagBar.classList.remove('hidden');
            activeTagText.textContent = activeTag;
        } else {
            activeTagBar.classList.add('hidden');
        }

        // Favorites Only Toggle
        if (isFavoritesOnly) {
            filtered = filtered.filter(item => item.favorite);
        }

        // Sorting Engine
        filtered.sort((a, b) => {
            if (sortMode === 'fav') {
                if (a.favorite === b.favorite) {
                    return b.createdAt - a.createdAt;
                }
                return a.favorite ? -1 : 1;
            } else if (sortMode === 'name-asc') {
                return a.title.localeCompare(b.title);
            } else if (sortMode === 'name-desc') {
                return b.title.localeCompare(a.title);
            } else if (sortMode === 'date-new') {
                return b.createdAt - a.createdAt;
            } else if (sortMode === 'clicks') {
                return (b.clicks || 0) - (a.clicks || 0);
            }
            return 0;
        });

        // Render HTML Cards
        linksContainer.innerHTML = '';
        if (filtered.length === 0) {
            linksContainer.classList.add('hidden');
            emptyState.classList.remove('hidden');
            if (searchQuery) {
                emptyStateMsg.textContent = `No items found matching "${searchQuery}". Try adjusting your query or category filters.`;
            } else {
                emptyStateMsg.textContent = 'No items found in this view. Click "+ Add New Link" to add your first web application!';
            }
        } else {
            emptyState.classList.add('hidden');
            linksContainer.classList.remove('hidden');

            filtered.forEach(item => {
                const cardEl = createCardElement(item);
                linksContainer.appendChild(cardEl);
            });
        }
    }

    // Generate Single Card DOM
    function createCardElement(item) {
        const card = document.createElement('div');
        card.className = `card ${item.accent && item.accent !== 'default' ? item.accent : ''}`;
        card.setAttribute('data-id', item.id);

        // Icon Header Rendering (Emoji or FontAwesome)
        let iconHtml = '';
        if (item.icon && item.icon.startsWith('fa-')) {
            iconHtml = `<i class="${item.icon}"></i>`;
        } else if (item.icon) {
            iconHtml = `<span>${item.icon}</span>`;
        } else {
            // Auto Google Favicon fallback
            const domain = extractDomain(item.url);
            iconHtml = `<img src="https://www.google.com/s2/favicons?domain=${domain}&sz=64" alt="favicon" onerror="this.src=''; this.parentElement.innerHTML='🌐'">`;
        }

        // Domain Display
        const cleanDomain = extractDomain(item.url);

        // Tag Pills
        const tagsHtml = (item.tags || []).map(tag => `<span class="tag-pill" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)}</span>`).join('');

        // Local URL button template if present
        const localBtnHtml = item.localUrl ? `
            <a href="${item.localUrl}" target="_blank" rel="noopener noreferrer" class="btn-icon btn-local" title="Open Local Dev: ${escapeHtml(item.localUrl)}">
                <i class="fa-solid fa-laptop-code"></i>
            </a>
        ` : '';

        // Card Template
        card.innerHTML = `
            <div class="card-header">
                <div class="card-identity">
                    <div class="card-icon-box">
                        ${iconHtml}
                    </div>
                    <div class="card-title-group">
                        <h3>${escapeHtml(item.title)}</h3>
                        <span class="card-domain"><i class="fa-solid fa-globe"></i> ${cleanDomain}</span>
                    </div>
                </div>
                <div class="card-actions-top">
                    <button class="btn-icon btn-fav ${item.favorite ? 'starred' : ''}" title="${item.favorite ? 'Unstar Favorite' : 'Star Favorite'}">
                        <i class="fa-${item.favorite ? 'solid' : 'regular'} fa-star"></i>
                    </button>
                    <button class="btn-icon btn-qr" title="Mobile QR Code">
                        <i class="fa-solid fa-qrcode"></i>
                    </button>
                    <button class="btn-icon btn-edit" title="Edit Link">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="btn-icon btn-delete" title="Delete Link">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </div>

            <div class="card-body">
                <div class="card-meta-row">
                    <span class="badge-status ${item.status}">${item.status.toUpperCase()}</span>
                    <span class="badge-category">${formatCategoryName(item.category)}</span>
                </div>
                ${item.description ? `<p class="card-desc">${escapeHtml(item.description)}</p>` : ''}
                ${tagsHtml ? `<div class="card-tags">${tagsHtml}</div>` : ''}
            </div>

            <div class="card-footer">
                <span class="visit-count" title="Total Visits"><i class="fa-solid fa-arrow-pointer"></i> ${item.clicks || 0} clicks</span>
                <div class="footer-launch-group">
                    ${localBtnHtml}
                    <button class="btn-icon btn-copy" title="Copy Target URL">
                        <i class="fa-regular fa-copy"></i>
                    </button>
                    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn-launch">
                        <span>Launch Site</span>
                        <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                </div>
            </div>
        `;

        // Attach Card Event Listeners
        const btnFav = card.querySelector('.btn-fav');
        btnFav.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(item.id);
        });

        const btnQR = card.querySelector('.btn-qr');
        btnQR.addEventListener('click', (e) => {
            e.stopPropagation();
            openQRModal(item);
        });

        const btnEdit = card.querySelector('.btn-edit');
        btnEdit.addEventListener('click', (e) => {
            e.stopPropagation();
            openEditModal(item);
        });

        const btnDelete = card.querySelector('.btn-delete');
        btnDelete.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteLink(item.id);
        });

        const btnCopy = card.querySelector('.btn-copy');
        btnCopy.addEventListener('click', (e) => {
            e.stopPropagation();
            copyToClipboard(item.url);
        });

        const btnLaunch = card.querySelector('.btn-launch');
        btnLaunch.addEventListener('click', () => {
            incrementClicks(item.id);
        });

        // Tag Pills Clicking
        const tagPills = card.querySelectorAll('.tag-pill');
        tagPills.forEach(pill => {
            pill.addEventListener('click', (e) => {
                e.stopPropagation();
                activeTag = pill.getAttribute('data-tag');
                render();
            });
        });

        return card;
    }

    // --------------------------------------------------------------------------
    // 6. Event Handlers & State Modifiers
    // --------------------------------------------------------------------------
    function setupEventListeners() {
        // Search Input
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            if (searchQuery) {
                searchClearBtn.classList.remove('hidden');
            } else {
                searchClearBtn.classList.add('hidden');
            }
            render();
        });

        searchClearBtn.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            searchClearBtn.classList.add('hidden');
            render();
        });

        // Keyboard Shortcut for Search ('/' or 'Ctrl+K')
        document.addEventListener('keydown', (e) => {
            if ((e.key === '/' || (e.ctrlKey && e.key === 'k')) && document.activeElement !== searchInput && document.activeElement.tagName !== 'TEXTAREA' && document.activeElement.tagName !== 'INPUT') {
                e.preventDefault();
                searchInput.focus();
                showToast('Search focused', 'info');
            } else if (e.key === 'Escape') {
                closeAllModals();
            }
        });

        // Category Chips Filter
        categoryFilters.addEventListener('click', (e) => {
            const chip = e.target.closest('.chip');
            if (!chip) return;
            const category = chip.getAttribute('data-category');
            
            categoryFilters.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            activeCategory = category;
            render();
        });

        // Status Filter
        filterStatus.addEventListener('change', (e) => {
            activeStatus = e.target.value;
            render();
        });

        // Sort Selector
        sortSelect.addEventListener('change', (e) => {
            sortMode = e.target.value;
            render();
        });

        // Favorites Filter Button
        favOnlyBtn.addEventListener('click', () => {
            isFavoritesOnly = !isFavoritesOnly;
            favOnlyBtn.classList.toggle('active', isFavoritesOnly);
            showToast(isFavoritesOnly ? 'Showing Favorites Only' : 'Showing All Items', 'info');
            render();
        });

        // Tag Filter Bar Remove
        removeTagFilter.addEventListener('click', () => {
            activeTag = null;
            render();
        });

        // View Mode Switcher
        viewGridBtn.addEventListener('click', () => {
            viewMode = 'grid';
            localStorage.setItem(VIEW_KEY, 'grid');
            linksContainer.classList.remove('list-view');
            viewGridBtn.classList.add('active');
            viewListBtn.classList.remove('active');
        });

        viewListBtn.addEventListener('click', () => {
            viewMode = 'list';
            localStorage.setItem(VIEW_KEY, 'list');
            linksContainer.classList.add('list-view');
            viewListBtn.classList.add('active');
            viewGridBtn.classList.remove('active');
        });

        // Empty Reset Button
        document.getElementById('empty-reset-btn').addEventListener('click', resetFilters);

        // Theme Toggle Button
        btnThemeToggle.addEventListener('click', () => {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem(THEME_KEY, currentTheme);
            updateThemeIcon();
            showToast(`Switched to ${currentTheme} theme`, 'info');
        });

        // Accent Color Toggle Popup
        btnAccentToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            accentPicker.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!accentPicker.contains(e.target) && e.target !== btnAccentToggle) {
                accentPicker.classList.add('hidden');
            }
        });

        accentPicker.addEventListener('click', (e) => {
            const dot = e.target.closest('.accent-dot');
            if (!dot) return;
            const accent = dot.getAttribute('data-accent');
            currentAccent = accent;
            document.documentElement.setAttribute('data-accent', accent);
            localStorage.setItem(ACCENT_KEY, accent);
            updateAccentPickerActive();
            accentPicker.classList.add('hidden');
            showToast(`Accent changed to ${accent.toUpperCase()}`, 'info');
        });

        // Modal Open / Close Controls
        btnAddLink.addEventListener('click', openAddModal);
        modalLinkClose.addEventListener('click', () => modalLink.classList.add('hidden'));
        modalLinkCancel.addEventListener('click', () => modalLink.classList.add('hidden'));

        modalQRClose.addEventListener('click', () => modalQR.classList.add('hidden'));
        qrModalCloseBtn.addEventListener('click', () => modalQR.classList.add('hidden'));

        btnBackupModal.addEventListener('click', () => modalBackup.classList.remove('hidden'));
        modalBackupClose.addEventListener('click', () => modalBackup.classList.add('hidden'));

        // Form Submit
        linkForm.addEventListener('submit', handleFormSubmit);

        // Auto Favicon button
        btnFetchFavicon.addEventListener('click', () => {
            const urlInput = document.getElementById('form-url').value;
            if (!urlInput) {
                showToast('Please enter a target URL first', 'danger');
                return;
            }
            const domain = extractDomain(urlInput);
            document.getElementById('form-icon').value = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
            showToast('Auto icon URL generated', 'success');
        });

        // Backup & Export Handlers
        btnExportJSON.addEventListener('click', exportDataToJSON);
        importJSONFile.addEventListener('change', importDataFromJSON);
        btnResetDefaults.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all links to default samples? Any custom links added will be overwritten.')) {
                links = [...DEFAULT_LINKS];
                saveLinks();
                render();
                modalBackup.classList.add('hidden');
                showToast('Restored default sample directory links', 'success');
            }
        });

        // Scratchpad Auto-save
        scratchpadToggle.addEventListener('click', () => {
            scratchpadWidget.classList.toggle('collapsed');
        });

        scratchpadInput.addEventListener('input', () => {
            localStorage.setItem(SCRATCHPAD_KEY, scratchpadInput.value);
            scratchpadStatus.textContent = 'Saving...';
            setTimeout(() => {
                scratchpadStatus.textContent = 'Auto-saved';
            }, 600);
        });

        scratchpadClear.addEventListener('click', () => {
            scratchpadInput.value = '';
            localStorage.setItem(SCRATCHPAD_KEY, '');
            scratchpadStatus.textContent = 'Cleared';
        });
    }

    // --------------------------------------------------------------------------
    // 7. Link CRUD Actions
    // --------------------------------------------------------------------------
    function openAddModal() {
        modalLinkTitle.innerHTML = '<i class="fa-solid fa-plus-circle"></i> Add New Link';
        document.getElementById('form-link-id').value = '';
        linkForm.reset();
        modalLink.classList.remove('hidden');
        document.getElementById('form-title').focus();
    }

    function openEditModal(item) {
        modalLinkTitle.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Edit Link';
        document.getElementById('form-link-id').value = item.id;
        document.getElementById('form-title').value = item.title;
        document.getElementById('form-url').value = item.url;
        document.getElementById('form-local-url').value = item.localUrl || '';
        document.getElementById('form-category').value = item.category;
        document.getElementById('form-status').value = item.status;
        document.getElementById('form-icon').value = item.icon || '';
        document.getElementById('form-accent').value = item.accent || 'default';
        document.getElementById('form-description').value = item.description || '';
        document.getElementById('form-tags').value = (item.tags || []).join(', ');
        document.getElementById('form-favorite').checked = item.favorite || false;

        modalLink.classList.remove('hidden');
    }

    function handleFormSubmit(e) {
        e.preventDefault();
        const id = document.getElementById('form-link-id').value;
        const title = document.getElementById('form-title').value.trim();
        const url = document.getElementById('form-url').value.trim();
        const localUrl = document.getElementById('form-local-url').value.trim();
        const category = document.getElementById('form-category').value;
        const status = document.getElementById('form-status').value;
        const icon = document.getElementById('form-icon').value.trim();
        const accent = document.getElementById('form-accent').value;
        const description = document.getElementById('form-description').value.trim();
        const tagsRaw = document.getElementById('form-tags').value;
        const favorite = document.getElementById('form-favorite').checked;

        const tags = tagsRaw.split(',')
            .map(t => t.trim().toLowerCase())
            .filter(t => t.length > 0);

        if (id) {
            // Update Existing
            const index = links.findIndex(l => l.id === id);
            if (index !== -1) {
                links[index] = {
                    ...links[index],
                    title,
                    url,
                    localUrl,
                    category,
                    status,
                    icon,
                    accent,
                    description,
                    tags,
                    favorite
                };
                showToast('Link updated successfully', 'success');
            }
        } else {
            // Create New
            const newLink = {
                id: 'link-' + Date.now(),
                title,
                url,
                localUrl,
                category,
                status,
                icon,
                accent,
                description,
                tags,
                favorite,
                clicks: 0,
                createdAt: Date.now()
            };
            links.unshift(newLink);
            showToast('New link added to directory!', 'success');
        }

        saveLinks();
        render();
        modalLink.classList.add('hidden');
    }

    function deleteLink(id) {
        if (confirm('Are you sure you want to delete this link from your directory?')) {
            links = links.filter(l => l.id !== id);
            saveLinks();
            render();
            showToast('Link removed', 'danger');
        }
    }

    function toggleFavorite(id) {
        const item = links.find(l => l.id === id);
        if (item) {
            item.favorite = !item.favorite;
            saveLinks();
            render();
            showToast(item.favorite ? `Starred "${item.title}"` : `Unstarred "${item.title}"`, 'info');
        }
    }

    function incrementClicks(id) {
        const item = links.find(l => l.id === id);
        if (item) {
            item.clicks = (item.clicks || 0) + 1;
            saveLinks();
        }
    }

    // --------------------------------------------------------------------------
    // 8. Mobile QR Code Generator Modal
    // --------------------------------------------------------------------------
    function openQRModal(item) {
        qrTargetTitle.textContent = item.title;
        qrTargetUrl.textContent = item.url;
        qrCodeDisplay.innerHTML = '';

        // Generate QR code using CDN QRCodeJS library
        if (window.QRCode) {
            new window.QRCode(qrCodeDisplay, {
                text: item.url,
                width: 180,
                height: 180,
                colorDark: "#111827",
                colorLight: "#ffffff",
                correctLevel: window.QRCode.CorrectLevel.H
            });
        } else {
            qrCodeDisplay.innerHTML = '<p style="color:red">QRCode library unavailable.</p>';
        }

        modalQR.classList.remove('hidden');
    }

    // --------------------------------------------------------------------------
    // 9. Backup & Restore (JSON Export / Import)
    // --------------------------------------------------------------------------
    function exportDataToJSON() {
        const payload = {
            version: '2.0',
            exportedAt: new Date().toISOString(),
            links: links,
            notes: localStorage.getItem(SCRATCHPAD_KEY) || ''
        };
        const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute('href', dataStr);
        downloadAnchor.setAttribute('download', `launchhub-backup-${new Date().toISOString().slice(0,10)}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        showToast('JSON backup downloaded!', 'success');
    }

    function importDataFromJSON(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (evt) {
            try {
                const data = JSON.parse(evt.target.result);
                if (data && Array.isArray(data.links)) {
                    links = data.links;
                    if (data.notes) {
                        localStorage.setItem(SCRATCHPAD_KEY, data.notes);
                        scratchpadInput.value = data.notes;
                    }
                    saveLinks();
                    render();
                    modalBackup.classList.add('hidden');
                    showToast(`Imported ${links.length} links successfully!`, 'success');
                } else {
                    showToast('Invalid backup file structure.', 'danger');
                }
            } catch (err) {
                console.error('Import error:', err);
                showToast('Failed to parse JSON file.', 'danger');
            }
        };
        reader.readAsText(file);
    }

    // --------------------------------------------------------------------------
    // 10. Helper Utilities
    // --------------------------------------------------------------------------
    function resetFilters() {
        searchQuery = '';
        searchInput.value = '';
        searchClearBtn.classList.add('hidden');
        activeCategory = 'all';
        categoryFilters.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        categoryFilters.querySelector('[data-category="all"]').classList.add('active');
        activeStatus = 'all';
        filterStatus.value = 'all';
        activeTag = null;
        isFavoritesOnly = false;
        favOnlyBtn.classList.remove('active');
        render();
        showToast('Filters reset', 'info');
    }

    function closeAllModals() {
        modalLink.classList.add('hidden');
        modalQR.classList.add('hidden');
        modalBackup.classList.add('hidden');
        accentPicker.classList.add('hidden');
    }

    function updateThemeIcon() {
        btnThemeToggle.innerHTML = currentTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }

    function updateAccentPickerActive() {
        accentPicker.querySelectorAll('.accent-dot').forEach(dot => {
            if (dot.getAttribute('data-accent') === currentAccent) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function extractDomain(urlStr) {
        try {
            const parsed = new URL(urlStr);
            return parsed.hostname + (parsed.port ? `:${parsed.port}` : '');
        } catch (e) {
            return (urlStr || '').replace(/^https?:\/\//, '').split('/')[0];
        }
    }

    function formatCategoryName(catKey) {
        const map = {
            webapps: '🚀 Web App',
            websites: '🌐 Website',
            tools: '🛠️ Dev Tool',
            projects: '📁 Project',
            bookmarks: '🔖 Bookmark'
        };
        return map[catKey] || catKey;
    }

    function copyToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
                showToast('URL copied to clipboard!', 'success');
            }).catch(() => fallbackCopy(text));
        } else {
            fallbackCopy(text);
        }
    }

    function fallbackCopy(text) {
        const dummy = document.createElement('input');
        document.body.appendChild(dummy);
        dummy.value = text;
        dummy.select();
        document.execCommand('copy');
        document.body.removeChild(dummy);
        showToast('URL copied to clipboard!', 'success');
    }

    function showToast(msg, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        let icon = 'fa-info-circle';
        if (type === 'success') icon = 'fa-check-circle';
        if (type === 'danger') icon = 'fa-circle-exclamation';

        toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${escapeHtml(msg)}</span>`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }

    function escapeHtml(str) {
        return (str || '').replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    // Start App when DOM Ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
