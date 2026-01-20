// ===== CONFIGURATION =====
const CONFIG = {
    siteName: "Essence of Hope",
    currentYear: new Date().getFullYear(),
    
    // Songs data
    songs: [
        {
            id: 1,
            title: "Andiuza za Mzindawo",
           file: "assets/audios/essence of hope audios/Andiuza-za-Mzindawo.mp3",
            genre: "Gospel",
            language: "Chichewa",
            duration: "4:12",
            featured: false
        },
        {
            id: 2,
            title: "Arise",
            file: "assets/audios/essence of hope audios/Arise.mp3",
            genre: "Gospel",
            language: "English",
            duration: "3:58",
            featured: true
        },
        {
            id: 3,
            title: "Imvani",
            file: "assets/audios/essence of hope audios/Imvani.mp3",
            genre: "Gospel",
            language: "Chichewa",
            duration: "4:30",
            featured: false
        },
        {
            id: 4,
            title: "Keep your Lamps",
            file: "assets/audios/essence of hope audios/Keep-your-Lamps.mp3",
            genre: "Spiritual",
            language: "English",
            duration: "5:15",
            featured: true
        },
        {
            id: 5,
            title: "King Jesus",
            file: "assets/audios/essence of hope audios/King-Jesus.mp3",
            genre: "Gospel",
            language: "English",
            duration: "3:45",
            featured: false
        },
        {
            id: 6,
            title: "Mlungu ndiye thandizo",
            file: "assets/audios/essence of hope audios/Mlungu-ndiye-thandizo.mp3",
            genre: "Gospel",
            language: "Chichewa",
            duration: "4:22",
            featured: true
        },
        {
            id: 7,
            title: "Namondwe",
            file: "assets/audios/essence of hope audios/Namondwe.mp3",
            genre: "Traditional",
            language: "Chichewa",
            duration: "4:05",
            featured: false
        },
        {
            id: 8,
            title: "Ndine wanune",
            file: "assets/audios/essence of hope audios/Ndine-wanune .mp3",
            genre: "Spiritual",
            language: "Chichewa",
            duration: "3:50",
            featured: false
        },
        {
            id: 9,
            title: "Oh sing praises",
            file: "assets/audios/essence of hope audios/Oh-sing-praises.mp3",
            genre: "Worship",
            language: "English",
            duration: "4:18",
            featured: false
        },
        {
            id: 10,
            title: "Plenty good Room",
            file: "assets/audios/essence of hope audios/Plenty-good-Room.mp3",
            genre: "Spiritual",
            language: "English",
            duration: "4:40",
            featured: false
        },
        {
            id: 11,
            title: "Posachedwa",
            file: "assets/audios/essence of hope audios/Posachedwa.mp3",
            genre: "Traditional",
            language: "Chichewa",
            duration: "3:55",
            featured: false
        },
        {
            id: 12,
            title: "Yesu mfumu ya chikondi",
            file: "assets/audios/essence of hope audios/Yesu-mfumu-ya-chikondi.mp3",
            genre: "Worship",
            language: "Chichewa",
            duration: "4:25",
            featured: true
        }
    ],
    
    // Members data
    members: [
        {
            id: 1,
            name: "Esmie Kubwalo",
            role: "Soprano",
            bio: "5+ years of gospel singing experience",
            image: "assets/images/members/sarah.jpg"
        },
        {
            id: 2,
            name: "Limbikani Jamali",
            role: "Tenor",
            bio: "5+ years of gospel singing experience",
            image: "assets/images/members/james.jpg"
        },
        {
            id: 3,
            name: "Mphatso Banda",
            role: "Alto",
            bio: "5+ years of gospel singing experience",
            image: "assets/images/members/grace.jpg"
        },
        {
            id: 4,
            name: "William Ambali",
            role: "Bass",
            bio: "5+ years of gospel singing experience",
            image: "assets/images/members/david.jpg"
        }
    ],
    
    // Events data
    events: [
        {
            id: 1,
            title: "Friday concert",
            date: "2024-03-15",
            time: "10:00 AM",
            location: "Zimbabwe",
            description: "Vesper concert"
        },
        {
            id: 2,
            title: "Saturday performance",
            date: "2024-03-22",
            time: "6:00 PM",
            location: "zimbabwe",
            description: "Zimbabwe Big Sabath"
        },
        {
            id: 3,
            title: "Empty",
            date: "not set",
            time: "not set",
            location: "not set",
            description: "not set"
        }
    ]
};

