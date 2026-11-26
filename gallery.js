document.querySelectorAll("[data-gallery]").forEach((gallery) => {
    const slider = gallery.querySelector(".project-gallery__slider");

    // Die bestehenden Pfeile steuern jeweils nur die Galerie auf dieser Seite.
    new Swiper(slider, {
        loop: true,
        navigation: {
            nextEl: gallery.querySelector(".next"),
            prevEl: gallery.querySelector(".previous"),
        },
    });
});
