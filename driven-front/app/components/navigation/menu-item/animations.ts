export const menuItemAnims = {
    open: {
        opacity: 1,
        height: 'auto',
        transition: {
            opacity: { duration: 1, ease: 'linear' },
            height: { duration: 0.7, ease: [0.04, 0.62, 0.23, 0.98] },
        },
    },
    collapsed: {
        opacity: 0,
        height: 0,
        transition: {
            opacity: { duration: 0.2, ease: 'linear' },
            height: { duration: 0.7, ease: [0.04, 0.62, 0.23, 0.98] },
        },
    },
};
