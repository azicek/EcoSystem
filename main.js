/**
 * EKOTIZIM 2026 - MAXIMAL CORE ENGINE v2.0
 * Muallif: Azizbek Botirov
 * Features: SPA Navigation, Large DB, AI Chat, Interactive Map, Multi-lang, Dark Mode, 
 *           Scroll Progress, Notifications, Particle Animation, Eco Calculator, Reveal Animations
 */

// --- 1. KATTA MA'LUMOTLAR BAZASI (50+ ELEMENT SIMULYATSIYASI) ---
const natureDB = [
    { id: 1, name_uz: "Qorsovog'i", name_ru: "Снежный барс", latin: "Panthera uncia", type: "fauna", status: "endangered", 
      desc_uz: "O'rta Osiyo tog'larining noyob yirtqichisi. O'zbekiston ramzi.", desc_ru: "Редкий хищник гор Центральной Азии. Символ Узбекистана.",
      habitat_uz: "Chatqol, Ugom, G'ishtovon", habitat_ru: "Чаткал, Угам, Гистан",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Snow_leopard_in_Zoo_Dresden.jpg/800px-Snow_leopard_in_Zoo_Dresden.jpg" },
    { id: 2, name_uz: "Lola", name_ru: "Тюльпан Грейга", latin: "Tulipa greigii", type: "flora", status: "stable",
      desc_uz: "Bahorning eng chiroyli guli. Dashtlarni bezaydi.", desc_ru: "Самый красивый весенний цветок. Украшает степи.",
      habitat_uz: "Qizilqum, Nurata", habitat_ru: "Кызылкум, Нурата",
      img: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80" },
    { id: 3, name_uz: "Archazor", name_ru: "Арчовые леса", latin: "Juniperus", type: "flora", status: "stable",
      desc_uz: "O'zbekistonning o'pkasi. Ming yil yashaydi.", desc_ru: "Легкие Узбекистана. Живет тысячи лет.",
      habitat_uz: "Zaamin, Kitob", habitat_ru: "Заамин, Китаб",
      img: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=800&q=80" },
    { id: 4, name_uz: "Jeyran", name_ru: "Джейран", latin: "Gazella subgutturosa", type: "fauna", status: "recovering",
      desc_uz: "Tez yuguruvchi cho'l kiyigi.", desc_ru: "Быстрая пустынная антилопа.",
      habitat_uz: "Badaytovq", habitat_ru: "Бадайтогыз",
      img: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=800&q=80" },
    { id: 5, name_uz: "Burgut", name_ru: "Беркут", latin: "Aquila chrysaetos", type: "birds", status: "stable",
      desc_uz: "Eng kuchli yirtqich qush.", desc_ru: "Самая мощная хищная птица.",
      habitat_uz: "Tog'lar", habitat_ru: "Горы",
      img: "https://images.unsplash.com/photo-1611000276633-6218d6f481d5?auto=format&fit=crop&w=800&q=80" },
    { id: 6, name_uz: "Saksaul", name_ru: "Саксаул", latin: "Haloxylon", type: "flora", status: "stable",
      desc_uz: "Qum ko'chishini to'xtatadi.", desc_ru: "Останавливает движение песков.",
      habitat_uz: "Cho'llar", habitat_ru: "Пустыни",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Haloxylon_ammodendron_kz1.jpg/800px-Haloxylon_ammodendron_kz1.jpg" },
    { id: 7, name_uz: "Turkiston Silovsini", name_ru: "Рысь", latin: "Lynx lynx isabellinus", type: "fauna", status: "endangered",
      desc_uz: "O'rmonlarda yashovchi maxluq.", desc_ru: "Обитатель лесов.",
      habitat_uz: "Chatqol", habitat_ru: "Чаткал",
      img: "https://images.unsplash.com/photo-1563823251941-b998f9225851?auto=format&fit=crop&w=800&q=80" },
    { id: 8, name_uz: "Orol Dengizi", name_ru: "Аральское море", latin: "Aral Sea", type: "eco", status: "endangered",
      desc_uz: "Qurib borayotgan dengiz.", desc_ru: "Высыхающее море.",
      habitat_uz: "Qoraqalpog'iston", habitat_ru: "Каракалпакстан",
      img: "https://images.unsplash.com/photo-1548685913-fe6678babe8d?auto=format&fit=crop&w=800&q=80" }
];

// Generatsiya qilish (50 tagacha to'ldirish uchun)
for (let i = 9; i <= 50; i++) {
    const types = ['flora', 'fauna', 'birds', 'reptiles'];
    const statuses = ['stable', 'endangered', 'recovering'];
    const names_uz = ["Yovvoyi Gul", "Cho'l Tulki", "Tog' Echisi", "Suv Qushi", "Daraxt", "Ilon", "Baliq", "Hasharot"];
    const names_ru = ["Дикий Цветок", "Пустынная Лиса", "Горный Козел", "Водная Птица", "Дерево", "Змея", "Рыба", "Насекомое"];
    
    natureDB.push({
        id: i,
        name_uz: `${names_uz[Math.floor(Math.random() * names_uz.length)]} ${i}`,
        name_ru: `${names_ru[Math.floor(Math.random() * names_ru.length)]} ${i}`,
        latin: `Species ${i}X`,
        type: types[Math.floor(Math.random() * types.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        desc_uz: `Bu ${i}-raqamli namuna turi. Tabiatning ajralmas qismi va ekotizim muvozanatini saqlashda muhim rol o'ynaydi.`,
        desc_ru: `Это пример вида номер ${i}. Незаменимая часть природы, играющая важную роль в сохранении баланса экосистемы.`,
        habitat_uz: "O'zbekiston hududi",
        habitat_ru: "Территория Узбекистана",
        img: `https://picsum.photos/seed/${i}/800/600`
    });
}

// Blog ma'lumotlari
const blogPosts = [
    { title_uz: "Yangi Qo'riqxona Ochildi", title_ru: "Открыт новый заповедник", date: "10 Oktabr 2026", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80", excerpt_uz: "Chatqol hududida yangi biosfera qo'riqxoni o'z faoliyatini boshladi.", excerpt_ru: "В Чаткале начал работу новый биосферный заповедник." },
    { title_uz: "Sun'iy Intellekt va Ekologiya", title_ru: "ИИ и Экология", date: "05 Oktabr 2026", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80", excerpt_uz: "AI yordamida o'rmonlarni kesilishini 90% ga kamaytirdik.", excerpt_ru: "С помощью ИИ мы сократили вырубку лесов на 90%." },
    { title_uz: "Lola Festivali 2026", title_ru: "Фестиваль Тюльпанов 2026", date: "01 Mart 2026", img: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80", excerpt_uz: "Bahorgi lola festivali g'alaba bilan yakunlandi.", excerpt_ru: "Весенний фестиваль тюльпанов завершился успешно." },
    { title_uz: "Yashil Energetika Kelajagi", title_ru: "Будущее Зеленой Энергии", date: "20 Sentabr 2026", img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80", excerpt_uz: "Quyosh panellari va shamol turbinalari O'zbekistonda kengaymoqda.", excerpt_ru: "Солнечные панели и ветряные турбины расширяются в Узбекистане." },
    { title_uz: "Suvni Tejab Ishlatish", title_ru: "Экономия Воды", date: "15 Avgust 2026", img: "https://images.unsplash.com/photo-1542331084-8f0d784a3d94?auto=format&fit=crop&w=600&q=80", excerpt_uz: "Tomchilatib sug'orish tizimi suv sarfini 40% ga kamaytirdi.", excerpt_ru: "Система капельного орошения сократила расход воды на 40%." }
];

// Til sozlamalari
const translations = {
    uz: {
        nav_home: "Bosh Sahifa", nav_catalog: "Ensiklopediya", nav_map: "Xarita", nav_ai: "AI Laboratoriya", nav_blog: "Yangiliklar", nav_contact: "Aloqa",
        hero_badge: "Kelajak Texnologiyasi", hero_title: "Tabiatni Asrash – Bizning Burchimiz", hero_desc: "Sun'iy intellekt, katta ma'lumotlar va jamoaviy harakat yordamida O'zbekiston va dunyo ekotizimini tiklaymiz.",
        search_placeholder: "Qidirish: Masalan, Qorsovog'i...", stat_trees: "Ekilgan Daraxtlar", stat_species: "Noyob Turlar", stat_users: "Faol Foydalanuvchilar",
        feat_title: "Bizning Yechimlar", feat_desc: "Zamonaviy texnologiyalar yordamida ekologik muammolarga yechim.",
        feat_1_title: "Sun'iy Yo'ldosh Monitoringi", feat_1_desc: "O'rmonlarni kesilishini va o'zgarishlarni real vaqtda kuzatish.",
        feat_2_title: "AI Ekspert Tizimi", feat_2_desc: "Hayvonlar va o'simliklarni avtomatik aniqlash va tahlil qilish.",
        feat_3_title: "Chiqindilarni Boshqarish", feat_3_desc: "Aqlli konteynerlar va qayta ishlash jarayonlarini optimallashtirish.",
        feat_4_title: "Iqlim Bashorati", feat_4_desc: "Katta ma'lumotlar asosida iqlim o'zgarishini oldindan bashorat qilish.",
        gal_title: "Tabiat Mo'jizalari",
        cat_title: "Tabiat Ensiklopediyasi", cat_desc: "500+ dan ortiq o'simlik va hayvon turlari haqida batafsil ma'lumot.",
        filter_title: "Filtrlar", filter_type: "Turi bo'yicha:", filter_status: "Holati:",
        opt_all: "Barchasi", opt_flora: "O'simliklar", opt_fauna: "Hayvonlar", opt_birds: "Qushlar", opt_reptiles: "Sudralib yuruvchilar",
        opt_endangered: "Xavf ostida", opt_stable: "Barqaror", opt_recovering: "Tiklanmoqda",
        map_title: "Global Ekotizim Xaritasi", map_desc: "Real vaqt rejimida qo'riqxona va milliy bog'larni kuzating.",
        ai_title: "AI Laboratoriya", ai_desc: "Sun'iy intellekt bilan suhbatlashing va tabiat sirrini oching.",
        blog_title: "Ekologik Yangiliklar", blog_desc: "So'nggi tadqiqotlar, loyihalar va tabiat haqidagi hikoyalar.",
        contact_title: "Biz bilan Bog'laning", contact_desc: "Ko'ngilli bo'lish yoki hamkorlik uchun xabar qoldiring.",
        footer_mission: "Tabiatni asrash – kelajakni asrash demakdir.", footer_links: "Havolalar", footer_news: "Yangiliklar"
    },
    ru: {
        nav_home: "Главная", nav_catalog: "Энциклопедия", nav_map: "Карта", nav_ai: "AI Лаборатория", nav_blog: "Новости", nav_contact: "Контакты",
        hero_badge: "Технологии Будущего", hero_title: "Защита Природы – Наш Долг", hero_desc: "Восстанавливаем экосистему Узбекистана и мира с помощью ИИ, больших данных и коллективных действий.",
        search_placeholder: "Поиск: Например, Снежный барс...", stat_trees: "Посаженные деревья", stat_species: "Редкие виды", stat_users: "Активные пользователи",
        feat_title: "Наши Решения", feat_desc: "Решение экологических проблем с помощью современных технологий.",
        feat_1_title: "Спутниковый Мониторинг", feat_1_desc: "Наблюдение за вырубкой лесов и изменениями в реальном времени.",
        feat_2_title: "AI Экспертная Система", feat_2_desc: "Автоматическое распознавание и анализ животных и растений.",
        feat_3_title: "Управление Отходами", feat_3_desc: "Оптимизация умных контейнеров и процессов переработки.",
        feat_4_title: "Прогноз Климата", feat_4_desc: "Предсказание изменений климата на основе больших данных.",
        gal_title: "Чудеса Природы",
        cat_title: "Энциклопедия Природы", cat_desc: "Подробная информация о более чем 500 видах растений и животных.",
        filter_title: "Фильтры", filter_type: "По типу:", filter_status: "По статусу:",
        opt_all: "Все", opt_flora: "Растения", opt_fauna: "Животные", opt_birds: "Птицы", opt_reptiles: "Рептилии",
        opt_endangered: "Под угрозой", opt_stable: "Стабильно", opt_recovering: "Восстанавливается",
        map_title: "Глобальная Карта Экосистемы", map_desc: "Следите за заповедниками и национальными парками в реальном времени.",
        ai_title: "AI Лаборатория", ai_desc: "Общайтесь с искусственным интеллектом и откройте тайны природы.",
        blog_title: "Экологические Новости", blog_desc: "Последние исследования, проекты и истории о природе.",
        contact_title: "Свяжитесь с Нами", contact_desc: "Оставьте сообщение, чтобы стать волонтером или партнером.",
        footer_mission: "Защитить природу – значит защитить будущее.", footer_links: "Ссылки", footer_news: "Новости"
    }
};

// --- GLOBAL VARIABLES ---
let currentLang = 'uz';
let mapInstance = null;
let loadedPostsCount = 3;
let particles = [];
let animationFrame = null;

// --- 2. INITIALIZATION ---
window.addEventListener('load', () => {
    // Loading Animation
    const progressText = document.querySelector('.loading-percent');
    const progressFill = document.querySelector('.progress-fill');
    let progress = 0;
    
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 8) + 2;
        if (progress > 100) progress = 100;
        
        progressText.textContent = `${progress}%`;
        if (progressFill) progressFill.style.width = `${progress}%`;
        
        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                const preloader = document.getElementById('preloader');
                if (preloader) {
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                        preloader.style.display = 'none';
                        const app = document.getElementById('app');
                        if (app) {
                            app.style.display = 'block';
                            setTimeout(() => {
                                app.style.opacity = '1';
                                initApp();
                                initEnhancedFeatures();
                            }, 100);
                        }
                    }, 600);
                }
            }, 400);
        }
    }, 80);
});

function initApp() {
    initNavigation();
    renderCatalog(natureDB);
    renderBlog();
    initSwiper();
    initCounter();
    setupEventListeners();
    initParticles();
    animateParticles();
    checkCookieConsent();
    initScrollReveal();
}

// --- 3. ENHANCED FEATURES INIT ---
function initEnhancedFeatures() {
    // Scroll Progress Bar
    updateScrollProgress();
    
    // Weather Widget (Mock Data)
    updateWeatherWidget();
    
    // Initial Reveal Check
    handleScrollReveal();
    
    // Welcome Notification
    setTimeout(() => {
        showNotification('EkoTizim 2026 ga xush kelibsiz! 🌿', 'success');
    }, 1500);
}

// --- 4. NAVIGATION SYSTEM (SPA) ---
function initNavigation() {
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            navigate(pageId);
            document.getElementById('nav-menu')?.classList.remove('active');
        });
    });
}