// ===== GLOBAL VARIABLES =====
let currentAudio = null;
let currentTrackIndex = 0;
let isPlaying = false;
let audioContext = null;

// ===== DOM ELEMENTS =====
const elements = {
    // Navigation
    themeToggle: document.getElementById('themeToggle'),
    menuToggle: document.getElementById('menuToggle'),
    searchBtn: document.getElementById('searchBtn'),
    searchOverlay: document.getElementById('searchOverlay'),
    searchClose: document.getElementById('searchClose'),
    searchInput: document.getElementById('searchInput'),
    searchResults: document.getElementById('searchResults'),
    
    // Audio Player
    featuredAudio: document.getElementById('featured-audio'),
    playPauseBtn: document.querySelector('.play-pause'),
    prevBtn: document.querySelector('.prev'),
    nextBtn: document.querySelector('.next'),
    volumeSlider: document.querySelector('.volume-slider'),
    progressFill: document.querySelector('.progress-fill'),
    currentTimeEl: document.querySelector('.current-time'),
    durationEl: document.querySelector('.duration'),
    
    // Other
    backToTop: document.getElementById('backToTop'),
    audioModal: document.getElementById('audioModal'),
    modalClose: document.getElementById('modalClose'),
    modalPlayer: document.getElementById('modalPlayer'),
    musicGrid: document.getElementById('musicGrid'),
    membersGrid: document.getElementById('membersGrid'),
    newsletterForm: document.getElementById('newsletterForm'),
    currentYear: document.getElementById('currentYear')
};

// ===== THEME MANAGEMENT =====
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = elements.themeToggle.querySelector('i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// ===== NAVIGATION =====
function initNavigation() {
    // Mobile menu toggle
    if (elements.menuToggle) {
        elements.menuToggle.addEventListener('click', () => {
            const navMenu = document.querySelector('.nav-menu');
            navMenu.classList.toggle('active');
        });
    }
    
    // Search functionality
    if (elements.searchBtn) {
        elements.searchBtn.addEventListener('click', () => {
            elements.searchOverlay.classList.add('active');
            elements.searchInput.focus();
        });
    }
    
    if (elements.searchClose) {
        elements.searchClose.addEventListener('click', () => {
            elements.searchOverlay.classList.remove('active');
            elements.searchInput.value = '';
            elements.searchResults.innerHTML = '';
        });
    }
    
    // Search input handler
    if (elements.searchInput) {
        elements.searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            if (query.length > 2) {
                performSearch(query);
            } else {
                elements.searchResults.innerHTML = '';
            }
        });
    }
    
    // Close search on escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.searchOverlay.classList.contains('active')) {
            elements.searchOverlay.classList.remove('active');
            elements.searchInput.value = '';
            elements.searchResults.innerHTML = '';
        }
    });
}

function performSearch(query) {
    const results = [];
    
    // Search songs
    CONFIG.songs.forEach(song => {
        if (song.title.toLowerCase().includes(query) || 
            song.genre.toLowerCase().includes(query) ||
            song.language.toLowerCase().includes(query)) {
            results.push({
                type: 'song',
                title: song.title,
                genre: song.genre,
                url: `repertoire.html#song-${song.id}`
            });
        }
    });
    
    // Search members
    CONFIG.members.forEach(member => {
        if (member.name.toLowerCase().includes(query) || 
            member.role.toLowerCase().includes(query)) {
            results.push({
                type: 'member',
                title: member.name,
                role: member.role,
                url: `about.html#member-${member.id}`
            });
        }
    });
    
    // Search events
    CONFIG.events.forEach(event => {
        if (event.title.toLowerCase().includes(query) || 
            event.location.toLowerCase().includes(query)) {
            results.push({
                type: 'event',
                title: event.title,
                date: event.date,
                url: `events.html#event-${event.id}`
            });
        }
    });
    
    displaySearchResults(results);
}

