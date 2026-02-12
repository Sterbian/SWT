// ========== script.js ==========
// ПОЛНОСТЬЮ БЕЗОПАСНАЯ ВЕРСИЯ
// Все секреты загружаются из secrets.php

(function() {
    "use strict";

    // ========== 1. ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ==========
    const STORAGE_KEY = 'skalatrax_miniatures';
    const DONATION_KEY = 'skalatrax_donations';
    const CONFIG_URL = 'secrets.php'; // путь к PHP файлу
    
    let CONFIG = null;
    let isAdminMode = false;
    let deleteModeActive = false;
    let secretActivated = false;
    let secretCodeBuffer = '';
    
    // Данные
    let miniaturesData = [];
    let donationsData = {
        shawarma: 640,
        shawarmaTarget: 1000,
        uzbekistan: 11500,
        uzbekistanTarget: 50000
    };

    // ========== 2. ЗАГРУЗКА КОНФИГА С СЕРВЕРА ==========
    async function loadConfig() {
        try {
            console.log('%c🔐 Загрузка секретного конфига...', 'color: #a0d0ff;');
            
            const response = await fetch(CONFIG_URL, {
                method: 'GET',
                cache: 'no-cache',
                headers: {
                    'Cache-Control': 'no-cache',
                    'Pragma': 'no-cache'
                }
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            CONFIG = await response.json();
            
            console.log('%c✅ Конфиг загружен!', 'color: #a0ffa0;');
            console.log(`%c📋 Пасхалок загружено: ${Object.keys(CONFIG.easter_eggs).length}`, 'color: #a0d0ff;');
            
            // Запускаем приложение
            initApplication();
            
        } catch (error) {
            console.error('%c❌ Ошибка загрузки конфига:', 'color: #ffa0a0;', error);
            alert('Ошибка загрузки конфигурации! Проверьте наличие secrets.php на сервере.');
        }
    }

    // ========== 3. ИНИЦИАЛИЗАЦИЯ ==========
    function initApplication() {
        // Загружаем данные из localStorage
        miniaturesData = loadMiniatures();
        donationsData = loadDonations();
        
        // Инициализируем DOM и события
        initDOM();
        bindEvents();
        
        // Рендерим
        renderMiniatures();
        updateDonationUI();
        
        console.log('%c☠ ПЕЩЕРА СКАЛАТРАКСА v4.0 ☠', 'background: #0c0705; color: #d4af92; font-size: 16px; font-family: Cinzel; padding: 8px; border: 2px solid #9e7b61;');
    }

    // ========== 4. РАБОТА С ХРАНИЛИЩЕМ ==========
    function loadMiniatures() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                return getDefaultData();
            }
        }
        return getDefaultData();
    }
    
    function saveMiniatures(data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
    
    function loadDonations() {
        const stored = localStorage.getItem(DONATION_KEY);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                return {...donationsData};
            }
        }
        return {...donationsData};
    }
    
    function saveDonations(data) {
        localStorage.setItem(DONATION_KEY, JSON.stringify(data));
    }
    
    function getDefaultData() {
        return [
            {
                id: '1',
                name: 'Железный воин · Хаос',
                description: 'Конверсия, NMM, атмосферные сколы',
                tag: 'Заказной',
                iconClass: 'fa-chess-knight',
                images: [
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Iron+Warrior+1',
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Iron+Warrior+2',
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Iron+Warrior+3'
                ],
                dateAdded: 1700000000000
            },
            {
                id: '2',
                name: 'Карнифекс · Behemoth',
                description: 'Аэрограф, органические текстуры',
                tag: 'Конкурс',
                iconClass: 'fa-dragon',
                images: [
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Carnifex+1',
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Carnifex+2'
                ],
                dateAdded: 1701000000000
            },
            {
                id: '3',
                name: 'Робут Жиллиман',
                description: 'Примарх, светящийся свиток',
                tag: 'Дисплей',
                iconClass: 'fa-crown',
                images: [
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Guilliman+1',
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Guilliman+2',
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Guilliman+3',
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Guilliman+4'
                ],
                dateAdded: 1702000000000
            },
            {
                id: '4',
                name: 'Рыцарь дома Терран',
                description: 'Freehand, база под Механикус',
                tag: 'Большая модель',
                iconClass: 'fa-robot',
                images: [
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Knight+1'
                ],
                dateAdded: 1703000000000
            },
            {
                id: '5',
                name: 'Эльдрад Ультран',
                description: 'Кристаллы, белый нмм',
                tag: 'Армия',
                iconClass: 'fa-hat-wizard',
                images: [
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Eldrad+1',
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Eldrad+2'
                ],
                dateAdded: 1704000000000
            },
            {
                id: '6',
                name: 'Шрив · Гвардия Ворона',
                description: 'ОSЛ, камуфляжные пятна',
                tag: 'ВИП',
                iconClass: 'fa-paw',
                images: [
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Raven+Guard+1',
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Raven+Guard+2',
                    'https://placehold.co/800x800/1e1a16/aa8c70?text=Raven+Guard+3'
                ],
                dateAdded: 1705000000000
            }
        ];
    }

    // ========== 5. ИНИЦИАЛИЗАЦИЯ DOM ==========
    function initDOM() {
        window.gridElement = document.getElementById('miniatureGrid');
        window.adminPanel = document.getElementById('adminPanel');
        window.adminLoginPanel = document.getElementById('adminLoginPanel');
        window.adminLoginBtn = document.getElementById('openAdminLoginBtn');
        window.adminLoginModal = document.getElementById('adminLoginModal');
        window.closeLoginModal = document.querySelector('.close-login-modal');
        window.adminLoginForm = document.getElementById('adminLoginForm');
        window.closeAdminBtn = document.getElementById('closeAdminBtn');
        window.openAddModalFromAdminBtn = document.getElementById('openAddModalFromAdminBtn');
        window.toggleDeleteModeBtn = document.getElementById('toggleDeleteModeBtn');
        window.deleteModeIndicator = document.getElementById('deleteModeIndicator');
        window.secretHint = document.getElementById('secretHint');
        window.resetHint = document.getElementById('resetHint');
        window.importSuccessHint = document.getElementById('importSuccessHint');
        window.importErrorHint = document.getElementById('importErrorHint');
        
        window.shawarmaProgress = document.getElementById('shawarmaProgress');
        window.shawarmaAmount = document.getElementById('shawarmaAmount');
        window.uzbekistanProgress = document.getElementById('uzbekistanProgress');
        window.uzbekistanAmount = document.getElementById('uzbekistanAmount');
        window.currentShawarma = document.getElementById('currentShawarma');
        window.currentUzbekistan = document.getElementById('currentUzbekistan');
        
        window.shawarmaMinus100 = document.getElementById('shawarmaMinus100');
        window.shawarmaMinus10 = document.getElementById('shawarmaMinus10');
        window.shawarmaPlus10 = document.getElementById('shawarmaPlus10');
        window.shawarmaPlus100 = document.getElementById('shawarmaPlus100');
        window.uzbekistanMinus500 = document.getElementById('uzbekistanMinus500');
        window.uzbekistanMinus50 = document.getElementById('uzbekistanMinus50');
        window.uzbekistanPlus50 = document.getElementById('uzbekistanPlus50');
        window.uzbekistanPlus500 = document.getElementById('uzbekistanPlus500');
        
        window.openDonationModalBtn = document.getElementById('openDonationModalBtn');
        window.donationModal = document.getElementById('donationModal');
        window.closeDonationModal = document.querySelector('.close-donation-modal');
        window.addModal = document.getElementById('addMiniModal');
        window.closeAddBtn = document.querySelector('.close-add-modal');
        window.addForm = document.getElementById('addMiniForm');
        window.modal = document.getElementById('miniatureModal');
        window.closeModal = document.querySelector('.close-modal');
        window.exportBtn = document.getElementById('exportBtn');
        window.importBtn = document.getElementById('importBtn');
        window.importFile = document.getElementById('importFile');
    }

    // ========== 6. ПРИВЯЗКА СОБЫТИЙ ==========
    function bindEvents() {
        // Авторизация
        if (adminLoginBtn) {
            adminLoginBtn.addEventListener('click', () => {
                adminLoginModal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        }

        if (closeLoginModal) {
            closeLoginModal.addEventListener('click', () => {
                adminLoginModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }

        // Форма входа - проверка через хэши из PHP
        if (adminLoginForm) {
            adminLoginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const loginInput = document.getElementById('adminLogin').value;
                const passwordInput = document.getElementById('adminPassword').value;
                
                const loginHash = CryptoJS.SHA256(loginInput).toString(CryptoJS.enc.Hex).toLowerCase();
                const passwordHash = CryptoJS.SHA256(passwordInput).toString(CryptoJS.enc.Hex).toLowerCase();
                
                if (loginHash === CONFIG.admin.login_hash && passwordHash === CONFIG.admin.password_hash) {
                    isAdminMode = true;
                    adminLoginModal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                    adminPanel.classList.remove('hidden');
                    adminLoginPanel.classList.add('hidden');
                    
                    deleteModeActive = false;
                    if (toggleDeleteModeBtn) toggleDeleteModeBtn.classList.remove('active');
                    if (deleteModeIndicator) deleteModeIndicator.classList.add('hidden');
                    
                    renderMiniatures();
                    alert('✅ Доступ разрешен! Добро пожаловать, Инквизитор.');
                } else {
                    alert('❌ Доступ запрещен!');
                }
            });
        }

        // Выход
        if (closeAdminBtn) {
            closeAdminBtn.addEventListener('click', () => {
                isAdminMode = false;
                deleteModeActive = false;
                adminPanel.classList.add('hidden');
                adminLoginPanel.classList.remove('hidden');
                
                if (toggleDeleteModeBtn) toggleDeleteModeBtn.classList.remove('active');
                if (deleteModeIndicator) deleteModeIndicator.classList.add('hidden');
                
                renderMiniatures();
            });
        }

        // Режим удаления
        if (toggleDeleteModeBtn) {
            toggleDeleteModeBtn.addEventListener('click', () => {
                if (!isAdminMode) return;
                deleteModeActive = !deleteModeActive;
                
                if (deleteModeActive) {
                    toggleDeleteModeBtn.classList.add('active');
                    deleteModeIndicator.classList.remove('hidden');
                } else {
                    toggleDeleteModeBtn.classList.remove('active');
                    deleteModeIndicator.classList.add('hidden');
                }
                
                renderMiniatures();
            });
        }

        // Добавление миниатюры
        if (openAddModalFromAdminBtn) {
            openAddModalFromAdminBtn.addEventListener('click', openAddModal);
        }

        if (closeAddBtn) {
            closeAddBtn.addEventListener('click', () => {
                addModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }

        if (addForm) {
            addForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const name = document.getElementById('miniName').value;
                const description = document.getElementById('miniDescription').value;
                const tag = document.getElementById('miniTag').value;
                const iconClass = document.getElementById('miniIconClass').value;
                
                const imageInputs = document.querySelectorAll('.image-url');
                const images = [];
                imageInputs.forEach(input => {
                    if (input.value && input.value.trim() !== '') {
                        images.push(input.value.trim());
                    }
                });
                
                const newMini = {
                    id: generateId(),
                    name: name,
                    description: description,
                    tag: tag,
                    iconClass: iconClass,
                    images: images.length ? images : [],
                    dateAdded: Date.now()
                };
                
                miniaturesData.push(newMini);
                saveMiniatures(miniaturesData);
                renderMiniatures();
                
                addForm.reset();
                addModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }

        // Донаты
        bindDonationEvents();
        
        // Импорт/Экспорт
        bindImportExportEvents();
        
        // Модалки
        bindModalEvents();
        
        // Клавиши (пасхалки из PHP!)
        bindKeyEvents();
    }

    // ========== 7. ПАСХАЛКИ ИЗ PHP КОНФИГА ==========
    function bindKeyEvents() {
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
                return;
            }
            
            if (e.key === 'Delete' || e.key === 'Del') {
                resetSecretCode();
                return;
            }
            
            secretCodeBuffer += e.key.toLowerCase();
            if (secretCodeBuffer.length > 20) {
                secretCodeBuffer = secretCodeBuffer.slice(-20);
            }
            
            // Проверяем ВСЕ пасхалки из конфига!
            if (CONFIG && CONFIG.easter_eggs) {
                Object.entries(CONFIG.easter_eggs).forEach(([key, egg]) => {
                    if (secretCodeBuffer.includes(egg.word)) {
                        console.log(`%c🥚 Пасхалка "${egg.word}" активирована!`, 'color: #a0ffa0;');
                        
                        switch(egg.action) {
                            case 'show_admin_button':
                                activateSecretPanel();
                                break;
                            case 'show_dialog':
                                showSosalDialog();
                                break;
                        }
                        
                        secretCodeBuffer = '';
                    }
                });
            }
        });
    }

    // ========== 8. СЕКРЕТНАЯ ПАНЕЛЬ ==========
    function resetSecretCode() {
        secretCodeBuffer = '';
        secretActivated = false;
        if (adminLoginPanel) adminLoginPanel.classList.add('hidden');
        
        if (resetHint) {
            resetHint.classList.remove('hidden');
            setTimeout(() => resetHint.classList.add('hidden'), 1500);
        }
    }

    function activateSecretPanel() {
        if (!secretActivated) {
            secretActivated = true;
            
            if (secretHint) {
                secretHint.classList.remove('hidden');
                setTimeout(() => secretHint.classList.add('hidden'), 1500);
            }
            
            if (adminLoginPanel) {
                adminLoginPanel.classList.remove('hidden');
            }
        }
    }

    function showSosalDialog() {
        if (document.querySelector('.sosal-dialog')) return;
        
        const sosalDialog = document.createElement('div');
        sosalDialog.className = 'modal sosal-dialog';
        sosalDialog.style.display = 'block';
        
        sosalDialog.innerHTML = `
            <div class="modal-content" style="max-width: 450px; text-align: center; border-color: #b85a4a;">
                <div class="modal-header" style="justify-content: center; border-bottom-color: #b85a4a;">
                    <h2 style="font-size: 2.5rem; color: #ff8a7a; text-shadow: 0 0 10px #ff0000;">СОСАЛ?</h2>
                </div>
                <div class="modal-body" style="flex-direction: column; align-items: center; gap: 30px; padding: 30px;">
                    <i class="fas fa-question-circle" style="font-size: 5rem; color: #ff6a5a;"></i>
                    <div style="display: flex; gap: 20px; width: 100%; justify-content: center; flex-wrap: wrap;">
                        <button id="sosalYesBtn" class="donation-link" style="background: #2a4a2a; border-color: #6aaa6a; padding: 14px 35px; font-size: 1.4rem; min-width: 120px;">
                            <i class="fas fa-check"></i> Да
                        </button>
                        <button id="sosalYes2Btn" class="donation-link" style="background: #4a2a2a; border-color: #aa6a6a; padding: 14px 35px; font-size: 1.4rem; min-width: 120px;">
                            <i class="fas fa-check-double"></i> Да!
                        </button>
                    </div>
                    <p style="color: #c9b09c; margin-top: 10px;">Император одобряет ✅</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(sosalDialog);
        document.body.style.overflow = 'hidden';
        
        const closeDialog = function() {
            sosalDialog.remove();
            document.body.style.overflow = 'auto';
        };
        
        setTimeout(() => {
            const yesBtn = document.getElementById('sosalYesBtn');
            const yes2Btn = document.getElementById('sosalYes2Btn');
            
            if (yesBtn) yesBtn.addEventListener('click', closeDialog);
            if (yes2Btn) yes2Btn.addEventListener('click', closeDialog);
            sosalDialog.addEventListener('click', (e) => {
                if (e.target === sosalDialog) closeDialog();
            });
        }, 50);
    }

    // ========== 9. ДОНАТЫ ==========
    function bindDonationEvents() {
        if (shawarmaMinus100) shawarmaMinus100.addEventListener('click', () => adjustDonation('shawarma', -100));
        if (shawarmaMinus10) shawarmaMinus10.addEventListener('click', () => adjustDonation('shawarma', -10));
        if (shawarmaPlus10) shawarmaPlus10.addEventListener('click', () => adjustDonation('shawarma', 10));
        if (shawarmaPlus100) shawarmaPlus100.addEventListener('click', () => adjustDonation('shawarma', 100));
        
        if (uzbekistanMinus500) uzbekistanMinus500.addEventListener('click', () => adjustDonation('uzbekistan', -500));
        if (uzbekistanMinus50) uzbekistanMinus50.addEventListener('click', () => adjustDonation('uzbekistan', -50));
        if (uzbekistanPlus50) uzbekistanPlus50.addEventListener('click', () => adjustDonation('uzbekistan', 50));
        if (uzbekistanPlus500) uzbekistanPlus500.addEventListener('click', () => adjustDonation('uzbekistan', 500));
        
        if (openDonationModalBtn) {
            openDonationModalBtn.addEventListener('click', () => {
                donationModal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        }
        
        if (closeDonationModal) {
            closeDonationModal.addEventListener('click', () => {
                donationModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
    }

    function updateDonationUI() {
        const shawarmaPercent = (donationsData.shawarma / donationsData.shawarmaTarget) * 100;
        if (shawarmaProgress) shawarmaProgress.style.width = Math.min(shawarmaPercent, 100) + '%';
        if (shawarmaAmount) shawarmaAmount.textContent = `${donationsData.shawarma} ₽ / ${donationsData.shawarmaTarget} ₽`;
        if (currentShawarma) currentShawarma.textContent = donationsData.shawarma;
        
        const uzbekistanPercent = (donationsData.uzbekistan / donationsData.uzbekistanTarget) * 100;
        if (uzbekistanProgress) uzbekistanProgress.style.width = Math.min(uzbekistanPercent, 100) + '%';
        if (uzbekistanAmount) uzbekistanAmount.textContent = `${donationsData.uzbekistan} ₽ / ${donationsData.uzbekistanTarget} ₽`;
        if (currentUzbekistan) currentUzbekistan.textContent = donationsData.uzbekistan;
        
        saveDonations(donationsData);
    }
    
    function adjustDonation(type, amount) {
        if (!isAdminMode) {
            alert('❌ Только для администраторов!');
            return;
        }
        
        if (type === 'shawarma') {
            donationsData.shawarma = Math.max(0, donationsData.shawarma + amount);
        } else if (type === 'uzbekistan') {
            donationsData.uzbekistan = Math.max(0, donationsData.uzbekistan + amount);
        }
        
        updateDonationUI();
    }

    // ========== 10. ИМПОРТ/ЭКСПОРТ ==========
    function bindImportExportEvents() {
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                if (!isAdminMode) {
                    alert('❌ Только для администраторов!');
                    return;
                }
                exportToJSON();
            });
        }
        
        if (importBtn) {
            importBtn.addEventListener('click', () => {
                if (!isAdminMode) {
                    alert('❌ Только для администраторов!');
                    return;
                }
                importFile.click();
            });
        }
        
        if (importFile) {
            importFile.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) importFromJSON(file);
            });
        }
    }

    function exportToJSON() {
        const dataStr = JSON.stringify(miniaturesData, null, 2);
        const blob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const date = new Date();
        const dateStr = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`;
        a.download = `skalatrax_backup_${dateStr}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
    
    function importFromJSON(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const importedData = JSON.parse(e.target.result);
                if (!Array.isArray(importedData)) throw new Error('Неверный формат');
                if (importedData.length > 0) {
                    const firstItem = importedData[0];
                    if (!firstItem.id || !firstItem.name || !firstItem.description) {
                        throw new Error('Неверная структура данных');
                    }
                }
                miniaturesData = importedData;
                saveMiniatures(miniaturesData);
                renderMiniatures();
                
                if (importSuccessHint) {
                    importSuccessHint.classList.remove('hidden');
                    setTimeout(() => importSuccessHint.classList.add('hidden'), 2000);
                }
            } catch (error) {
                if (importErrorHint) {
                    importErrorHint.classList.remove('hidden');
                    setTimeout(() => importErrorHint.classList.add('hidden'), 2000);
                }
            }
            importFile.value = '';
        };
        reader.readAsText(file);
    }

    // ========== 11. МОДАЛКИ ==========
    function bindModalEvents() {
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            if (e.target === addModal) {
                addModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            if (e.target === adminLoginModal) {
                adminLoginModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
            if (e.target === donationModal) {
                donationModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }
    }

    // ========== 12. РЕНДЕРИНГ МИНИАТЮР ==========
    function renderMiniatures() {
        if (!gridElement) return;
        gridElement.innerHTML = '';
        const sortedData = [...miniaturesData].sort((a, b) => (b.dateAdded || 0) - (a.dateAdded || 0));
        sortedData.forEach(mini => {
            const card = createMiniCard(mini);
            gridElement.appendChild(card);
        });
    }

    function createMiniCard(mini) {
        const card = document.createElement('div');
        card.className = 'mini-card';
        card.dataset.id = mini.id;
        
        const imageDiv = document.createElement('div');
        imageDiv.className = 'image-throne';
        
        if (mini.images && mini.images.length > 0 && mini.images[0]) {
            const img = document.createElement('img');
            img.src = mini.images[0];
            img.alt = mini.name;
            img.className = 'mini-image';
            img.loading = 'lazy';
            imageDiv.appendChild(img);
        } else {
            const placeholder = document.createElement('div');
            placeholder.className = 'placeholder-icon';
            placeholder.innerHTML = `
                <i class="fas ${mini.iconClass || 'fa-chess-knight'}"></i>
                <span>${mini.name.split('·')[0].trim() || 'Миниатюра'}</span>
            `;
            imageDiv.appendChild(placeholder);
        }
        
        const infoDiv = document.createElement('div');
        infoDiv.className = 'mini-info';
        infoDiv.innerHTML = `
            <h3>${mini.name}</h3>
            <p>${mini.description}</p>
            <span class="tag">${mini.tag}</span>
        `;
        
        card.appendChild(imageDiv);
        card.appendChild(infoDiv);
        
        card.addEventListener('click', (e) => {
            e.preventDefault();
            if (isAdminMode && deleteModeActive) {
                if (confirm(`Удалить миниатюру "${mini.name}"?`)) {
                    deleteMiniature(mini.id);
                }
            } else {
                openMiniatureModal(mini);
            }
        });
        
        if (isAdminMode && deleteModeActive) {
            card.classList.add('delete-mode');
        }
        
        return card;
    }

    function deleteMiniature(id) {
        miniaturesData = miniaturesData.filter(mini => mini.id !== id);
        saveMiniatures(miniaturesData);
        renderMiniatures();
    }

    // ========== 13. МОДАЛКА ПРОСМОТРА ==========
    let currentImages = [];
    let currentImageIndex = 0;

    function openMiniatureModal(mini) {
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const modalTags = document.getElementById('modalTags');
        
        modalTitle.textContent = mini.name;
        modalDescription.textContent = mini.description;
        modalTags.innerHTML = `<span class="tag">${mini.tag}</span>`;
        
        let images = mini.images && mini.images.length ? mini.images : [];
        if (images.length === 0) images = ['placeholder'];
        
        currentImages = images;
        currentImageIndex = 0;
        
        renderModalMainImage(currentImages[0], mini.iconClass, mini.name);
        renderModalThumbnails(images, mini.iconClass, mini.name);
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function renderModalMainImage(imageSrc, iconClass, altText) {
        const modalMainImage = document.getElementById('modalMainImage');
        modalMainImage.innerHTML = '';
        
        if (imageSrc === 'placeholder' || !imageSrc) {
            const placeholder = document.createElement('div');
            placeholder.className = 'placeholder-icon';
            placeholder.style.height = '100%';
            placeholder.style.display = 'flex';
            placeholder.innerHTML = `
                <i class="fas ${iconClass || 'fa-skull'}" style="font-size: 6rem;"></i>
                <span style="font-size: 1.2rem;">${altText || 'Изображение'}</span>
            `;
            modalMainImage.appendChild(placeholder);
        } else {
            const img = document.createElement('img');
            img.src = imageSrc;
            img.alt = altText;
            img.loading = 'lazy';
            modalMainImage.appendChild(img);
        }
    }

    function renderModalThumbnails(images, iconClass, altText) {
        const modalThumbnails = document.getElementById('modalThumbnails');
        modalThumbnails.innerHTML = '';
        
        images.forEach((src, index) => {
            const thumb = document.createElement('div');
            thumb.className = `modal-thumb ${index === currentImageIndex ? 'active' : ''}`;
            
            if (src === 'placeholder' || !src) {
                thumb.innerHTML = `<i class="fas ${iconClass || 'fa-skull'}" style="font-size: 2.5rem; color: #8f7a6b; display: flex; align-items: center; justify-content: center; height: 100%;"></i>`;
            } else {
                const img = document.createElement('img');
                img.src = src;
                img.alt = `${altText} ${index + 1}`;
                img.loading = 'lazy';
                thumb.appendChild(img);
            }
            
            thumb.addEventListener('click', (e) => {
                e.stopPropagation();
                currentImageIndex = index;
                renderModalMainImage(src, iconClass, altText);
                document.querySelectorAll('.modal-thumb').forEach((el, i) => {
                    i === index ? el.classList.add('active') : el.classList.remove('active');
                });
            });
            
            modalThumbnails.appendChild(thumb);
        });
    }

    // ========== 14. ГЕНЕРАЦИЯ ID ==========
    function generateId() {
        return Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    // ========== 15. ЗАПУСК ==========
    loadConfig();
})();