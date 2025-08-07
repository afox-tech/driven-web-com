export const creatorsContAnim = {
  initial: { opacity: 1 },
  inView: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.7,
    },
  },
};

export const creatorsAnim = {
  initial: { opacity: 0, y: 50 },
  inView: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
