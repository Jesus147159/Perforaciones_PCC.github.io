const carouselElement = document.querySelector('#galleryCarousel');

if (carouselElement) {
    new bootstrap.Carousel(carouselElement, {
        interval: 3500,
        ride: 'carousel',
        pause: false,
        touch: true
    });
}