export const bgAnim = {
    initial: { opacity: 0 },
    inView: { opacity: 1, transition: { duration: 2 } },
};

export const logoAnim = {
    initial: { opacity: 0, x: -20 },
    inView: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.1 } },
};

export const pAnim = {
    initial: { opacity: 0, x: -20 },
    inView: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.5,
            delay: 0.5,
        },
    },
};

export const descriptionAnim = {
    initial: { opacity: 0, x: -20 },
    inView: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 1 } },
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
