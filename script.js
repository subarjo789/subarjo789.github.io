// ===== PORTFOLIO WEBSITE JAVASCRIPT =====
// File: script.js
// Terpisah dari HTML dan CSS

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== SET CURRENT YEAR =====
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // ===== MOBILE MENU TOGGLE =====
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;
    
    if (menuToggle && navMenu && menuIcon) {
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            navMenu.classList.toggle('active');
            menuIcon.classList.toggle('fa-times');
            menuIcon.classList.toggle('fa-bars');
        });
    }
    
    // ===== SMOOTH SCROLLING =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    if (menuIcon) {
                        menuIcon.classList.remove('fa-times');
                        menuIcon.classList.add('fa-bars');
                    }
                }
            }
        });
    });
    
    // ===== NAVBAR SCROLL EFFECT =====
    const nav = document.querySelector('nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
    
    // ===== FORM SUBMISSION =====
    const messageForm = document.getElementById('messageForm');
    if (messageForm) {
        messageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !message) {
                showNotification('Please fill in all fields!', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address!', 'error');
                return;
            }
            
            showNotification('Thank you for your message! I\'ll get back to you soon.', 'success');
            messageForm.reset();
        });
    }
    
    // ===== NOTIFICATION FUNCTION =====
    function showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            animation: slideIn 0.3s ease-out;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        `;
        
        if (type === 'success') {
            notification.style.backgroundColor = '#4CAF50';
        } else if (type === 'error') {
            notification.style.backgroundColor = '#F44336';
        } else {
            notification.style.backgroundColor = '#6C63FF';
        }
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            margin-left: 15px;
            padding: 0 5px;
        `;
        
        closeBtn.addEventListener('click', function() {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        });
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease-out';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, 3000);
    }
    
    // ===== COPY TO CLIPBOARD =====
    const copyableElements = document.querySelectorAll('.copyable');
    
    copyableElements.forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const textToCopy = this.dataset.copy || this.textContent.trim();
            
            navigator.clipboard.writeText(textToCopy)
                .then(() => {
                    const originalHTML = this.innerHTML;
                    const originalColor = this.style.color;
                    
                    this.innerHTML = `Copied! ✓ <i class="fas fa-check-circle"></i>`;
                    this.style.color = '#4CAF50';
                    
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                        this.style.color = originalColor;
                    }, 2000);
                    
                    showNotification('Copied to clipboard!', 'success');
                })
                .catch(err => {
                    console.error('Failed to copy: ', err);
                    // Fallback
                    const textArea = document.createElement('textarea');
                    textArea.value = textToCopy;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textArea);
                    
                    showNotification('Copied to clipboard!', 'success');
                });
        });
    });
    
    // ===== PAKSA SOCIAL MEDIA BISA DIKLIK =====
    function forceSocialLinksClickable() {
        const socialLinks = document.querySelectorAll('.social-icons a');
        
        socialLinks.forEach(link => {
            // Set style paksa
            link.style.cursor = 'pointer';
            link.style.pointerEvents = 'auto';
            link.style.position = 'relative';
            link.style.zIndex = '9999';
            
            // Clone dan replace untuk hapus event listener lama
            const newLink = link.cloneNode(true);
            link.parentNode.replaceChild(newLink, link);
            
            // Tambah event listener baru
            newLink.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const href = this.getAttribute('href');
                if (href && href !== '#' && href !== '') {
                    if (href.startsWith('mailto:')) {
                        window.location.href = href;
                    } else {
                        window.open(href, '_blank');
                    }
                }
                return false;
            });
        });
    }
    
    // Panggil fungsi paksa
    forceSocialLinksClickable();
    
    // Panggil lagi setelah 1 detik (untuk jaga-jaga)
    setTimeout(forceSocialLinksClickable, 1000);
    
    // ===== TYPEWRITER EFFECT =====
    const greetingText = "Hi there! I'm";
    const greetingElement = document.querySelector('.greeting');
    
    if (greetingElement && !greetingElement.classList.contains('animated')) {
        greetingElement.classList.add('animated');
        
        let i = 0;
        function typeWriter() {
            if (i < greetingText.length) {
                greetingElement.textContent += greetingText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(() => {
            greetingElement.textContent = '';
            typeWriter();
        }, 500);
    }
    
    console.log('✅ Portfolio website loaded!');
    console.log('✅ Social media links are clickable!');
});