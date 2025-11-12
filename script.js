// Initialize AOS
AOS.init();

// jQuery animation for hero button
$('.btn-hero').hover(function() {
    $(this).animate({scale: '1.1'}, 300);
}, function() {
    $(this).animate({scale: '1'}, 300);
});

// Form validation
$('#contactForm').submit(function(e) {
    e.preventDefault();
    var name = $('#name').val().trim();
    var email = $('#email').val().trim();
    var message = $('#message').val().trim();
    var isValid = true;

    // Reset previous errors
    $('.form-control').removeClass('is-invalid');
    $('.invalid-feedback').remove();

    // Validate name
    if (name === '') {
        $('#name').addClass('is-invalid').after('<div class="invalid-feedback">Name is required.</div>');
        isValid = false;
    }

    // Validate email
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '' || !emailRegex.test(email)) {
        $('#email').addClass('is-invalid').after('<div class="invalid-feedback">Please enter a valid email.</div>');
        isValid = false;
    }

    // Validate message
    if (message === '') {
        $('#message').addClass('is-invalid').after('<div class="invalid-feedback">Message is required.</div>');
        isValid = false;
    }

    if (isValid) {
        alert('Thank you for your message! We will get back to you soon.');
        $('#contactForm')[0].reset();
    }
});

// Smooth scrolling for navigation links
$('a[href^="#"]').on('click', function(event) {
    var target = $(this.getAttribute('href'));
    if( target.length ) {
        event.preventDefault();
        $('html, body').stop().animate({
            scrollTop: target.offset().top - 70
        }, 1000);
    }
});

// Add scroll effect to navbar
$(window).scroll(function() {
    if ($(this).scrollTop() > 50) {
        $('.navbar').addClass('navbar-scrolled');
    } else {
        $('.navbar').removeClass('navbar-scrolled');
    }
});

// Pricing card hover effect enhancement
$('.pricing-card').hover(
    function() {
        $(this).find('.btn-primary').css('transform', 'scale(1.05)');
    },
    function() {
        $(this).find('.btn-primary').css('transform', 'scale(1)');
    }
);

// Enhanced Gallery Carousel with jQuery
$(document).ready(function() {
    // Initialize carousel with custom settings
    $('#productCarousel').carousel({
        interval: 4000,
        pause: 'hover',
        wrap: true
    });

    // Enhanced thumbnail navigation
    $('.thumbnail-btn').on('click', function() {
        var slideIndex = $(this).data('bs-slide-to');
        $('#productCarousel').carousel(slideIndex);

        // Update active thumbnail
        $('.thumbnail-btn').removeClass('active');
        $(this).addClass('active');
    });

    // Sync thumbnail active state with carousel
    $('#productCarousel').on('slide.bs.carousel', function(e) {
        var nextSlide = e.to;
        $('.thumbnail-btn').removeClass('active');
        $('.thumbnail-btn[data-bs-slide-to="' + nextSlide + '"]').addClass('active');
    });

    // Pause carousel on thumbnail hover
    $('.thumbnail-btn').hover(
        function() {
            $('#productCarousel').carousel('pause');
        },
        function() {
            $('#productCarousel').carousel('cycle');
        }
    );

    // Enhanced image loading with fade-in effect
    $('.carousel-image').each(function() {
        var $img = $(this);
        var imgSrc = $img.attr('src');

        // Create a new image to check when it's loaded
        var newImg = new Image();
        newImg.onload = function() {
            $img.addClass('loaded').hide().fadeIn(800);
        };
        newImg.src = imgSrc;

        // Fallback for cached images
        if (newImg.complete) {
            $img.addClass('loaded');
        }
    });

    // Add keyboard navigation for carousel
    $(document).on('keydown', function(e) {
        if (e.keyCode === 37) { // Left arrow
            $('#productCarousel').carousel('prev');
        } else if (e.keyCode === 39) { // Right arrow
            $('#productCarousel').carousel('next');
        }
    });

    // Add swipe support for mobile (if touch events are available)
    var startX, startY;
    $('#productCarousel').on('touchstart', function(e) {
        startX = e.originalEvent.touches[0].clientX;
        startY = e.originalEvent.touches[0].clientY;
    });

    $('#productCarousel').on('touchend', function(e) {
        if (!startX || !startY) return;

        var endX = e.originalEvent.changedTouches[0].clientX;
        var endY = e.originalEvent.changedTouches[0].clientY;
        var diffX = startX - endX;
        var diffY = startY - endY;

        // Check if it's a horizontal swipe
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                $('#productCarousel').carousel('next');
            } else {
                $('#productCarousel').carousel('prev');
            }
        }

        startX = startY = null;
    });

    // Add zoom effect on image hover
    $('.carousel-image').hover(
        function() {
            $(this).css({
                'transform': 'scale(1.02)',
                'transition': 'transform 0.3s ease'
            });
        },
        function() {
            $(this).css({
                'transform': 'scale(1)',
                'transition': 'transform 0.3s ease'
            });
        }
    );

    // Animate stat cards on scroll
    function animateStats() {
        $('.stat-card').each(function() {
            var $card = $(this);
            var cardTop = $card.offset().top;
            var windowBottom = $(window).scrollTop() + $(window).height();

            if (cardTop < windowBottom - 50) {
                $card.addClass('animate');
            }
        });
    }

    // Trigger animation on scroll and page load
    $(window).on('scroll', animateStats);
    animateStats();


});
