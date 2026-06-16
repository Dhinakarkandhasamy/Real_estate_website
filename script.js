document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Smooth Scroll for Navigation Links --- */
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

    /* --- 2. Mobile Menu Toggle (Basic implementation) --- */
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#FFFFFF';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
        }
    });

    /* --- 3. Scroll Animations (Intersection Observer) --- */
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    /* --- 4. Animated Statistics Counters --- */
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const runCounters = () => {
        counters.forEach(counter => {
            counter.innerText = '0';
            const updateCounter = () => {
                const target = +counter.getAttribute('data-target');
                const c = +counter.innerText;
                const increment = target / 50; // Speed of counting

                if (c < target) {
                    counter.innerText = `${Math.ceil(c + increment)}`;
                    setTimeout(updateCounter, 30);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    };

    // Trigger counters when stats section is in view
    const statsSection = document.querySelector('.statistics');
    const statsObserver = new IntersectionObserver((entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasCounted) {
            runCounters();
            hasCounted = true;
        }
    }, { threshold: 0.5 });

    if(statsSection) {
        statsObserver.observe(statsSection);
    }

    /* --- 5. Advanced Property Filtering --- */
    const searchForm = document.getElementById('property-search');
    const propertyCards = document.querySelectorAll('.property-card');
    const noResultsMsg = document.getElementById('no-results');

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Search Values
        const typeFilter = document.getElementById('search-type').value.toLowerCase();
        const locationFilter = document.getElementById('search-location').value.toLowerCase();
        const minPrice = parseInt(document.getElementById('search-min-price').value) || 0;
        const maxPrice = parseInt(document.getElementById('search-max-price').value) || Infinity;
        const bedsFilter = document.getElementById('search-beds').value;

        let visibleCount = 0;

        propertyCards.forEach(card => {
            // Get Card Data
            const cardType = card.getAttribute('data-type');
            const cardLocation = card.getAttribute('data-location');
            const cardPrice = parseInt(card.getAttribute('data-price'));
            const cardBeds = parseInt(card.getAttribute('data-beds'));

            // Match Conditions
            const matchType = typeFilter === 'all' || cardType === typeFilter;
            const matchLocation = locationFilter === '' || cardLocation.includes(locationFilter);
            const matchPrice = cardPrice >= minPrice && cardPrice <= maxPrice;
            const matchBeds = bedsFilter === 'any' || cardBeds >= parseInt(bedsFilter);

            // Apply Filters
            if (matchType && matchLocation && matchPrice && matchBeds) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        // Show/Hide No Results Message
        if (visibleCount === 0) {
            noResultsMsg.classList.remove('hidden');
        } else {
            noResultsMsg.classList.add('hidden');
        }

        // Scroll to properties section
        document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
    });

    /* --- 6. FAQ Accordion --- */
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    /* --- 7. Contact Form Submission handling --- */
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real project, AJAX/Fetch would go here
            
            // Show Success Message
            formMessage.classList.remove('hidden');
            
            // Reset Form
            contactForm.reset();

            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.classList.add('hidden');
            }, 5000);
        });
    }
});