function navigate(pageId) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`.nav-link[data-page="${pageId}"]`)?.classList.add('active');

    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(`page-${pageId}`)?.classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (pageId === 'map' && !mapInstance) {
        setTimeout(initMap, 200);
    }
    
    // Re-trigger reveal animations on page change
    setTimeout(handleScrollReveal, 300);
}

// --- 5. CATALOG LOGIC ---
function renderCatalog(data) {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    
    // Show skeleton while loading
    grid.innerHTML = `
        <div class="skeleton-loader">
            ${Array(4).fill('<div class="skeleton-card"></div>').join('')}
        </div>
    `;
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        grid.innerHTML = '';
        
        data.forEach((item, index) => {
            setTimeout(() => {
                const name = currentLang === 'uz' ? item.name_uz : item.name_ru;
                const badgeClass = `badge-${item.status}`;
                const statusText = getStatusText(item.status);
                
                const card = document.createElement('div');
                card.className = 'catalog-item reveal';
                card.innerHTML = `
                    <div class="cat-img-wrapper">
                        <img src="${item.img}" alt="${name}" class="cat-img" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=EkoTizim'">
                        <div class="cat-overlay">
                            <button class="cat-view-btn"><i class="fa-solid fa-eye"></i></button>
                        </div>
                    </div>
                    <div class="cat-info">
                        <div class="cat-name">${name}</div>
                        <div class="cat-latin">${item.latin}</div>
                        <span class="cat-badge ${badgeClass}">${statusText}</span>
                    </div>
                `;
                card.addEventListener('click', () => openModal(item));
                grid.appendChild(card);
                
                // Trigger reveal animation
                setTimeout(() => card.classList.add('active'), index * 50);
            }, index * 100);
        });
    }, 600);
}

