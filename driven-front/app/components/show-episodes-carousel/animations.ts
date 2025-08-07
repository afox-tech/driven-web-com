export const episodeContAnim = {
    initial: { opacity: 1 },
    inView: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.7,
        },
    },
};

export const episodeAnim = {
    initial: { opacity: 0, y: 50 },
    inView: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const titleAnim = {
    initial: { opacity: 0, x: -100 },
    inView: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export const buttonContAnim = {
    initial: { opacity: 1 },
    inView: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,

            delayChildren: 0.7,
        },
    },
};

export const buttonAnim = {
    initial: { opacity: 0, x: -20 },
    inView: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.5 } },
};
