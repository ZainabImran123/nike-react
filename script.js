document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    const heroTl = gsap.timeline({ defaults: { duration: 0.8, ease: "power2.out" } });

    heroTl.from("nav", { y: -60, opacity: 0 })
        .from(".shoes", { x: -80, opacity: 0 })
        .from(".banner-details", { y: 30, opacity: 0 }, "-=0.4");

    gsap.from(".main > div", {
        scrollTrigger: {
            trigger: ".main",
            start: "top 80%"
        },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2
    });

    gsap.from(".mainer > div", {
        scrollTrigger: {
            trigger: ".mainer",
            start: "top 80%"
        },
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2
    });

    gsap.from(".big", {
        scrollTrigger: {
            trigger: ".big",
            start: "top 85%"
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.8
    });

    gsap.from(".mainbox > div", {
        scrollTrigger: {
            trigger: ".mainbox",
            start: "top 85%"
        },
        x: -40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15
    });

    gsap.from(".footer ul", {
        scrollTrigger: {
            trigger: ".footer",
            start: "top 90%"
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1
    });

    const allBuyButtons = document.querySelectorAll("button");

    allBuyButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const parentCard = btn.closest(".box1, .box2, .box3, .box4, .box5, .box6, .box7");
            const shoeTitle = parentCard ? parentCard.querySelector("h1, .span4")?.innerText : "Nike Shoe";
            const shoePrice = parentCard ? parentCard.querySelector(".price")?.innerText : "$234";

            Swal.fire({
                title: "Add to Cart?",
                text: `Do you want to buy ${shoeTitle} for ${shoePrice}?`,
                icon: "question",
                showCancelButton: true,
                confirmButtonColor: "rgb(250, 80, 18)",
                cancelButtonColor: "#6c757d",
                confirmButtonText: "Yes, Add It!"
            }).then((result) => {
                if (result.isConfirmed) {
                    Swal.fire({
                        title: "Added!",
                        text: `${shoeTitle} added to your cart.`,
                        icon: "success",
                        confirmButtonColor: "rgb(250, 80, 18)",
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            });
        });
    });
});