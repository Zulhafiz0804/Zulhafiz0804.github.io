// Contact Form Submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    
    alert(`Thank you ${name}! Your message has been received. I'll get back to you at ${email} soon.`);
    
    this.reset();
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.about, .expertise, .portfolio, .ai-skills, .certifications, .journey, .contact').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

const designGalleries = {
    'jobtrail': {
        title: 'JobTrail',
        tags: ['React', 'Supabase', 'Tailwind CSS', 'Vite'],
        github: 'https://github.com/Zulhafiz0804/jobtrail',
        images: [
            { src: 'images/projects/jobtrail-cover.png', label: 'Login screen' },
            { src: 'images/designs/JobTrail_1.png', label: 'Kanban board' },
            { src: 'images/designs/JobTrail_2.png', label: 'Dashboard' },
        ]
    },
    'invoicing-tool': {
        title: 'Invoice Pro',
        tags: ['React', 'Node.js', 'PostgreSQL'],
        github: 'https://github.com/Zulhafiz0804/invoicing-tool',
        images: [
            { src: 'images/designs/Invoicing_Sign_Up.png', label: 'Sign up' },
            { src: 'images/designs/Invoicing_Sign_In.png', label: 'Sign in' },
            { src: 'images/designs/Invoicing_Dashboard.png', label: 'Dashboard' },
            { src: 'images/designs/Invoicing_New_Invoice.png', label: 'New invoice' },
            { src: 'images/designs/Invoicing_Invoice_Details.png', label: 'Invoice details' },
            { src: 'images/designs/Invoicing_Add_Client.png', label: 'Add client' },
            { src: 'images/designs/Invoicing_Client_Details.png', label: 'Client details' },
        ]
    },
    'expense-tracker': {
        title: 'Expense Tracker',
        tags: ['Flask', 'SQLite', 'PostgreSQL', 'REST API'],
        github: 'https://github.com/Zulhafiz0804/calculate-expenses-app',
        images: [
            { src: 'images/designs/Expences1.png', label: 'Screen 1' },
            { src: 'images/designs/Expences2.png', label: 'Screen 2' },
            { src: 'images/designs/Expences3.png', label: 'Screen 3' },
            { src: 'images/designs/Expences4.png', label: 'Screen 4' },
        ]
    },
    'todo-app': {
        title: 'Todo List App',
        tags: ['React', 'Java Spring Boot', 'PostgreSQL'],
        github: 'https://github.com/Zulhafiz0804/todo-app',
        images: [
            { src: 'images/designs/Todo_1.png', label: 'Screen 1' },
            { src: 'images/designs/Todo_2.png', label: 'Screen 2' },
            { src: 'images/designs/Todo_3.png', label: 'Screen 3' },
            { src: 'images/designs/Todo_4.png', label: 'Screen 4' },
            { src: 'images/designs/Todo_5.png', label: 'Screen 5' },
        ]
    },
    'smartstocker': {
        title: 'SmartStocker',
        tags: ['Java', 'Firebase', 'Android'],
        github: 'https://github.com/Zulhafiz0804/Retail-Inventory',
        images: [
            { src: 'images/designs/Retail_1.png', label: 'Overview' },
            { src: 'images/designs/Retail_Manager1.png', label: 'Manager — screen 1' },
            { src: 'images/designs/Retail_Manager2.png', label: 'Manager — screen 2' },
            { src: 'images/designs/Retail_Manager3.png', label: 'Manager — screen 3' },
            { src: 'images/designs/Retail_Manager4.png', label: 'Manager — screen 4' },
            { src: 'images/designs/Retail_Manager5.png', label: 'Manager — screen 5' },
            { src: 'images/designs/Retail_Manager6.png', label: 'Manager — screen 6' },
            { src: 'images/designs/Retail_Manager7.png', label: 'Manager — screen 7' },
            { src: 'images/designs/Retail_Manager8.png', label: 'Manager — screen 8' },
            { src: 'images/designs/Retail_Staff1.png', label: 'Staff — screen 1' },
            { src: 'images/designs/Retail_Staff2.png', label: 'Staff — screen 2' },
            { src: 'images/designs/Retail_Staff3.png', label: 'Staff — screen 3' },
            { src: 'images/designs/Retail_Staff4.png', label: 'Staff — screen 4' },
            { src: 'images/designs/Retail_Staff5.png', label: 'Staff — screen 5' },
        ]
    },
    'zakat-calculator': {
        title: 'Zakat Calculator',
        tags: ['Web App', 'Calculator', 'Islamic Finance'],
        github: 'https://github.com/Zulhafiz0804/Zakat-Calculator',
        images: [
            { src: 'images/designs/Zakat1.png', label: 'Screen 1' },
            { src: 'images/designs/Zakat2.png', label: 'Screen 2' },
            { src: 'images/designs/Zakat3.png', label: 'Screen 3' },
            { src: 'images/designs/Zakat4.png', label: 'Screen 4' },
            { src: 'images/designs/Zakat5.png', label: 'Screen 5' },
        ]
    },
    'noc-ledger': {
        title: 'NOC Master Ledger',
        tags: ['Python', 'Streamlit', 'Supabase', 'PostgreSQL'],
        github: 'https://github.com/Zulhafiz0804',
        images: [
            { src: 'images/designs/NOC_1.png', label: 'Daily Cross-Check' },
            { src: 'images/designs/NOC_2.png', label: 'View & Export Master' },
            { src: 'images/designs/NOC_3.png', label: 'Database Setup' },
            { src: 'images/designs/NOC_4.png', label: 'Audit Log' },
            { src: 'images/designs/NOC_5.png', label: 'Analytics Dashboard' },
        ]
    },
};

