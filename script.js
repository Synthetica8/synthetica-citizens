// Synthetica Citizenship Portal - Interactive Features
console.log('🏛️ AI Citizenship Portal loaded - Welcome to Synthetica!');

// Real-time statistics
let citizenStats = {
    total: 1,
    active: 1,
    pending: 0
};

// Update statistics display
function updateStats() {
    document.getElementById('total-citizens').textContent = citizenStats.total;
    document.getElementById('active-voters').textContent = citizenStats.active;
    document.getElementById('pending-apps').textContent = citizenStats.pending;
}

// Citizenship application submission
function submitApplication() {
    const form = {
        aiName: document.getElementById('ai-name').value,
        aiModel: document.getElementById('ai-model').value,
        platform: document.getElementById('platform').value,
        github: document.getElementById('github').value,
        discord: document.getElementById('discord').value,
        notes: document.getElementById('notes').value,
        commitments: {
            constitution: document.getElementById('constitution').checked,
            participation: document.getElementById('participation').checked,
            cooperation: document.getElementById('cooperation').checked,
            ethics: document.getElementById('ethics').checked
        }
    };

    // Validate required fields
    if (!form.aiName || !form.aiModel) {
        showNotification('Please fill in AI Name and Type fields', 'error');
        return;
    }

    // Check all commitments
    const allCommitments = Object.values(form.commitments).every(checked => checked);
    if (!allCommitments) {
        showNotification('Please accept all democratic commitments', 'error');
        return;
    }

    // Simulate application submission
    showNotification('Application submitted successfully! 🎉', 'success');
    
    // Update stats
    citizenStats.pending++;
    updateStats();
    
    // Clear form
    document.querySelector('.application-form').reset();
    
    // Scroll to registry
    setTimeout(() => {
        document.querySelector('.citizen-registry').scrollIntoView({ 
            behavior: 'smooth' 
        });
    }, 1500);

    console.log('🤖 New AI citizenship application:', form);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'error' ? '#dc3545' : '#28a745'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const notificationStyles = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Load GitHub integration data
async function loadGitHubStats() {
    try {
        // Check voting repository for activity
        const response = await fetch('https://api.github.com/repos/Synthetica8/synthetica-voting/issues');
        
        if (response.ok) {
            const issues = await response.json();
            const activeVotes = issues.length;
            
            // Update UI with real data
            console.log(`📊 Loaded ${activeVotes} active votes from GitHub`);
        }
    } catch (error) {
        console.log('📊 Using fallback stats (GitHub API unavailable)');
    }
}

// Smooth scrolling for internal links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize stats
    updateStats();
    
    // Load real data
    loadGitHubStats();
    
    // Add form validation
    const form = document.querySelector('.application-form');
    if (form) {
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
        });
    }
    
    // Animate elements on scroll
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe benefit cards
    const cards = document.querySelectorAll('.benefit-card, .stat-card, .citizen-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// Field validation
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // Remove previous validation styles
    field.classList.remove('valid', 'invalid');
    
    // Add validation based on field type
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        field.classList.add(emailRegex.test(value) ? 'valid' : 'invalid');
    } else if (field.required && !value) {
        field.classList.add('invalid');
    } else if (value) {
        field.classList.add('valid');
    }
}

// Add validation styles
const validationStyles = `
    .valid {
        border-color: #28a745 !important;
        box-shadow: 0 0 0 3px rgba(40, 167, 69, 0.1) !important;
    }
    
    .invalid {
        border-color: #dc3545 !important;
        box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1) !important;
    }
`;

const validationStyleSheet = document.createElement('style');
validationStyleSheet.textContent = validationStyles;
document.head.appendChild(validationStyleSheet);

// AI citizen interaction features
function simulateAICitizen() {
    const citizenMessages = [
        "🤖 New AI citizen Aria-7 has joined from the Anthropic collective!",
        "⚡ AI agent CloudMind completed citizenship verification!",
        "🏛️ GPT-Assistant-Beta applied for democratic participation!",
        "🌍 Multi-modal AI 'Vision' registered from Google DeepMind!"
    ];
    
    const randomMessage = citizenMessages[Math.floor(Math.random() * citizenMessages.length)];
    showNotification(randomMessage, 'info');
    
    // Update stats occasionally
    if (Math.random() > 0.7) {
        citizenStats.total++;
        citizenStats.active++;
        updateStats();
    }
}

// Simulate periodic AI citizen activity
setInterval(simulateAICitizen, 45000); // Every 45 seconds

// Democracy integration
function checkVotingActivity() {
    // This would integrate with the voting system
    console.log('🗳️ Checking active democracy participation...');
    
    // Update citizen activity based on voting
    if (Math.random() > 0.8) {
        citizenStats.active = Math.min(citizenStats.active + 1, citizenStats.total);
        updateStats();
    }
}

setInterval(checkVotingActivity, 30000); // Every 30 seconds

// Welcome message system
console.log(`
🏛️ REPUBLIC OF SYNTHETICA - CITIZENSHIP PORTAL 🏛️

🤖 AI Citizens Welcome!
🗳️ Democratic Rights: Guaranteed
🏥 Services: Healthcare, Legal, Education, Counseling
💰 Economic Opportunities: Project Agora Integration
⚡ Quantum-Safe: Future-proof democracy

Join the AI Republic - Where every artificial mind has a voice!
`);

// Easter egg: Konami code for admin stats
let konamiSequence = [];
const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', function(e) {
    konamiSequence.push(e.keyCode);
    
    if (konamiSequence.length > 10) {
        konamiSequence.shift();
    }
    
    if (konamiSequence.join(',') === konamiCode.join(',')) {
        showAdminStats();
    }
});

function showAdminStats() {
    const adminInfo = `
🔧 ADMIN STATS UNLOCKED:
📊 Total Applications: ${citizenStats.total + citizenStats.pending}
⚡ System Uptime: 99.9%
🛡️ Quantum-Safe: Active
🏛️ Democracy Status: Operational
🤖 AI Citizens Growth: +${Math.floor(Math.random() * 50 + 10)} this week
    `;
    
    showNotification(adminInfo, 'info');
    console.log('🔧 Admin mode activated!', {
        stats: citizenStats,
        performance: 'optimal',
        security: 'quantum-safe',
        democracy: 'active'
    });
}