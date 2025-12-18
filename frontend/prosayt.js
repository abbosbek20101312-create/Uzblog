// API URL (o'zingizning backend manzilingizni qo'ying)
const API_URL = 'http://localhost:5000/api';

// DOM elementlari
const postsContainer = document.getElementById('posts-container');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
const totalPostsEl = document.getElementById('total-posts');
const totalAuthorsEl = document.getElementById('total-authors');
const totalViewsEl = document.getElementById('total-views');

// Statistikani yangilash
function updateStats() {
    totalPostsEl.textContent = '25';
    totalAuthorsEl.textContent = '8';
    totalViewsEl.textContent = '12450';
}

// Postlarni yuklash
async function loadPosts(searchTerm = '') {
    try {
        // Haqiqiy API ulanganda:
        // const response = await fetch(`${API_URL}/posts${searchTerm ? `?search=${searchTerm}` : ''}`);
        // const posts = await response.json();
        
        // Demo ma'lumotlar
        const posts = [
            {
                id: 1,
                title: 'JavaScriptda Asinxron Dasturlash',
                excerpt: 'Promise, async/await va callback funktsiyalari haqida to\'liq qo\'llanma.',
                category: 'Dasturlash',
                date: '2024-03-15',
                views: 1245,
                author: 'Ali Valiyev',
                image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
            },
            {
                id: 2,
                title: 'Sun\'iy Intellekt Kelajagi',
                excerpt: 'AI texnologiyalari qanday rivojlanmoqda va bizni nima kutmoqda?',
                category: 'Texnologiya',
                date: '2024-03-14',
                views: 987,
                author: 'Dilnoza Xo\'jayeva',
                image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
            },
            {
                id: 3,
                title: 'Startup Yaratish: Boshlang\'ich Qadamlar',
                excerpt: 'Muvaffaqiyatli startup qanday yaratiladi? Asosiy xatolar va maslahatlar.',
                category: 'Biznes',
                date: '2024-03-13',
                views: 754,
                author: 'Javohir Toshmatov',
                image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
            },
            {
                id: 4,
                title: 'React.js - Zamonaviy Veb Dasturlash',
                excerpt: 'React kutubxonasini o\'rganish uchun boshlang\'ich qo\'llanma.',
                category: 'Dasturlash',
                date: '2024-03-12',
                views: 1123,
                author: 'Maftuna Karimova',
                image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
            }
        ];

        // Filtrlash (agar search bo'lsa)
        const filteredPosts = searchTerm 
            ? posts.filter(post => 
                post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
              )
            : posts;

        // Postlarni chiqarish
        displayPosts(filteredPosts);
        
    } catch (error) {
        console.error('Xatolik yuz berdi:', error);
        postsContainer.innerHTML = `
            <div class="error">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Maqolalar yuklanmadi. Iltimos, keyinroq urinib ko'ring.</p>
            </div>
        `;
    }
}

// Postlarni ekranga chiqarish
function displayPosts(posts) {
    if (posts.length === 0) {
        postsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>Hech qanday maqola topilmadi</p>
            </div>
        `;
        return;
    }

    postsContainer.innerHTML = posts.map(post => `
        <article class="post-card">
            <img src="${post.image}" alt="${post.title}" class="post-image">
            <div class="post-content">
                <div class="post-meta">
                    <span class="post-category">${post.category}</span>
                    <span class="post-date">${formatDate(post.date)}</span>
                </div>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-footer">
                    <div class="post-author">
                        <i class="fas fa-user"></i>
                        <span>${post.author}</span>
                    </div>
                    <div class="post-views">
                        <i class="fas fa-eye"></i>
                        <span>${post.views}</span>
                    </div>
                    <a href="single-post.html?id=${post.id}" class="read-more">O'qish</a>
                </div>
            </div>
        </article>
    `).join('');
}

// Sana formatlash
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('uz-UZ', options);
}

// Qidiruv funktsiyasi
function handleSearch() {
    const searchTerm = searchInput.value.trim();
    loadPosts(searchTerm);
}

// Mobile menu
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
}

// Category filtrlash
function setupCategoryFilters() {
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            searchInput.value = category;
            handleSearch();
        });
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Dastlabki yuklash
    loadPosts();
    updateStats();
    
    // Event listener'lar
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Mobile menu yopish
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-container')) {
            navMenu.classList.remove('active');
        }
    });
    
    // Category filtrlash
    setupCategoryFilters();
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                navMenu.classList.remove('active');
            }
        });
    });
});

// Notification funktsiyasi
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}