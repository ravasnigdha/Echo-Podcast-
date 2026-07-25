// Echo Podcast Application Script

let isPlaying = false;
let currentTrack = {
    title: "The AI Revolution: What's Next?",
    podcast: "The Daily Tech",
    cover: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=400&fit=crop"
};
let progressPercent = 35;

// Navigation Function
function navigateTo(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Deactivate all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Activate corresponding nav item
    const targetNav = document.querySelector(`.nav-item[href="#${pageId}"]`);
    if (targetNav) {
        targetNav.classList.add('active');
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Attach event listeners to sidebar nav links
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                const pageId = href.substring(1);
                navigateTo(pageId);
            }
        });
    });

    // Initialize audio progress ticker
    setInterval(() => {
        if (isPlaying) {
            progressPercent = (progressPercent + 0.3) % 100;
            const fill = document.getElementById('floating-player-progress');
            if (fill) {
                fill.style.width = `${progressPercent}%`;
            }
        }
    }, 1000);
});

// Show Podcast Detail Page
function showPodcastPage() {
    navigateTo('podcast-page');
}

// Go Back to Home Page
function goHome() {
    navigateTo('home-page');
}

// Library Tabs Switcher
function switchLibraryTab(tabId) {
    // Deactivate all library tab buttons
    document.querySelectorAll('.library-tab').forEach(btn => {
        btn.classList.remove('active');
    });

    // Hide all library content sections
    document.getElementById('library-subscribed').style.display = 'none';
    document.getElementById('library-saved').classList.remove('active');
    document.getElementById('library-history').classList.remove('active');

    // Activate selected button and view
    if (tabId === 'library-subscribed') {
        document.querySelector('.library-tab[data-tab="subscribed"]').classList.add('active');
        document.getElementById('library-subscribed').style.display = 'grid';
    } else if (tabId === 'library-saved') {
        document.querySelector('.library-tab[data-tab="saved"]').classList.add('active');
        document.getElementById('library-saved').classList.add('active');
    } else if (tabId === 'library-history') {
        document.querySelector('.library-tab[data-tab="history"]').classList.add('active');
        document.getElementById('library-history').classList.add('active');
    }
}

// Filter by Category
function filterByCategory(categoryName) {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.value = categoryName;
    }
}

// Audio Player Toggle Play
function togglePlay() {
    isPlaying = !isPlaying;
    const playIcon = document.getElementById('player-play-icon');
    if (playIcon) {
        playIcon.textContent = isPlaying ? '⏸' : '▶';
    }
}

// Play Episode Directly
function playEpisode(title, podcast, cover) {
    currentTrack = { title, podcast, cover };
    isPlaying = true;

    document.getElementById('player-title').textContent = title;
    document.getElementById('player-podcast').textContent = podcast;
    document.getElementById('player-cover').src = cover;
    document.getElementById('player-play-icon').textContent = '⏸';
    progressPercent = 0;
}