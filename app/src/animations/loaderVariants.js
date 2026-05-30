export const loaderContainer = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
  },

  exit: {
    opacity: 0,
    transition: {
      duration: 1,
    },
  },
};

export const loaderText = {
  hidden: {
    opacity: 0,
    scale: 0.7,
  },

  visible: {
    opacity: 1,
    scale: 1,

    transition: {
      duration: 1,
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
};