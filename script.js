 // ============================================
// NAVBAR BACKGROUND SCROLL
// ============================================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    let scrollY = window.scrollY;
    let opacity = scrollY / 300;
    if (opacity > 0.6) opacity = 0.6;
    navbar.style.background = `rgba(0,0,0,${opacity})`;
});

// ============================================
// ENHANCED MOBILE MENU TOGGLE
// ============================================
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const closeBtn = document.querySelector(".close-btn");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.add("active");
        document.body.style.overflow = "hidden";
        
        // Add animation class to menu toggle
        menuToggle.classList.add("active");
        
        // Stagger animation for nav items
        const navItems = navLinks.querySelectorAll('li');
        navItems.forEach((item, index) => {
            item.style.animation = `fadeInLeft 0.3s ease-out ${index * 0.05}s forwards`;
        });
    });
}

if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        document.body.style.overflow = "";
    });
}

const navLinksItems = document.querySelectorAll('.nav-links a');
navLinksItems.forEach(link => {
    link.addEventListener('click', (e) => {
        const isSubmenuLink = link.closest('.submenu') || link.closest('.submenu-2');
        if (!isSubmenuLink && window.innerWidth <= 900) {
            setTimeout(() => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove("active");
                document.body.style.overflow = "";
            }, 150);
        }
    });
});

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth > 900 && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            menuToggle.classList.remove("active");
            document.body.style.overflow = "";
        }
    }, 250);
});

// ============================================
// DROPDOWN MENU FUNCTIONALITY
// ============================================
const dropdown = document.querySelector(".dropdown");
const arrow = document.querySelector(".toggle");
const subDropdown = document.querySelector(".dropdown-sub");

const subArrow = subDropdown ? subDropdown.querySelector("a i.fa-chevron-right") : null;

if (arrow) {
    arrow.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        if (dropdown) dropdown.classList.toggle("active");
    });
}

document.addEventListener("click", function(e) {
    if (dropdown && !dropdown.contains(e.target)) {
        dropdown.classList.remove("active");
    }
    if (subDropdown && !subDropdown.contains(e.target)) {
        subDropdown.classList.remove("active");
        if (subArrow) subArrow.style.transform = "rotate(0deg)";
    }
});

if (subDropdown && subArrow) {
    const subTrigger = subDropdown.querySelector("a");
    if (subTrigger) {
        subTrigger.addEventListener("click", function(e) {
            e.preventDefault();
            e.stopPropagation();
            subDropdown.classList.toggle("active");
            if (subDropdown.classList.contains("active")) {
                subArrow.style.transform = "rotate(90deg)";
            } else {
                subArrow.style.transform = "rotate(0deg)";
            }
        });
    }
}

// ============================================
// SMOOTH SCROLL ANIMATION
// ============================================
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

// ============================================
// BIKE IMAGE MOVEMENT (HOVER EFFECT)
// ============================================
const bike = document.getElementById("bike");
const container = document.querySelector(".xtra-image");