function getStatusText(status) {
    const texts = {
        uz: { endangered: 'Xavf ostida', stable: 'Barqaror', recovering: 'Tiklanmoqda' },
        ru: { endangered: 'Под угрозой', stable: 'Стабильно', recovering: 'Восстанавливается' }
    };
    return texts[currentLang]?.[status] || status;
}

function openModal(item) {
    const modal = document.getElementById('item-modal');
    const body = document.getElementById('modal-body-content');
    if (!modal || !body) return;
    
    const name = currentLang === 'uz' ? item.name_uz : item.name_ru;
    const desc = currentLang === 'uz' ? item.desc_uz : item.desc_ru;
    const hab = currentLang === 'uz' ? item.habitat_uz : item.habitat_ru;
    
    const labels = {
        uz: { status: "Holat", habitat: "Yashash Muhiti", info: "Ma'lumot", ai: "AI Tahlili" },
        ru: { status: "Статус", habitat: "Среда обитания", info: "Информация", ai: "AI Анализ" }
    };
    const t = labels[currentLang];

    body.innerHTML = `
        <div class="modal-image-container">
            <img src="${item.img}" alt="${name}" class="modal-header-img">
            <span class="modal-badge badge-${item.status}">${getStatusText(item.status)}</span>
        </div>
        <h2 class="modal-title">${name}</h2>
        <span class="modal-latin"><i class="fa-solid fa-flask"></i> ${item.latin}</span>
        
        <div class="modal-grid">
            <div class="modal-detail-box">
                <h4><i class="fa-solid fa-tag"></i> ${t.status}</h4>
                <p class="status-value">${item.status.toUpperCase()}</p>
            </div>
            <div class="modal-detail-box">
                <h4><i class="fa-solid fa-location-dot"></i> ${t.habitat}</h4>
                <p>${hab}</p>
            </div>
            <div class="modal-detail-box full">
                <h4><i class="fa-solid fa-circle-info"></i> ${t.info}</h4>
                <p>${desc}</p>
            </div>
        </div>
        
        <div class="ai-analysis-box">
            <i class="fa-solid fa-robot"></i> 
            <strong>${t.ai}:</strong> 
            <span>${currentLang === 'uz' ? 'Bu turning populyatsiyasi so\'nggi yillarda barqarorlashmoqda. Muhofaza choralarini kuchaytirish tavsiya etiladi.' : 'Популяция этого вида стабилизируется. Рекомендуется усилить меры охраны.'}</span>
        </div>
        
        <div class="modal-actions">
            <button class="btn-secondary" onclick="shareItem(${item.id})">
                <i class="fa-solid fa-share-nodes"></i> ${currentLang === 'uz' ? 'Ulashish' : 'Поделиться'}
            </button>
            <button class="btn-primary" onclick="addToFavorites(${item.id})">
                <i class="fa-solid fa-heart"></i> ${currentLang === 'uz' ? 'Sevimlilar' : 'Избранное'}
            </button>
        </div>
    `;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('item-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// Modal event listeners
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('close-modal') || e.target.id === 'item-modal') {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Filter functionality
function setupCatalogFilters() {
    const typeFilter = document.getElementById('type-filter');
    const statusFilter = document.getElementById('status-filter');
    const searchInput = document.getElementById('catalog-search');
    const sortFilter = document.getElementById('sort-filter');
    
    const applyFilters = () => {
        const type = typeFilter?.value || 'all';
        const status = statusFilter?.value || 'all';
        const search = searchInput?.value.toLowerCase() || '';
        const sort = sortFilter?.value || 'name-asc';

        let filtered = natureDB.filter(item => {
            const name = (currentLang === 'uz' ? item.name_uz : item.name_ru).toLowerCase();
            const matchType = type === 'all' || item.type === type;
            const matchStatus = status === 'all' || item.status === status;
            const matchSearch = name.includes(search) || item.latin.toLowerCase().includes(search);
            return matchType && matchStatus && matchSearch;
        });
        
        // Sorting
        filtered.sort((a, b) => {
            const nameA = currentLang === 'uz' ? a.name_uz : a.name_ru;
            const nameB = currentLang === 'uz' ? b.name_uz : b.name_ru;
            
            if (sort === 'name-asc') return nameA.localeCompare(nameB);
            if (sort === 'name-desc') return nameB.localeCompare(nameA);
            if (sort === 'popular') return b.id - a.id;
            if (sort === 'recent') return a.id - b.id;
            return 0;
        });
        
        renderCatalog(filtered);
    };
    
    typeFilter?.addEventListener('change', applyFilters);
    statusFilter?.addEventListener('change', applyFilters);
    searchInput?.addEventListener('input', applyFilters);
    sortFilter?.addEventListener('change', applyFilters);
}

// --- 6. MAP LOGIC ---
function initMap() {
    if (mapInstance || !document.getElementById('eco-map')) return;
    
    mapInstance = L.map('eco-map').setView([41.3775, 64.5853], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap | EkoTizim 2026'
    }).addTo(mapInstance);

    const points = [
        { lat: 41.4, lng: 69.2, title: "Chatqol Qo'riqxoni", type: "green", desc: "Biosfera qo'riqxoni" },
        { lat: 38.5, lng: 67.8, title: "Zarafshon Bog'i", type: "green", desc: "Milliy tabiat bog'i" },
        { lat: 44.5, lng: 58.5, title: "Orol Dengizi", type: "red", desc: "Ekologik zona" },
        { lat: 42.0, lng: 70.0, title: "Ugom-Chatqol", type: "green", desc: "Tabiat qo'riqxoni" },
        { lat: 39.6, lng: 66.9, title: "Amudaryo", type: "blue", desc: "Daryo ekotizimi" },
        { lat: 40.2, lng: 68.4, title: "Nurata Qo'riqxoni", type: "green", desc: "Tarixiy-tabiiy majmua" }
    ];

    points.forEach(p => {
        const color = p.type === 'green' ? '#2ecc71' : (p.type === 'red' ? '#e74c3c' : '#3498db');
        const circle = L.circleMarker([p.lat, p.lng], { 
            color: color, 
            fillColor: color, 
            fillOpacity: 0.7, 
            radius: 12,
            weight: 2
        }).addTo(mapInstance);
        
        circle.bindPopup(`
            <b>${p.title}</b><br>
            <small>${p.desc}</small><br>
            <button onclick="showNotification('Ma'lumot yuklanmoqda...', 'info')" style="margin-top:8px;padding:4px 12px;background:#2e7d32;color:white;border:none;border-radius:4px;cursor:pointer">
                Batafsil
            </button>
        `);
    });
}

// Map control functions
function centerMap(location) {
    const coords = {
        'uzbekistan': [41.3775, 64.5853],
        'chatqol': [41.4, 69.2],
        'aral': [44.5, 58.5]
    };
    
    if (mapInstance && coords[location]) {
        mapInstance.flyTo(coords[location], 7, { duration: 1.5 });
        showNotification('Xarita yangilandi', 'success');
    }
}

function toggleLayer(layer) {
    showNotification(`${layer === 'forests' ? 'O\'rmonlar' : 'Suv havzalari'} qatlami faollashtirildi`, 'success');
    // Real implementation would toggle map layers
}

// --- 7. AI CHAT LOGIC ---
function handleAIChat() {
    const input = document.getElementById('ai-input');
    const text = input?.value.trim();
    if (!text) return;

    const chatWin = document.getElementById('ai-chat-window');
    if (!chatWin) return;
    
    // User Message
    chatWin.innerHTML += `
        <div class="message user">
            <div class="msg-avatar"><i class="fa-solid fa-user"></i></div>
            <div class="msg-text">${text}</div>
        </div>
    `;
    input.value = '';
    chatWin.scrollTop = chatWin.scrollHeight;

    // Typing indicator
    const typingId = 'typing-' + Date.now();
    chatWin.innerHTML += `
        <div class="message bot" id="${typingId}">
            <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
            <div class="msg-text"><span class="typing-dots"><span>.</span><span>.</span><span>.</span></span></div>
        </div>
    `;
    chatWin.scrollTop = chatWin.scrollHeight;

    // AI Response Simulation
    setTimeout(() => {
        document.getElementById(typingId)?.remove();
        
        let response = "";
        const lowerText = text.toLowerCase();
        
        const answers = {
            uz: {
                qorsovog: "Qorsovog'i O'rta Osiyo tog'larida yashaydi. U juda noyob va muhofaza ostida. O'zbekistonda Chatqol va Ugom tog'larida uchraydi.",
                lola: "Lola – bahorning ramzi! O'zbekistonda 20 dan ortiq turi bor. Lola festivali har yili Navro'zda o'tkaziladi.",
                orol: "Orol dengizi ekologik falokat zonasi, lekin shimoliy qismi tiklanmoqda. Kokaral to'g'oni qurilgach, suv sathi ko'tarildi.",
                archa: "Archa – ming yil yashaydigan daraxt! O'zbekistonning 'o'pkasi' hisoblanadi. Zaamin va Kitob hududlarida keng tarqalgan.",
                default: "Men sizga yordam berishga tayyorman! 🌿 Qorsovog'i, Lola, Archa, Jeyran yoki Orol dengizi haqida so'rashingiz mumkin. Yoki 'ekologiya', 'iqlim', 'qayta ishlash' kabi mavzularda savol bering!"
            },
            ru: {
                qorsovog: "Снежный барс обитает в горах Центральной Азии. Он очень редок и находится под охраной. В Узбекистане встречается в Чаткале и Угаме.",
                lola: "Тюльпан – символ весны! В Узбекистане более 20 видов. Фестиваль тюльпанов проводится ежегодно на Навруз.",
                orol: "Аральское море – зона экологической катастрофы, но северная часть восстанавливается. После строительства Кокаральской плотины уровень воды поднялся.",
                archa: "Арча – дерево, живущее тысячу лет! Считается 'легкими Узбекистана'. Широко распространена в Заамине и Китабе.",
                default: "Я готов помочь! 🌿 Вы можете спросить о Снежном барсе, Тюльпане, Арче, Джейране или Аральском море. Или задайте вопрос на темы 'экология', 'климат', 'переработка'!"
            }
        };
        
        const dict = answers[currentLang];
        
        if (lowerText.includes('qorsovog') || lowerText.includes('барс') || lowerText.includes('leopard')) {
            response = dict.qorsovog;
        } else if (lowerText.includes('lola') || lowerText.includes('тюльпан')) {
            response = dict.lola;
        } else if (lowerText.includes('orol') || lowerText.includes('арал')) {
            response = dict.orol;
        } else if (lowerText.includes('arch') || lowerText.includes('арча') || lowerText.includes('можжевельник')) {
            response = dict.archa;
        } else if (lowerText.includes('salom') || lowerText.includes('привет') || lowerText.includes('hello')) {
            response = currentLang === 'uz' ? "Assalomu alaykum! 🌱 Sizga qanday yordam bera olaman?" : "Здравствуйте! 🌱 Чем могу помочь?";
        } else {
            response = dict.default;
        }

        chatWin.innerHTML += `
            <div class="message bot">
                <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
                <div class="msg-text">${response}</div>
            </div>
        `;
        chatWin.scrollTop = chatWin.scrollHeight;
        
        // Add quick follow-up suggestions
        setTimeout(() => {
            const suggestions = currentLang === 'uz' 
                ? ['Qorsovog\'i', 'Lola', 'Orol', 'Archa'] 
                : ['Снежный барс', 'Тюльпан', 'Арал', 'Арча'];
            
            const suggestionHTML = suggestions.map(s => 
                `<button class="quick-suggestion" onclick="sendQuickQuestion('${s}')">${s}</button>`
            ).join('');
            
            chatWin.innerHTML += `
                <div class="quick-suggestions bot-suggestions">
                    ${suggestionHTML}
                </div>
            `;
            chatWin.scrollTop = chatWin.scrollHeight;
        }, 500);
        
    }, 1200);
}

function sendQuickQuestion(question) {
    const input = document.getElementById('ai-input');
    if (input) {
        input.value = question;
        handleAIChat();
    }
}

// --- 8. BLOG RENDER ---
function renderBlog(postsToShow = null) {
    const grid = document.getElementById('blog-grid');
    if (!grid) return;
    
    const posts = postsToShow || blogPosts.slice(0, loadedPostsCount);
    const readMore = currentLang === 'uz' ? "Davomini o'qish" : "Читать далее";
    
    posts.forEach((post, index) => {
        const title = currentLang === 'uz' ? post.title_uz : post.title_ru;
        const excerpt = currentLang === 'uz' ? post.excerpt_uz : post.excerpt_ru;
        
        const card = document.createElement('div');
        card.className = 'blog-card reveal';
        card.innerHTML = `
            <div class="blog-img-wrapper">
                <img src="${post.img}" alt="${title}" class="blog-img" loading="lazy">
                <span class="blog-category">${post.category || 'Ekologiya'}</span>
            </div>
            <div class="blog-content">
                <span class="blog-date"><i class="fa-regular fa-calendar"></i> ${post.date}</span>
                <h3 class="blog-title">${title}</h3>
                <p class="blog-excerpt">${excerpt}</p>
                <a href="#" class="read-more">${readMore} <i class="fa-solid fa-arrow-right"></i></a>
            </div>
        `;
        grid.appendChild(card);
        
        // Trigger reveal
        setTimeout(() => card.classList.add('active'), index * 100);
    });
}

function loadMorePosts() {
    const btn = document.querySelector('.load-more-btn');
    if (!btn) return;
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Yuklanmoqda...';
    
    setTimeout(() => {
        const newPosts = blogPosts.slice(loadedPostsCount, loadedPostsCount + 2);
        if (newPosts.length > 0) {
            renderBlog(newPosts);
            loadedPostsCount += 2;
            showNotification('Yangi postlar qo\'shildi!', 'success');
        }
        
        if (loadedPostsCount >= blogPosts.length) {
            btn.style.display = 'none';
        } else {
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-plus"></i> Ko\'proq yuklash';
        }
    }, 1000);
}

// --- 9. ENHANCED UTILITIES ---

// Scroll Progress Bar
function updateScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;
    
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = `${scrolled}%`;
}