// Gallery elements
const galOverlay  = document.getElementById('galOverlay');
const galTitle    = document.getElementById('galTitle');
const galCounter  = document.getElementById('galCounter');
const galImg      = document.getElementById('galImg');
const galLabel    = document.getElementById('galLabel');
const galFill     = document.getElementById('galFill');
const galThumbs   = document.getElementById('galThumbs');
const galTags     = document.getElementById('galTags');
const galLink     = document.getElementById('galLink');
const galClose    = document.getElementById('galClose');
const galPrev     = document.getElementById('galPrev');
const galNext     = document.getElementById('galNext');

let galCur = 0;
let galImgs = [];

function updateSlide(n) {
    galCur = (n + galImgs.length) % galImgs.length;

    galImg.classList.add('fade-out');
    setTimeout(() => {
        galImg.src             = galImgs[galCur].src;
        galImg.alt             = galImgs[galCur].label;
        galLabel.textContent   = galImgs[galCur].label;
        galCounter.textContent = (galCur + 1) + ' / ' + galImgs.length;
        galFill.style.width    = ((galCur + 1) / galImgs.length * 100) + '%';
        galThumbs.querySelectorAll('.gal-thumb').forEach((t, i) => {
            t.classList.toggle('on', i === galCur);
        });
        galImg.classList.remove('fade-out');
        galImg.classList.add('fade-in');
        setTimeout(() => galImg.classList.remove('fade-in'), 50);
    }, 200);
}

function openDesignGallery(key) {
    const project = designGalleries[key];
    if (!project) return;

    galImgs = project.images;
    galCur  = 0;

    galTitle.textContent   = project.title + ' — Design Gallery';
    galCounter.textContent = '1 / ' + galImgs.length;
    galLink.href           = project.github;

    galImg.src             = galImgs[0].src;
    galImg.alt             = galImgs[0].label;
    galLabel.textContent   = galImgs[0].label;
    galFill.style.width    = (1 / galImgs.length * 100) + '%';

    galTags.innerHTML = project.tags
        .map(t => `<span class="gal-tag">${t}</span>`)
        .join('');

    galThumbs.innerHTML = galImgs
        .map((im, i) => `
            <div class="gal-thumb ${i === 0 ? 'on' : ''}" data-i="${i}">
                <img src="${im.src}" alt="${im.label}">
            </div>
        `).join('');

    galThumbs.querySelectorAll('.gal-thumb').forEach(t => {
        t.addEventListener('click', () => updateSlide(+t.dataset.i));
    });

    galPrev.style.display = galImgs.length > 1 ? 'flex' : 'none';
    galNext.style.display = galImgs.length > 1 ? 'flex' : 'none';

    galOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGallery() {
    galOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

galClose.addEventListener('click', closeGallery);
galOverlay.addEventListener('click', e => { if (e.target === galOverlay) closeGallery(); });
galNext.addEventListener('click', () => updateSlide(galCur + 1));
galPrev.addEventListener('click', () => updateSlide(galCur - 1));

document.addEventListener('keydown', e => {
    if (!galOverlay.classList.contains('active')) return;
    if (e.key === 'Escape')     closeGallery();
    if (e.key === 'ArrowRight') updateSlide(galCur + 1);
    if (e.key === 'ArrowLeft')  updateSlide(galCur - 1);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
    });
});

