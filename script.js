// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to dark mode
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    body.classList.add('light-mode');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLightMode = body.classList.contains('light-mode');
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
});

// Search Functionality
const searchBox = document.getElementById('searchBox');
const projectCards = document.querySelectorAll('.project-card');
const filterButtons = document.querySelectorAll('.filter-btn');

function filterProjects() {
    const searchTerm = searchBox.value.toLowerCase();
    let activeFilter = 'all';

    filterButtons.forEach(btn => {
        if (btn.classList.contains('active')) {
            activeFilter = btn.getAttribute('data-filter');
        }
    });

    projectCards.forEach(card => {
        const projectName = card.querySelector('.project-name').textContent.toLowerCase();
        const projectDescription = card.querySelector('.project-description').textContent.toLowerCase();
        const tags = card.getAttribute('data-tags') || '';

        const matchesSearch = projectName.includes(searchTerm) || projectDescription.includes(searchTerm);
        const matchesFilter = activeFilter === 'all' || tags.includes(activeFilter);

        if (matchesSearch && matchesFilter) {
            card.classList.remove('hidden');
            card.classList.add('fade-in');
        } else {
            card.classList.add('hidden');
        }
    });
}

// Search event listeners
searchBox.addEventListener('input', filterProjects);
searchBox.addEventListener('keyup', filterProjects);

// Filter button event listeners
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterProjects();
    });
});

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Project card click animation
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Lazy load profile image
const avatar = document.querySelector('.avatar');
if (avatar) {
    avatar.addEventListener('load', function() {
        this.style.transition = 'transform 0.3s ease';
    });
}

console.log('Portfolio loaded successfully!');