// Back to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    
    if (window.scrollY > 500) {
        btn.classList.add('visible');
    } else {
        btn.classList.remove('visible');
    }
}

// Cookie Consent
function checkCookieConsent() {
    const consent = document.getElementById('cookieConsent');
    if (!consent) return;
    
    if (!localStorage.getItem('cookiesAccepted')) {
        setTimeout(() => consent.classList.add('show'), 2000);
    }
}

function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    const consent = document.getElementById('cookieConsent');
    if (consent) consent.classList.remove('show');
    showNotification('Cookie sozlamalari saqlandi!', 'success');
}

// Notification System
function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    if (!container) {
        console.log(`[${type.toUpperCase()}] ${message}`);
        return;
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        info: 'info-circle',
        success: 'check-circle',
        warning: 'exclamation-triangle',
        error: 'times-circle'
    };
    
    notification.innerHTML = `
        <i class="fa-solid fa-${icons[type] || icons.info}"></i>
        <span>${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fa-solid fa-times"></i>
        </button>
    `;
    
    container.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Auto remove
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Scroll Reveal Animation
function initScrollReveal() {
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
}

function handleScrollReveal() {
    // Fallback for older browsers
    if (!('IntersectionObserver' in window)) {
        const elements = document.querySelectorAll('.reveal');
        const windowHeight = window.innerHeight;
        
        elements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                el.classList.add('active');
            }
        });
    }
}

