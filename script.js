gsap.registerPlugin(ScrollTrigger);

gsap.to(".main-hero-image",{
    scrollTrigger: {
        trigger: ".page1",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        pin: true
    },
    top:"0%",
    scale:1,
    ease:"none",
},"anim1")

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".hero-image-wrapper",
        start: "top top",
        end: "bottom 20%",
        scrub: 1,
        pin: true,
    }
})

tl.to(".gta-text", {
    top: "0%",
    scale: 1,
    opacity: 0,
    ease: "none",
},"anim1")

tl.to(".overlay-svg", {
    scale: 1,
    "--scale-svg": 1,
    "--color-svg": "#ffffff",
    ease: "none",
    backgroundColor: "#000",
})

// Initialize a new Lenis instance for smooth scrolling
const lenis = new Lenis();

// Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
lenis.on('scroll', ScrollTrigger.update);

// Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
// This ensures Lenis's smooth scroll animation updates on each GSAP tick
gsap.ticker.add((time) => {
    lenis.raf(time * 1000); // Convert time from seconds to milliseconds
});

// Disable lag smoothing in GSAP to prevent any delay in scroll animations
gsap.ticker.lagSmoothing(0);
