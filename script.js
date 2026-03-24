const images = [
    "home1.jpg",
    "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    "home1.jpg",
    "home1.jpg",
    "home1.jpg"
];

let currentIndex = 0;

const sliderImage = document.getElementById("sliderImage");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function updateSlider() {
    sliderImage.src = images[currentIndex];
    // Update active thumb
    document.querySelectorAll('.thumb').forEach((thumb, idx) => {
        if (idx === currentIndex) thumb.classList.add('active');
        else thumb.classList.remove('active');
    });
}

nextBtn.addEventListener("click", function () {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    updateSlider();
});

prevBtn.addEventListener("click", function () {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    updateSlider();
});

// Thumbnail Click Logic
document.querySelectorAll('.thumb').forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
        currentIndex = index; // Exact 1-to-1 mapping
        updateSlider();
    });
});

// FAQ Accordion Logic
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentNode;
        const isActive = item.classList.contains('active');

        // Close all other items (optional, but usually preferred)
        document.querySelectorAll('.faq-item').forEach(otherItem => {
            otherItem.classList.remove('active');
            const otherIcon = otherItem.querySelector('.faq-question i');
            if (otherIcon) {
                otherIcon.classList.replace('fa-angle-up', 'fa-angle-down');
            }
        });

        if (!isActive) {
            item.classList.add('active');
            const icon = question.querySelector('i');
            if (icon) {
                icon.classList.replace('fa-angle-down', 'fa-angle-up');
            }
        }
    });
});

// Applications Carousel Logic
const appsData = [
    {
        title: "Fishnet Manufacturing",
        desc: "High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.",
        img: "home1.jpg",
        price: "₹4,80,000 - 7,90,000"
    },
    {
        title: "Geotextile Manufacturing",
        desc: "Advanced extrusion and weaving technology for high-strength geotextiles used in civil engineering and soil stabilization.",
        img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80",
        price: "₹5,20,000 - 8,50,000"
    },
    {
        title: "Agro-Textile Production",
        desc: "Specialized equipment for UV-resistant agro-textiles, bird nets, and shade sails for modern farming solutions.",
        img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
        price: "₹3,90,000 - 6,20,000"
    },
    {
        title: "FIBC Bag Production",
        desc: "Heavy-duty twisting and weaving solutions for high-capacity flexible intermediate bulk containers.",
        img: "home1.jpg",
        price: "₹6,50,000 - 9,80,000"
    }
];

function renderAppsCarousel() {
    const container = document.getElementById('appsCarousel');
    if (!container) return;

    container.innerHTML = appsData.map((app, index) => `
        <div class="app-card ${index === 0 ? 'active' : ''}" data-index="${index}">
            <img src="${app.img}" alt="${app.title}">
            <div class="app-card-overlay">
                <h3>${app.title}</h3>
                <p>${app.desc}</p>
            </div>
        </div>
    `).join('');

    // Add Hover Listeners
    document.querySelectorAll('.app-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            const index = card.getAttribute('data-index');
            updateSelectionBar(index);
        });
    });
}

// Initial Render
renderAppsCarousel();

const appsCarousel = document.getElementById('appsCarousel');
const appsPrevBtn = document.getElementById('appPrevBtn');
const appsNextBtn = document.getElementById('appNextBtn');
const selectionBar = document.getElementById('appsSelectionBar');
const selectionImg = document.getElementById('selectionImg');
const selectionTitle = document.getElementById('selectionTitle');
const selectionPrice = document.getElementById('selectionPrice');
let appCards = document.querySelectorAll('.app-card');

let appIndex = 0;

function updateSelectionBar(index) {
    const data = appsData[index];
    if (!data) return;

    selectionImg.src = data.img;
    selectionTitle.textContent = data.title;
    selectionPrice.textContent = data.price;
    selectionBar.classList.add('visible');
}

function updateAppsCarousel() {
    const card = document.querySelector('.app-card');
    if (!card) return;
    const style = window.getComputedStyle(appsCarousel);
    const gap = parseInt(style.gap) || 0;
    const currentCardWidth = card.offsetWidth + gap;

    appsCarousel.style.transform = `translateX(-${appIndex * currentCardWidth}px)`;

    appCards = document.querySelectorAll('.app-card');
    appCards.forEach((card, idx) => {
        if (idx === appIndex) {
            card.classList.add('active');
            updateSelectionBar(idx);
        } else {
            card.classList.remove('active');
        }
    });
}

// Initial Bar State
updateSelectionBar(0);

appsNextBtn.addEventListener('click', () => {
    appCards = document.querySelectorAll('.app-card');
    const visibleCards = window.innerWidth > 991 ? 3 : 1;
    appIndex++;
    if (appIndex > appCards.length - visibleCards) {
        appIndex = 0;
    }
    updateAppsCarousel();
});

appsPrevBtn.addEventListener('click', () => {
    appCards = document.querySelectorAll('.app-card');
    const visibleCards = window.innerWidth > 991 ? 3 : 1;
    appIndex--;
    if (appIndex < 0) {
        appIndex = Math.max(0, appCards.length - visibleCards);
    }
    updateAppsCarousel();
});