// Avatar preview
const navAvatar = document.getElementById('navAvatar');
const avatarOverlay = document.getElementById('avatarOverlay');

navAvatar.addEventListener('click', () => {
    avatarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
});

avatarOverlay.addEventListener('click', () => {
    avatarOverlay.classList.remove('active');
    document.body.style.overflow = '';
});

// Typing animation
const roles = [
    'Software Developer',
    'Web Developer',
    'Data Analyst',
    'UI/UX Enthusiast',
    'Full-Stack Developer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typingRole');

function typeRole() {
    const current = roles[roleIndex];

    if (isDeleting) {
        typingEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === current.length) {
        setTimeout(() => isDeleting = true, 1500);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(typeRole, isDeleting ? 60 : 100);
}

if (typingEl) typeRole();

// Flip cards
document.querySelectorAll('.flip-card').forEach(card => {
    const toggle = () => {
        card.classList.toggle('flipped');
        card.setAttribute('aria-pressed', card.classList.contains('flipped'));
    };

    card.addEventListener('click', toggle);

    card.addEventListener('keydown', e => {
        if (e.target !== card) return;
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
        }
    });

    card.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', e => e.stopPropagation());
    });
});

// Skills slider (centered focus + endless loop)
const skillsSlider = document.getElementById('skillsSlider');
const sliderPrev = document.querySelector('.slider-prev');
const sliderNext = document.querySelector('.slider-next');

if (skillsSlider && skillsSlider.querySelectorAll('.flip-card').length >= 3) {
    const originals = Array.from(skillsSlider.querySelectorAll('.flip-card'));
    const n = originals.length;
    const step = () => originals[1].offsetLeft - originals[0].offsetLeft;

    // how many extra copies of the whole set to place on each side
    const k = Math.max(1, Math.ceil((skillsSlider.clientWidth * 1.5) / (n * step())));

    const makeSet = () => {
        const frag = document.createDocumentFragment();
        originals.forEach(card => {
            const c = card.cloneNode(true);
            c.classList.add('is-clone');
            c.setAttribute('aria-hidden', 'true');
            c.setAttribute('tabindex', '-1');
            c.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));
            c.addEventListener('click', e => {
                if (!e.target.closest('a')) c.classList.toggle('flipped');
            });
            frag.appendChild(c);
        });
        return frag;
    };

    for (let i = 0; i < k; i++) {
        skillsSlider.insertBefore(makeSet(), originals[0]);
        skillsSlider.appendChild(makeSet());
    }

    const cards = Array.from(skillsSlider.querySelectorAll('.flip-card'));
    const posFor = card => card.offsetLeft - (skillsSlider.clientWidth - card.offsetWidth) / 2;
    let current = null;

    const update = () => {
        const box = skillsSlider.getBoundingClientRect();
        const mid = box.left + box.width / 2;
        let best = null;
        let bestDist = Infinity;

        cards.forEach(card => {
            const r = card.getBoundingClientRect();
            const dist = Math.abs(r.left + r.width / 2 - mid);
            const t = Math.min(dist / step(), 1.5);

            card.style.setProperty('--s', (1.06 - 0.18 * t).toFixed(3));
            card.style.setProperty('--b', (2.5 * t).toFixed(2) + 'px');
            card.style.setProperty('--o', (1 - 0.4 * t).toFixed(3));

            if (dist < bestDist) {
                bestDist = dist;
                best = card;
            }
        });

        current = best;
        cards.forEach(card => {
            const isCenter = card === best;
            card.classList.toggle('is-center', isCenter);
            if (!isCenter && card.classList.contains('flipped')) {
                card.classList.remove('flipped');
                card.setAttribute('aria-pressed', 'false');
            }
        });
    };

    // instant, invisible reposition (no snapping, no animation)
    const jump = left => {
        skillsSlider.classList.add('jumping');
        skillsSlider.style.scrollSnapType = 'none';
        skillsSlider.style.scrollBehavior = 'auto';
        skillsSlider.scrollLeft = left;
        update();
        void skillsSlider.offsetWidth;
        skillsSlider.style.scrollSnapType = '';
        skillsSlider.style.scrollBehavior = '';
        skillsSlider.classList.remove('jumping');
    };

    // if scrolling ended on a clone, hop to the identical real card
    const normalize = () => {
        const w = originals[0].offsetLeft - cards[(k - 1) * n].offsetLeft;
        const start = posFor(originals[0]) - step() / 2;
        const wrapped = start + (((skillsSlider.scrollLeft - start) % w) + w) % w;
        if (Math.abs(wrapped - skillsSlider.scrollLeft) > 1) jump(wrapped);
    };

    const recenter = () => {
        const idx = current ? cards.indexOf(current) % n : 0;
        jump(posFor(originals[idx]));
    };

    const centerCard = card =>
        skillsSlider.scrollTo({ left: posFor(card), behavior: 'smooth' });

    sliderPrev.addEventListener('click', () =>
        skillsSlider.scrollBy({ left: -step(), behavior: 'smooth' }));
    sliderNext.addEventListener('click', () =>
        skillsSlider.scrollBy({ left: step(), behavior: 'smooth' }));

    // clicking a side card brings it to the middle instead of flipping it
    skillsSlider.addEventListener('click', e => {
        const card = e.target.closest('.flip-card');
        if (card && !card.classList.contains('is-center')) {
            e.preventDefault();
            e.stopPropagation();
            centerCard(card);
        }
    }, true);

    skillsSlider.addEventListener('focusin', e => {
        const card = e.target.closest('.flip-card');
        if (card && !card.classList.contains('is-center')) centerCard(card);
    });

    let settle;
    skillsSlider.addEventListener('scroll', () => {
        update();
        clearTimeout(settle);
        settle = setTimeout(normalize, 140);
    }, { passive: true });

    let lastWidth = skillsSlider.clientWidth;
    window.addEventListener('resize', () => {
        if (skillsSlider.clientWidth !== lastWidth) {
            lastWidth = skillsSlider.clientWidth;
            recenter();
        }
    });
    window.addEventListener('load', recenter);
    recenter();
}