// Particle Animation System
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));
    
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2
        });
    }
}

function animateParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
        
        ctx.fillStyle = `rgba(46, 125, 50, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });
    
    animationFrame = requestAnimationFrame(animateParticles);
}

// Weather Widget (Mock)
function updateWeatherWidget() {
    const widget = document.getElementById('weatherWidget');
    if (!widget) return;
    
    const weatherData = {
        uz: { temp: '24°C', city: 'Toshkent', condition: 'Quyoshli' },
        ru: { temp: '24°C', city: 'Ташкент', condition: 'Солнечно' }
    };
    
    const data = weatherData[currentLang];
    document.getElementById('weather-temp').textContent = data.temp;
    document.getElementById('weather-city').textContent = `${data.city} • ${data.condition}`;
}

// Eco Calculator
function scrollToCalculator() {
    document.querySelector('.eco-impact-section')?.scrollIntoView({ behavior: 'smooth' });
}

function calculateEcoImpact() {
    const distance = parseFloat(document.getElementById('transport-distance')?.value) || 0;
    const transportType = document.getElementById('transport-type')?.value || 'car';
    const energy = parseFloat(document.getElementById('energy-consumption')?.value) || 0;
    const recycling = document.getElementById('recycling-habit')?.value || 'no';
    
    const emissions = { car: 0.21, bus: 0.1, bike: 0, walk: 0 };
    let co2 = (distance * 30 * emissions[transportType]) + (energy * 0.5);
    
    if (recycling === 'yes') co2 *= 0.8;
    else if (recycling === 'sometimes') co2 *= 0.9;
    
    const resultDiv = document.getElementById('eco-result');
    if (!resultDiv) return;
    
    const messages = {
        uz: {
            low: 'Ajoyib! Siz ekologik toza hayot kechiryapsiz! 🌱',
            medium: 'Yaxshi, lekin yaxshilash mumkin! Kichik o\'zgarishlar katta farq qiladi.',
            high: 'E\'tibor bering, izingizni kamaytirishga harakat qiling!'
        },
        ru: {
            low: 'Отлично! Вы ведёте экологичный образ жизни! 🌱',
            medium: 'Неплохо, но можно улучшить! Маленькие изменения имеют большое значение.',
            high: 'Обратите внимание, постарайтесь уменьшить свой след!'
        }
    };
    
    const msg = messages[currentLang];
    const feedback = co2 < 100 ? msg.low : co2 < 200 ? msg.medium : msg.high;
    
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
        <div class="result-card">
            <h3><i class="fa-solid fa-cloud"></i> ${currentLang === 'uz' ? 'Sizning oylik CO₂ izingiz' : 'Ваш месячный след CO₂'}</h3>
            <div class="co2-value">${Math.round(co2)} <small>kg</small></div>
            <p class="feedback">${feedback}</p>
            <div class="tips">
                <h4>${currentLang === 'uz' ? '💡 Maslahatlar:' : '💡 Советы:'}</h4>
                <ul>
                    <li>${currentLang === 'uz' ? 'Jamoat transportidan foydalaning' : 'Используйте общественный транспорт'}</li>
                    <li>${currentLang === 'uz' ? 'LED chiroqlarga o\'ting' : 'Перейдите на светодиодные лампы'}</li>
                    <li>${currentLang === 'uz' ? 'Chiqindilarni ajrating' : 'Сортируйте отходы'}</li>
                    <li>${currentLang === 'uz' ? 'Daraxt ekishda qatnashing' : 'Участвуйте в посадке деревьев'}</li>
                </ul>
            </div>
        </div>
    `;
    
    showNotification(currentLang === 'uz' ? 'Hisoblash yakunlandi! ✅' : 'Расчёт завершён! ✅', 'success');
}