if (container && bike) {
    container.addEventListener("mousemove", (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const moveX = (x - centerX) / 25;
        const moveY = (y - centerY) / 25;
        bike.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.02)`;
    });

    container.addEventListener("mouseleave", () => {
        bike.style.transform = `translate(0, 0) scale(1)`;
    });
}

// ============================================
// BIKE ANIMATION ON SCROLL (SECTION 2)
// ============================================
const bikeSection = document.querySelector('.xtra-section2');
const bikeImage = document.querySelector('.xtra-image2 img');
let hasAnimated = false;

function restartBikeAnimation() {
    if (!bikeImage) return;
    bikeImage.style.animation = 'none';
    void bikeImage.offsetHeight;
    bikeImage.style.animation = 'slideFromRight 1s ease-out forwards';
}

function checkBikeSection() {
    if (!bikeSection) return;
    const sectionTop = bikeSection.getBoundingClientRect().top;
    const sectionBottom = bikeSection.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;
    const isInView = sectionTop < windowHeight - 100 && sectionBottom > 100;
    
    if (isInView && !hasAnimated) {
        restartBikeAnimation();
        hasAnimated = true;
    }
    if (!isInView) {
        hasAnimated = false;
    }
}

window.addEventListener('scroll', checkBikeSection);
window.addEventListener('load', checkBikeSection);

// ============================================
// CARDS 3D HOVER EFFECT
// ============================================
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = -(y - centerY) / 20;
        const rotateY = (x - centerX) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
    });
});

// ============================================
// TESTIMONIALS SLIDER
// ============================================
const testimonialItems = document.querySelectorAll('.testimonial-content');
const prevBtn = document.querySelector('.nav-arrows .prev');
const nextBtn = document.querySelector('.nav-arrows .next');
let currentTestimonial = 0;

if (testimonialItems.length > 0 && prevBtn && nextBtn) {
    function showTestimonial(index) {
        testimonialItems.forEach(item => {
            item.classList.remove('active');
            item.style.animation = 'none';
        });
        testimonialItems[index].classList.add('active');
        testimonialItems[index].style.animation = 'fadeInUp 0.5s ease-out';
    }
    
    nextBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
        showTestimonial(currentTestimonial);
    });
    
    prevBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonialItems.length) % testimonialItems.length;
        showTestimonial(currentTestimonial);
    });
    
    showTestimonial(0);
}

// ============================================
// TESTIMONIALS SLIDER - Dynamic Reviews
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const reviews = [
        {
            name: "Antonio Benz",
            role: "Bike designer",
            text: "A bicycle, also called a pedal cycle, bike or cycle, is a human-powered or motor-powered assisted vehicle. Perfect for modern urban living.",
            img: "https://i.pravatar.cc/150?u=11"
        },
        {
            name: "Sarah Jenkins",
            role: "Pro Cyclist",
            text: "The XTRA frame is incredibly lightweight and responsive. I've used it in various competitions and it never lets me down on the track.",
            img: "https://i.pravatar.cc/150?u=22"
        },
        {
            name: "Michael Scott",
            role: "Adventure Guide",
            text: "When you're out in the wild, you need a bike you can trust. XTRA bikes are built like a tank but move like a feather. Simply the best.",
            img: "https://i.pravatar.cc/150?u=33"
        }
    ];

    let currentIdx = 0;

    const nameEl = document.getElementById('user-name-display');
    const roleEl = document.getElementById('user-role-display');
    const textEl = document.getElementById('user-text-display');
    const imgEl = document.getElementById('user-img-display');
    const cardBox = document.getElementById('testi-card-box');
    const nextBtn = document.getElementById('next-btn-testi');
    const prevBtn = document.getElementById('prev-btn-testi');

    function updateReview(index) {
        cardBox.style.opacity = '0';
        cardBox.style.transform = 'translateX(-15px)';
        
        setTimeout(() => {
            nameEl.textContent = reviews[index].name;
            roleEl.textContent = reviews[index].role;
            textEl.textContent = reviews[index].text;
            imgEl.src = reviews[index].img;
            
            cardBox.style.opacity = '1';
            cardBox.style.transform = 'translateX(0)';
        }, 350);
    }

    if(nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentIdx = (currentIdx + 1) % reviews.length;
            updateReview(currentIdx);
        });
    }

    if(prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentIdx = (currentIdx - 1 + reviews.length) % reviews.length;
            updateReview(currentIdx);
        });
    }
});

// ============================================
// FAQ ACCORDION
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-side-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-side-question');
        const answer = item.querySelector('.faq-side-answer');
        
        question.addEventListener('click', () => {
            item.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
                answer.style.animation = 'slideDown 0.3s ease-out';
            } else {
                answer.style.maxHeight = null;
                answer.style.animation = 'slideUp 0.3s ease-out';
            }
        });
    });
});

// ============================================
// FAQ IMAGE HOVER
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const image = document.querySelector('.faq-side-image');
    
    if (image) {
        image.addEventListener('mousemove', function(e) {
            const rect = image.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const moveX = (x - centerX) / 25;
            const moveY = (y - centerY) / 25;
            
            image.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.03)`;
        });
        
        image.addEventListener('mouseleave', function() {
            image.style.transform = 'translate(0, 0) scale(1)';
        });
    }
});

// ============================================
// BLOG PAGINATION
// ============================================
const blogPages = document.querySelectorAll(".posts-page");
const blogButtons = document.querySelectorAll(".page-btn");
const blogNextButton = document.querySelector(".next-btn");

let blogCurrentPage = 0;

function showBlogPage(index){
    blogPages.forEach((page) => {
        page.classList.remove("active-page");
        page.style.animation = 'none';
    });

    blogButtons.forEach((button) => {
        button.classList.remove("active");
    });

    blogPages[index].classList.add("active-page");
    blogPages[index].style.animation = 'fadeInUp 0.3s ease-out';
    blogButtons[index].classList.add("active");

    blogCurrentPage = index;
}

if(blogButtons.length > 0) {
    blogButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            showBlogPage(index);
        });
    });
}

if(blogNextButton) {
    blogNextButton.addEventListener("click", () => {
        blogCurrentPage++;
        if(blogCurrentPage >= blogPages.length) {
            blogCurrentPage = 0;
        }
        showBlogPage(blogCurrentPage);
    });
}

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply to elements with reveal class
document.querySelectorAll('.card, .service-unit, .explore-section, .partners-section').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
