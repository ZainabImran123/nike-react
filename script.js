document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Section (Runs automatically on page load)
    const heroTl = gsap.timeline({ defaults: { ease: "power2.out", duration: 0.8 } });

    heroTl.from("nav", { y: -50, opacity: 0, duration: 0.5 })
        .from(".shoes", { x: -80, opacity: 0 }, "-=0.2")
        .from([".span3", ".span4", ".span5", ".box1"], { y: 30, opacity: 0, stagger: 0.15 }, "-=0.4");

    // Helper function for clean ScrollTrigger setup
    const animateOnScroll = (target, vars, triggerTarget = target) => {
        gsap.from(target, {
            ...vars,
            scrollTrigger: {
                trigger: triggerTarget,
                start: "top 85%", // Triggers when top of element hits 85% of screen height
                toggleActions: "play none none none" // Plays once and STAYS visible
            }
        });
    };

    // 2. Casual Shoes Section
    animateOnScroll(".main > div", {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2
    }, ".main");

    // 3. Formal Shoes Section
    animateOnScroll(".mainer > div", {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2
    }, ".mainer");

    // 4. Feature Image & Info Boxes
    animateOnScroll(".big", { scale: 0.9, opacity: 0, duration: 0.8 });

    animateOnScroll(".mainbox > div", {
        x: -40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15
    }, ".mainbox");

    // 5. Footer (Animates clean when reaching the bottom)
    animateOnScroll(".footer ul", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1
    }, ".footer");
});