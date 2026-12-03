// Die Bildkarte in der Bildschirmmitte bestimmt die angezeigte Projektphase.
document.querySelectorAll(".project-detail").forEach((detail) => {
    // Die Videos laufen etwas langsamer, damit die Animation länger sichtbar bleibt.
    detail.querySelectorAll("video[data-playback-rate]").forEach((video) => {
        const rate = Number(video.dataset.playbackRate);
        video.defaultPlaybackRate = rate;
        video.playbackRate = rate;
    });

    const gallery = detail.querySelector(".project-gallery");
    const stageText = detail.querySelector("[data-active-stage]");
    const items = gallery.querySelectorAll(".project-gallery__item");

    // IntersectionObserver erkennt, welche Bildkarte gerade durch die Mitte läuft.
    const observer = new IntersectionObserver((entries) => {
        const visibleItems = entries.filter((entry) => entry.isIntersecting);

        if (visibleItems.length === 0) {
            return;
        }

        const screenMiddle = window.innerHeight / 2;
        const activeEntry = visibleItems.reduce((closest, entry) => {
            const entryMiddle = entry.boundingClientRect.top + entry.boundingClientRect.height / 2;
            const closestMiddle = closest.boundingClientRect.top + closest.boundingClientRect.height / 2;

            return Math.abs(entryMiddle - screenMiddle) < Math.abs(closestMiddle - screenMiddle)
                ? entry
                : closest;
        });

        items.forEach((item) => {
            item.classList.toggle("is-active", item === activeEntry.target);
        });

        stageText.textContent = activeEntry.target.dataset.stage;
    }, {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
    });

    items.forEach((item) => observer.observe(item));
});