function displaySearchResults(results) {
    if (results.length === 0) {
        elements.searchResults.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>No results found</p>
            </div>
        `;
        return;
    }
    
    const html = results.map(result => `
        <a href="${result.url}" class="search-result">
            <div class="result-icon">
                <i class="fas fa-${result.type === 'song' ? 'music' : 
                                 result.type === 'member' ? 'user' : 'calendar'}"></i>
            </div>
            <div class="result-content">
                <h5>${result.title}</h5>
                <p>${result.type === 'song' ? `${result.genre} Song` : 
                     result.type === 'member' ? result.role : 
                     `Event on ${result.date}`}</p>
            </div>
            <i class="fas fa-chevron-right"></i>
        </a>
    `).join('');
    
    elements.searchResults.innerHTML = html;
}

// ===== AUDIO PLAYER =====
class AudioPlayer {
    constructor() {
        this.audio = elements.featuredAudio;
        this.currentTrack = CONFIG.songs[4]; // King Jesus as default
        this.isPlaying = false;
        this.volume = 0.8;
        
        this.init();
    }
    
    init() {
        // Set initial volume
        this.audio.volume = this.volume;
        
        // Event listeners
        if (elements.playPauseBtn) {
            elements.playPauseBtn.addEventListener('click', () => this.togglePlay());
        }
        
        if (elements.prevBtn) {
            elements.prevBtn.addEventListener('click', () => this.prevTrack());
        }
        
        if (elements.nextBtn) {
            elements.nextBtn.addEventListener('click', () => this.nextTrack());
        }
        
        if (elements.volumeSlider) {
            elements.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value / 100));
        }
        
        // Audio events
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.nextTrack());
        this.audio.addEventListener('loadedmetadata', () => {
            if (elements.durationEl) {
                elements.durationEl.textContent = this.formatTime(this.audio.duration);
            }
        });
        
        // Progress bar click
        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
            progressBar.addEventListener('click', (e) => {
                const rect = progressBar.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                this.audio.currentTime = pos * this.audio.duration;
                this.updateProgress();
            });
        }
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    play() {
        this.audio.play();
        this.isPlaying = true;
        if (elements.playPauseBtn) {
            elements.playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
    }
    
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        if (elements.playPauseBtn) {
            elements.playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    }
    
    playTrack(track) {
        this.currentTrack = track;
        this.audio.src = track.file;
        this.audio.load();
        this.play();
        this.updateTrackInfo();
    }
    
    prevTrack() {
        const currentIndex = CONFIG.songs.findIndex(song => song.id === this.currentTrack.id);
        const prevIndex = (currentIndex - 1 + CONFIG.songs.length) % CONFIG.songs.length;
        this.playTrack(CONFIG.songs[prevIndex]);
    }
    
    nextTrack() {
        const currentIndex = CONFIG.songs.findIndex(song => song.id === this.currentTrack.id);
        const nextIndex = (currentIndex + 1) % CONFIG.songs.length;
        this.playTrack(CONFIG.songs[nextIndex]);
    }
    
    setVolume(value) {
        this.volume = value;
        this.audio.volume = value;
    }
    
    updateProgress() {
        if (!this.audio.duration) return;
        
        const progress = (this.audio.currentTime / this.audio.duration) * 100;
        if (elements.progressFill) {
            elements.progressFill.style.width = `${progress}%`;
        }
        
        if (elements.currentTimeEl) {
            elements.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
        }
    }
    
    updateTrackInfo() {
        // Update current track display
        const currentTrackEl = document.getElementById('current-track');
        if (currentTrackEl) {
            currentTrackEl.textContent = this.currentTrack.title;
        }
        
        // Update modal if open
        if (elements.audioModal.classList.contains('active')) {
            this.updateModalPlayer();
        }
    }
    
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    updateModalPlayer() {
        // This would update the modal player with current track info
        // Implementation depends on your modal structure
    }
}

// ===== MUSIC GRID =====
function initMusicGrid() {
    if (!elements.musicGrid) return;
    
    const featuredSongs = CONFIG.songs.filter(song => song.featured);
    
    const html = featuredSongs.map(song => `
        <div class="music-card" data-song-id="${song.id}">
            <div class="music-image">
                <img src="assets/images/album-cover.jpg" alt="${song.title}">
                <div class="play-overlay-small">
                    <i class="fas fa-play"></i>
                </div>
            </div>
            <div class="music-info">
                <h4>${song.title}</h4>
                <p>${song.genre} • ${song.language}</p>
                <div class="music-meta">
                    <span class="genre-tag">${song.genre}</span>
                    <span class="duration">${song.duration}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    elements.musicGrid.innerHTML = html;
    
    // Add click listeners to play songs
    document.querySelectorAll('.music-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.play-overlay-small')) return;
            
            const songId = parseInt(card.dataset.songId);
            const song = CONFIG.songs.find(s => s.id === songId);
            if (song && window.audioPlayer) {
                window.audioPlayer.playTrack(song);
            }
        });
    });
}

