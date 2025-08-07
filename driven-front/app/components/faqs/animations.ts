export const titleAnim = {
  initial: { opacity: 0, x: -20 },
  inView: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export const faqContAnim = {
  initial: { opacity: 1 },
  inView: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.7,
    },
  },
};

export const faqAnim = {
  initial: { opacity: 0 },
  inView: { opacity: 1, transition: { duration: 0.5 } },
};
