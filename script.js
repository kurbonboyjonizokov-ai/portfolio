// ========== 1. СИЛЛИҚ СКРОЛЛ ==========
document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        var targetId = this.getAttribute('href');
        var target = document.querySelector(targetId);
        if (target) {
            var navHeight = document.getElementById('navbar').offsetHeight;
            var targetPosition = target.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            // Мобил менюни ёпиш
            var menu = document.querySelector('.nav-menu');
            menu.classList.remove('active');
        }
    });
});

// ========== 2. ГАМБУРГЕР МЕНЮ (МОБИЛ) ==========
var navToggle = document.querySelector('.nav-toggle');
var navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    // Иконкани ўзгартириш: ☰ ↔ ✕
    if (navMenu.classList.contains('active')) {
        navToggle.innerHTML = '&#10005;';
    } else {
        navToggle.innerHTML = '&#9776;';
    }
});

// Саҳифа бошқа жойга босилганда менюни ёпиш
document.addEventListener('click', function(e) {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.innerHTML = '&#9776;';
    }
});

// ========== 3. НАВБАР СКРОЛЛ ЭФФЕКТ ==========
var navbar = document.getElementById('navbar');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========== 4. ФОРМА ЮБОРИШ ==========
var contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var message = document.getElementById('message').value.trim();

    // Текшириш
    if (!name || !email || !message) {
        showMessage('Илтимос, барча майдонларни тўлдиринг!', 'error');
        return;
    }

    // Муваффақият хабари
    showMessage('Раҳмат, ' + name + '! Хабарингиз қабул қилинди. Тез орада жавоб бераман!', 'success');
    contactForm.reset();
});

// Хабар кўрсатиш функцияси
function showMessage(text, type) {
    // Эски хабарни ўчириш
    var oldMsg = document.querySelector('.form-message');
    if (oldMsg) oldMsg.remove();

    var msg = document.createElement('div');
    msg.className = 'form-message';
    msg.textContent = text;

    if (type === 'success') {
        msg.style.background = '#d4edda';
        msg.style.color = '#155724';
        msg.style.border = '1px solid #c3e6cb';
    } else {
        msg.style.background = '#f8d7da';
        msg.style.color = '#721c24';
        msg.style.border = '1px solid #f5c6cb';
    }

    msg.style.padding = '15px 20px';
    msg.style.borderRadius = '10px';
    msg.style.marginTop = '15px';
    msg.style.fontSize = '0.95rem';
    msg.style.fontWeight = '500';
    msg.style.textAlign = 'center';
    msg.style.animation = 'fadeInUp 0.4s ease';

    contactForm.appendChild(msg);

    // 5 сониядан кейин ўчириш
    setTimeout(function() {
        msg.style.opacity = '0';
        msg.style.transition = 'opacity 0.3s ease';
        setTimeout(function() { msg.remove(); }, 300);
    }, 5000);
}

// ========== 5. СКРОЛЛ АНИМАЦИЯ (fade-in) ==========
function handleScrollAnimation() {
    var elements = document.querySelectorAll('.project-card, .about-content, .contact-content, .contact-form');

    elements.forEach(function(el) {
        if (!el.classList.contains('fade-in')) {
            el.classList.add('fade-in');
        }

        var rect = el.getBoundingClientRect();
        var windowHeight = window.innerHeight;

        if (rect.top < windowHeight - 80) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);

// ========== 6. ФАОЛ МЕНЮНИ БЕЛГИЛАШ ==========
window.addEventListener('scroll', function() {
    var sections = document.querySelectorAll('section');
    var navLinks = document.querySelectorAll('.nav-menu a');
    var navHeight = navbar.offsetHeight;

    sections.forEach(function(section) {
        var top = section.offsetTop - navHeight - 100;
        var bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
            var currentId = section.getAttribute('id');
            navLinks.forEach(function(link) {
                link.style.color = '';
                if (link.getAttribute('href') === '#' + currentId) {
                    link.style.color = '#e94560';
                }
            });
        }
    });
});
