document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navigation Scrolled State
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMenu() {
        menuToggle.classList.toggle('open');
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    }

    menuToggle.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // 3. Highlight Active Nav Link based on Scroll Section
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Intersection Observer for Fade/Slide Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it's the structural shift chart, trigger the bar widths
                if (entry.target.classList.contains('grid-2-col') || entry.target.classList.contains('visual-pane')) {
                    const bars = entry.target.querySelectorAll('.bar');
                    bars.forEach(bar => {
                        const targetWidth = bar.getAttribute('style').replace('--bar-width:', '').trim();
                        // Reset and enforce style to trigger CSS transition inside intersection
                        bar.style.width = '0%';
                        setTimeout(() => {
                            bar.style.width = bar.style.getPropertyValue('--bar-width');
                        }, 200);
                    });
                }

                // If element has counters, animate them
                const counters = entry.target.querySelectorAll('.counter');
                if(counters.length > 0) {
                    animateCounters(counters);
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-up, .fade-in, .hero-content');
    animatedElements.forEach(el => animateOnScroll.observe(el));

    // 5. Counter Animation Function
    function animateCounters(counters) {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                // Support floats if target has decimal
                const isFloat = target % 1 !== 0; 
                
                const count = isFloat ? parseFloat(counter.innerText) : parseInt(counter.innerText);
                
                // Calculate increment logic prioritizing smooth ending
                const inc = target / 50; 

                if (count < target) {
                    counter.innerText = isFloat ? (count + inc).toFixed(1) : Math.ceil(count + inc);
                    setTimeout(updateCount, 40);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }
    
    // Initial trigger for hero section counters
    setTimeout(() => {
        const heroCounters = document.querySelectorAll('.hero-stats .counter');
        animateCounters(heroCounters);
    }, 500);

});