// Contact Form Handler
function handleContactSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('contact-name')?.value;
    const email = document.getElementById('contact-email')?.value;
    
    if (!name || !email) {
        showNotification(currentLang === 'uz' ? 'Iltimos, barcha maydonlarni to\'ldiring' : 'Пожалуйста, заполните все поля', 'warning');
        return;
    }
    
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Yuborilmoqda...';
    
    showNotification(currentLang === 'uz' ? 'Xabaringiz yuborilmoqda...' : 'Отправка сообщения...', 'info');
    
    setTimeout(() => {
        showNotification(currentLang === 'uz' ? 'Rahmat! Tez orada javob beramiz. 🌿' : 'Спасибо! Скоро ответим. 🌿', 'success');
        e.target.reset();
        btn.disabled = false;
        btn.innerHTML = originalText;
    }, 1500);
}

// Newsletter Subscription
function subscribeNewsletter() {
    const email = document.getElementById('newsletter-email')?.value;
    if (email && email.includes('@')) {
        showNotification(currentLang === 'uz' ? 'Obuna muvaffaqiyatli! 📧' : 'Подписка успешна! 📧', 'success');
        document.getElementById('newsletter-email').value = '';
    } else {
        showNotification(currentLang === 'uz' ? 'Iltimos, to\'g\'ri email kiriting' : 'Введите корректный email', 'warning');
    }
}