// Manufacturing Process Logic
const processSteps = {
    1: {
        title: "High-Grade Raw Material Selection",
        desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
        features: ["PE100 grade material", "Optimal molecular weight distribution"],
        img: "home1.jpg"
    },
    2: {
        title: "Precision Extrusion Process",
        desc: "Advanced extrusion lines ensure uniform wall thickness and smooth inner surfaces for optimal flow characteristics.",
        features: ["Uniform wall thickness", "High-speed production"],
        img: "home1.jpg"
    },
    3: {
        title: "Efficient Cooling System",
        desc: "Multi-stage cooling tanks ensure gradual and uniform temperature reduction to prevent internal stresses.",
        features: ["Gradual cooling", "Stress prevention"],
        img: "home1.jpg"
    },
    4: {
        title: "Accurate Sizing",
        desc: "Precision sizing sleeves and vacuum control systems guarantee the exact dimensions required for high-pressure applications.",
        features: ["Precision sizing", "Dimensional accuracy"],
        img: "home1.jpg"
    },
    5: {
        title: "Rigorous Quality Control",
        desc: "Continuous ultrasonic measurement and automated visual inspection ensure every millimeter meets our high standards.",
        features: ["Ultrasonic testing", "Visual inspection"],
        img: "home1.jpg"
    },
    6: {
        title: "Permanent Marking",
        desc: "Ink-jet or laser marking provides permanent traceability and clear technical specifications on every pipe.",
        features: ["Traceability", "Clear specifications"],
        img: "home1.jpg"
    },
    7: {
        title: "Clean Cutting",
        desc: "High-speed planetary cutters ensure clean, square ends for perfect jointing and installation.",
        features: ["Clean ends", "Square cuts"],
        img: "home1.jpg"
    },
    8: {
        title: "Safe Packaging",
        desc: "Automated bundling and protective wrapping ensure your products arrive in pristine condition.",
        features: ["Secure bundling", "Protective wrapping"],
        img: "home1.jpg"
    }
};
// Sticky Header Visibility Toggle
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) { // When scrolled past hero/header
        navbar.classList.add('sticky-active');
    } else {
        navbar.classList.remove('sticky-active');
    }
});
document.querySelectorAll('.step-pill').forEach(pill => {
    pill.addEventListener('click', () => {
        const step = pill.getAttribute('data-step');
        const data = processSteps[step] || processSteps[1];

        // Update active class
        document.querySelectorAll('.step-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        // Update content
        const titleEl = document.getElementById('processStepTitle');
        const descEl = document.getElementById('processStepDesc');
        const featureList = document.getElementById('processStepFeatures');
        const imgEl = document.getElementById('processStepImg');

        // Add fade-out effect
        [titleEl, descEl, featureList, imgEl].forEach(el => {
            el.style.opacity = '0';
        });

        setTimeout(() => {
            titleEl.textContent = data.title;
            descEl.textContent = data.desc;

            featureList.innerHTML = '';
            data.features.forEach(f => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #2B3990;"></i> ${f}`;
                featureList.appendChild(li);
            });

            imgEl.src = data.img;

            // Fade back in
            [titleEl, descEl, featureList, imgEl].forEach(el => {
                el.style.opacity = '1';
                el.style.transition = 'opacity 0.3s ease';
            });
        }, 300);
    });
});

// Modal Logic
const modalTriggers = {
    'download': {
        btn: document.querySelector('.download-btn'),
        modal: document.getElementById('downloadModal'),
        close: document.querySelector('.close-modal-btn')
    },
    'quote': {
        btns: document.querySelectorAll('.quote-btn, .request-quote-btn, .btn-primary, .expert-btn'),
        modal: document.getElementById('quoteModal'),
        close: document.querySelector('.close-quote-modal-btn')
    }
};

// Generic Modal Show Function
function showModal(modal) {
    if (!modal) return;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Generic Modal Hide Function
function hideModal(modal) {
    if (!modal) return;
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

// Setup Download Modal
if (modalTriggers.download.btn) {
    modalTriggers.download.btn.addEventListener('click', () => showModal(modalTriggers.download.modal));
}
if (modalTriggers.download.close) {
    modalTriggers.download.close.addEventListener('click', () => hideModal(modalTriggers.download.modal));
}

// Setup Quote Modal
modalTriggers.quote.btns.forEach(btn => {
    // Check if button text matches quote actions
    const text = btn.textContent.toLowerCase();
    if (text.includes('quote') || text.includes('expert')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showModal(modalTriggers.quote.modal);
        });
    }
});
if (modalTriggers.quote.close) {
    modalTriggers.quote.close.addEventListener('click', () => hideModal(modalTriggers.quote.modal));
}

// Global Click Close
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        hideModal(e.target);
    }
});

// Form Submissions
document.querySelectorAll('.modal-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const modal = form.closest('.modal-overlay');
        const successMsg = modal.id === 'quoteModal' ? 
            'Thank you! We will call you back shortly.' : 
            'Thank you! The catalogue has been sent to your email.';
        
        alert(successMsg);
        hideModal(modal);
        form.reset();
    });
});


