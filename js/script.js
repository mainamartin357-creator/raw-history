// Raw History - Main Script

function updateDateTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateElement = document.getElementById('current-date');
    const timeElement = document.getElementById('current-time');
    
    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString('en-US', options);
    }
    if (timeElement) {
        timeElement.textContent = now.toLocaleTimeString('en-US', { hour12: false });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    // Navigation active state
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            document.querySelectorAll('.main-nav a').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Click handlers for articles
    document.querySelectorAll('.feature-card, .article-item, .hero-main, .hero-side-item').forEach(item => {
        item.addEventListener('click', function() {
            alert('This would open the full article. Raw History - coming soon!');
        });
    });
    
    // Stats counter animation
    const statNumbers = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 1s ease';
                observer.unobserve(entry.target);
            }
        });
    });
    statNumbers.forEach(stat => observer.observe(stat));
    
    // Page load animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    console.log('RAW HISTORY - No Filters. No Bias. Just Truth.');
    console.log('Loaded at:', new Date().toLocaleString());
});

window.addEventListener('error', function(e) {
    console.error('Error:', e.message);
});
// Donation Modal Functions
function openDonationModal() {
    const modal = document.getElementById('donationModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeDonationModal() {
    const modal = document.getElementById('donationModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('donationModal');
    if (e.target === modal) {
        closeDonationModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeDonationModal();
    }
});

// Copy to clipboard
function copyToClipboard(text, button) {
    navigator.clipboard.writeText(text).then(() => {
        const message = button.nextElementSibling;
        if (message) {
            message.classList.add('show');
            button.textContent = 'Copied!';
            button.style.background = '#27ae60';
            setTimeout(() => {
                message.classList.remove('show');
                button.textContent = 'Copy';
                button.style.background = '';
            }, 2000);
        }
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}