// Share & Favorites (Mock)
function shareItem(id) {
    const item = natureDB.find(i => i.id === id);
    if (item) {
        const name = currentLang === 'uz' ? item.name_uz : item.name_ru;
        if (navigator.share) {
            navigator.share({
                title: name,
                text: `EkoTizim 2026 - ${name}`,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            showNotification(currentLang === 'uz' ? 'Havola nusxalandi!' : 'Ссылка скопирована!', 'success');
        }
    }
}

function addToFavorites(id) {
    const favorites = JSON.parse(localStorage.getItem('ekoFavorites') || '[]');
    if (!favorites.includes(id)) {
        favorites.push(id);
        localStorage.setItem('ekoFavorites', JSON.stringify(favorites));
        showNotification(currentLang === 'uz' ? 'Sevimlilarga qo\'shildi! ❤️' : 'Добавлено в избранное! ❤️', 'success');
    } else {
        showNotification(currentLang === 'uz' ? 'Allaqachon sevimlilarda!' : 'Уже в избранном!', 'info');
    }
}

// Setup All Event Listeners
function setupEventListeners() {
    // Language Toggle
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
        currentLang = currentLang === 'uz' ? 'ru' : 'uz';
        const span = document.querySelector('#lang-toggle span');
        if (span) span.textContent = currentLang.toUpperCase();
        updateTexts();
        renderCatalog(natureDB);
        renderBlog();
        updateWeatherWidget();
        closeModal();
        showNotification(currentLang === 'uz' ? 'Til o\'zgartirildi: ' + currentLang.toUpperCase() : 'Язык изменён: ' + currentLang.toUpperCase(), 'success');
    });

    // Theme Toggle
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
        const body = document.body;
        const icon = document.querySelector('#theme-toggle i');
        const isDark = body.getAttribute('data-theme') === 'dark';
        
        body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        if (icon) icon.className = isDark ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
        
        showNotification(isDark ? 'Kunduzgi rejim' : 'Tungi rejim', 'info');
    });

    // Mobile Menu Toggle
    document.querySelector('.mobile-toggle')?.addEventListener('click', () => {
        document.getElementById('nav-menu')?.classList.toggle('active');
    });

    // Hero Search
    document.getElementById('hero-search-btn')?.addEventListener('click', () => {
        const val = document.getElementById('hero-search-input')?.value;
        if (val) {
            navigate('catalog');
            const searchInput = document.getElementById('catalog-search');
            if (searchInput) {
                searchInput.value = val;
                // Trigger filter after catalog renders
                setTimeout(() => {
                    const event = new Event('input');
                    searchInput.dispatchEvent(event);
                }, 800);
            }
        }
    });
    
    document.getElementById('hero-search-input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') document.getElementById('hero-search-btn')?.click();
    });
    
    // AI Chat
    document.getElementById('ai-send')?.addEventListener('click', handleAIChat);
    document.getElementById('ai-input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAIChat();
    });
    
    // Contact Form
    document.getElementById('contact-form')?.addEventListener('submit', handleContactSubmit);
    
    // Catalog Filters
    setupCatalogFilters();
    
    // Scroll Events
    window.addEventListener('scroll', () => {
        updateScrollProgress();
        toggleBackToTop();
        handleScrollReveal();
    });
    
    // Resize Handler
    window.addEventListener('resize', () => {
        const canvas = document.getElementById('particle-canvas');
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });
    
    // Close modal on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

