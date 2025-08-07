export const imgAnim = {
  initial: { opacity: 0, x: 20 },
  inView: { opacity: 1, x: 0, transition: { duration: 1, delay: 0.5 } },
};

export const titleAnim = {
  initial: { opacity: 0, x: -20 },
  inView: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      delay: 0.2,
    },
  },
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

export const buttonAnim = {
  initial: { opacity: 0, x: -20 },
  inView: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.7 } },
};
