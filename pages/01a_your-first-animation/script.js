gsap.to('.card', {
    opacity: 5, scale: 1, duration: 5,
    onComplete: () => {
        gsap.to('.card', {
            y: +210,
            y: -210,
            x: +210,
            x: -210,
            repeat: -1,
            duration: 1,
            yoyo: true,
        });

    }
});  