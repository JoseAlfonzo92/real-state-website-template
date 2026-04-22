// hamburger menu
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
});

// carrousel for hero section
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.carousel');
    const items = document.querySelectorAll('.carousel-item');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');
    
    let currentIndex = 0;

    // Create the bars container
    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.classList.add('carousel-indicators');
    document.querySelector('.hero').appendChild(indicatorsContainer);

    // Create bars for each item
    items.forEach((_, index) => {
        const bar = document.createElement('div');
        bar.classList.add('carousel-bar');
        if (index === currentIndex) {
            bar.classList.add('active');
        }
        indicatorsContainer.appendChild(bar);
    });

    const updateCarousel = () => {
        carousel.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Update the active bar
        const bars = document.querySelectorAll('.carousel-bar');
        bars.forEach((bar, index) => {
            bar.classList.remove('active');
            if (index === currentIndex) {
                bar.classList.add('active');
            }
        });
    };

    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex === 0) ? items.length - 1 : currentIndex - 1;
        updateCarousel();
    });

    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex === items.length - 1) ? 0 : currentIndex + 1;
        updateCarousel();
    });

    // Auto-Slide (Optional)
    setInterval(() => {
        nextButton.click();
    }, 8000); // Change every 8 seconds
});

// reveal on scroll for services function
// Reveal on Scroll
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealOnScroll = () => {
        const viewportHeight = window.innerHeight;

        revealElements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top <= viewportHeight - 50) {
                el.classList.add('revealed');
            }
        });
    };

    // Initial check and on scroll
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);
});

// Slider for testimonials section
const testimonials = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.createElement('div');
dotsContainer.classList.add('dots-container');
document.querySelector('.testimonial-slider').appendChild(dotsContainer);

let currentIndex = 0;

// Create dots for each testimonial
testimonials.forEach((_, index) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if (index === currentIndex) dot.classList.add('active-dot');
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateTestimonials() {
  testimonials.forEach((card, index) => {
    card.classList.remove('active', 'blur-left', 'blur-right');
    card.style.display = 'none'; // Hide all cards initially

    if (index === currentIndex) {
      card.classList.add('active');
      card.style.display = 'block'; // Show current card
    } else if (index === (currentIndex - 1 + testimonials.length) % testimonials.length) {
      card.classList.add('blur-left');
      card.style.display = 'block'; // Show left card
    } else if (index === (currentIndex + 1) % testimonials.length) {
      card.classList.add('blur-right');
      card.style.display = 'block'; // Show right card
    }
  });

  // Update dots
  dots.forEach((dot, idx) => {
    dot.classList.remove('active-dot');
    if (idx === currentIndex) dot.classList.add('active-dot');
  });
}

function autoSlide() {
  currentIndex = (currentIndex + 1) % testimonials.length;
  updateTestimonials();
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentIndex = index;
    updateTestimonials();
  });
});

updateTestimonials();
setInterval(autoSlide, 3000); // Change slide every 3 seconds