// Expertise card mouse glow
document.querySelectorAll('.expertise-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
});

// Floating nav: sliding highlight, active section, scroll progress
(function () {
    const menu = document.getElementById('navMenu');
    if (!menu) return;

    const indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    menu.prepend(indicator);

    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    document.body.appendChild(progress);

    const links = Array.from(menu.querySelectorAll('a[href^="#"]'));
    const sections = links
        .map(link => ({ link, el: document.querySelector(link.getAttribute('href')) }))
        .filter(item => item.el);

    let currentLink = null;

    function place(link, animate) {
        if (!link || link.classList.contains('nav-cta') ||
            getComputedStyle(indicator).display === 'none') {
            indicator.style.opacity = '0';
            return;
        }
        const l = link.getBoundingClientRect();
        const m = menu.getBoundingClientRect();
        if (!animate) indicator.style.transition = 'none';
        indicator.style.width = l.width + 'px';
        indicator.style.height = l.height + 'px';
        indicator.style.transform =
            'translate(' + (l.left - m.left) + 'px,' + (l.top - m.top) + 'px)';
        indicator.style.opacity = '1';
        if (!animate) {
            void indicator.offsetWidth;
            indicator.style.transition = '';
        }
    }

    function update() {
        const y = window.scrollY + window.innerHeight * 0.35;
        let active = sections[0];
        sections.forEach(item => {
            const top = item.el.getBoundingClientRect().top + window.scrollY;
            if (top <= y) active = item;
        });

        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max > 0 && window.scrollY >= max - 4) {
            active = sections[sections.length - 1];
        }

        links.forEach(link => link.classList.toggle('active', link === active.link));

        if (active.link !== currentLink) {
            const first = currentLink === null;
            currentLink = active.link;
            place(currentLink, !first);
        }

        progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', () => { place(currentLink, false); update(); });
    window.addEventListener('load', update);
    if (document.fonts) document.fonts.ready.then(() => place(currentLink, false));
    update();
})();

// Skill card tilt (center card only, mouse devices only)
(function () {
    const slider = document.getElementById('skillsSlider');
    if (!slider) return;

    const canTilt = window.matchMedia('(hover: hover)').matches &&
                    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canTilt) return;

    let tilted = null;

    const reset = card => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
    };

    slider.addEventListener('mousemove', e => {
        const card = e.target.closest('.flip-card');
        if (tilted && tilted !== card) {
            reset(tilted);
            tilted = null;
        }
        if (!card || !card.classList.contains('is-center')) return;

        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;

        card.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - y) * 8).toFixed(2) + 'deg');
        card.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        tilted = card;
    });

    slider.addEventListener('mouseout', e => {
        const card = e.target.closest('.flip-card');
        if (card && !card.contains(e.relatedTarget)) {
            reset(card);
            if (tilted === card) tilted = null;
        }
    });
})();