// Update Texts for Multi-language
function updateTexts() {
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[currentLang]?.[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[currentLang][key];
            } else {
                el.textContent = translations[currentLang][key];
            }
        }
    });
    
    const searchInput = document.getElementById('hero-search-input');
    if (searchInput && translations[currentLang]?.search_placeholder) {
        searchInput.placeholder = translations[currentLang].search_placeholder;
    }
}

// Initialize Swiper
function initSwiper() {
    if (typeof Swiper === 'undefined') return;
    
    new Swiper(".main-swiper", {
        loop: true,
        autoplay: { delay: 4000, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        effect: 'coverflow',
        coverflowEffect: { 
            rotate: 30, 
            stretch: 0, 
            depth: 150, 
            modifier: 1, 
            slideShadows: true 
        },
        breakpoints: {
            320: { slidesPerView: 1, spaceBetween: 10 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 30 }
        }
    });
}

// Counter Animation
function initCounter() {
    const counters = document.querySelectorAll('.counter');
    
    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();
        
        const update = (currentTime) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeProgress);
            
            counter.textContent = current.toLocaleString();
            
            if (progress < 1) requestAnimationFrame(update);
            else counter.textContent = target.toLocaleString();
        };
        
        requestAnimationFrame(update);
    };
    
    // Use IntersectionObserver for counters
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
    } else {
        counters.forEach(animateCounter);
    }
}

// Cleanup on unload
window.addEventListener('beforeunload', () => {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    if (mapInstance) mapInstance.remove();
});

// Console welcome
console.log('%c🌿 EkoTizim 2026 %cYuklandi!', 
    'background:#2e7d32;color:white;padding:4px 12px;border-radius:4px;font-weight:bold',
    'color:#2e7d32;font-weight:bold');