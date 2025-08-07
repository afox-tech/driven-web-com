export const carouselContAnim = {
    initial: { opacity: 1 },
    inView: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.2,
        },
    },
};

export const itemAnim = {
    initial: { opacity: 0, y: 50 },
    inView: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const buttonsAnim = {
    initial: { opacity: 0 },
    inView: { opacity: 1, transition: { duration: 0.5, delay: 1 } },
};