// ===== MEMBERS GRID =====
function initMembersGrid() {
    if (!elements.membersGrid) return;
    
    const html = CONFIG.members.map(member => `
        <div class="member-card">
            <div class="member-image">
                <img src="${member.image}" alt="${member.name}">
                <span class="member-role">${member.role}</span>
            </div>
            <div class="member-info">
                <h4>${member.name}</h4>
                <p>${member.bio}</p>
                <div class="member-social">
                    <a href="#"><i class="fab fa-facebook"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                    <a href="#"><i class="fab fa-twitter"></i></a>
                </div>
            </div>
        </div>
    `).join('');
    
    elements.membersGrid.innerHTML = html;
}

// ===== EVENTS SLIDER =====
function initEventsSlider() {
    const eventsSlider = document.querySelector('.events-slider');
    if (!eventsSlider) return;
    
    const swiper = new Swiper('.events-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });
    
    // Populate events
    const eventsWrapper = document.querySelector('.swiper-wrapper');
    if (eventsWrapper) {
        const html = CONFIG.events.map(event => `
            <div class="swiper-slide">
                <div class="event-card">
                    <div class="event-image">
                        <img src="assets/images/event-${event.id}.jpg" alt="${event.title}">
                    </div>
                    <div class="event-content">
                        <span class="event-date">${formatDate(event.date)}</span>
                        <h4>${event.title}</h4>
                        <p class="event-location">
                            <i class="fas fa-map-marker-alt"></i> ${event.location}
                        </p>
                        <p>${event.description}</p>
                        <div class="event-actions">
                            <span class="event-time">${event.time}</span>
                            <a href="events.html#event-${event.id}" class="btn btn-outline">Details</a>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        
        eventsWrapper.innerHTML = html;
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
    });
}

// ===== TESTIMONIALS SLIDER =====
function initTestimonialsSlider() {
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (!testimonialSlider) return;
    
    new Swiper('.testimonial-slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
        },
    });
}

// ===== NEWSLETTER FORM =====
function initNewsletter() {
    if (!elements.newsletterForm) return;
    
    elements.newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        
        // In a real application, you would send this to your server
        console.log('Subscribed email:', email);
        
        // Show success message
        alert('Thank you for subscribing to Essence of Hope updates!');
        e.target.reset();
    });
}

// ===== BACK TO TOP =====
function initBackToTop() {
    if (!elements.backToTop) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            elements.backToTop.classList.add('visible');
        } else {
            elements.backToTop.classList.remove('visible');
        }
    });
    
    elements.backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== ANIMATED COUNTERS =====
function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.count);
                const duration = 2000; // 2 seconds
                const step = target / (duration / 16); // 60fps
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 16);
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// ===== CURRENT YEAR =====
function updateCurrentYear() {
    if (elements.currentYear) {
        elements.currentYear.textContent = CONFIG.currentYear;
    }
}

// ===== INITIALIZE EVERYTHING =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme
    initTheme();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize audio player
    window.audioPlayer = new AudioPlayer();
    
    // Initialize components
    initMusicGrid();
    initMembersGrid();
    initEventsSlider();
    initTestimonialsSlider();
    initNewsletter();
    initBackToTop();
    initCounters();
    updateCurrentYear();
    
    // Event listeners
    if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Close modal
    if (elements.modalClose) {
        elements.modalClose.addEventListener('click', () => {
            elements.audioModal.classList.remove('active');
        });
    }
    
    // Close modal on outside click
    elements.audioModal.addEventListener('click', (e) => {
        if (e.target === elements.audioModal) {
            elements.audioModal.classList.remove('active');
        }
    });
    
    // Add scroll-to functionality
    document.querySelectorAll('.scroll-to').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export for use in other files
window.EssenceOfHope = {
    config: CONFIG,
    player: window.audioPlayer,
    utils: {
        debounce,
        throttle
    }
};