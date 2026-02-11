/**
 * ALLEN ALOSIYAS - PORTFOLIO LOGIC
 * Features: Mode Toggle, Typing Effect, Scroll Reveal
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. TWO-MODE THEME TOGGLE (Purple & Cyan)
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check if user has a saved preference in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
        updateToggleText(savedTheme);
    }

    toggleBtn.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        
        if (currentTheme === 'cyan') {
            // Switch to Purple (Default)
            body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'purple');
            updateToggleText('purple');
        } else {
            // Switch to Cyan
            body.setAttribute('data-theme', 'cyan');
            localStorage.setItem('theme', 'cyan');
            updateToggleText('cyan');
        }
    });

    function updateToggleText(theme) {
        toggleBtn.innerHTML = theme === 'cyan' ? '🟢 Cyan Mode' : '🟣 Purple Mode';
    }


    // 2. DYNAMIC TYPING EFFECT
    const typingText = document.getElementById('typing-text');
    const professions = [
        "Backend Developer", 
        "Frontend Developer", 
        "MSc Computer Science Student",
        "Problem Solver"
    ];
    
    let professionIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 150;

    function type() {
        const currentWord = professions[professionIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Deleting speed
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150; // Typing speed
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at the end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            professionIndex = (professionIndex + 1) % professions.length;
            typeSpeed = 500; // Pause before next word
        }

        setTimeout(type, typeSpeed);
    }

    // Start typing effect
    type();


    // 3. SCROLL REVEAL ANIMATION (For Project Cards)
    // Elements move up as you scroll down
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const projectCards = document.querySelectorAll('.card');
    projectCards.forEach(card => {
        // Initial state for animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });

});