if (typeof gsap !== "undefined") {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {
        gsap.set(".logo, header nav a", {
            opacity: 0
        });

        gsap.to(".logo, header nav a", {
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "power2.out"
        });
    }
}