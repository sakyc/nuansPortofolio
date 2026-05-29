// Framer Motion animation presets and utilities
// These provide consistent animation patterns across the application

export const ANIMATION_EASING = {
  smooth: [0.25, 0.1, 0.25, 1],
  spring: { type: 'spring', stiffness: 100, damping: 30 },
  easeOutExpo: [0.16, 1, 0.3, 1],
};

// Section entrance animation (fade + slide up)
export const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: custom * 0.1,
      ease: ANIMATION_EASING.smooth,
    },
  }),
};

// Stagger container for children elements
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0,
    },
  },
};

// Item animation for staggered lists
export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: ANIMATION_EASING.smooth,
    },
  },
};

// Scale animation on hover
export const scaleOnHover = {
  whileHover: { scale: 1.02 },
  transition: { duration: 0.3 },
};

// Floating animation
export const floatingAnimation = {
  y: [0, -10, 0],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

// Fade in animation
export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: custom * 0.1,
      ease: ANIMATION_EASING.smooth,
    },
  }),
};

// Slide from left animation
export const slideFromLeftVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: custom * 0.1,
      ease: ANIMATION_EASING.smooth,
    },
  }),
};

// Slide from right animation
export const slideFromRightVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: custom * 0.1,
      ease: ANIMATION_EASING.smooth,
    },
  }),
};

// Spring animation for popping elements
export const popInVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (custom: number = 0) => ({
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.5,
      delay: custom * 0.1,
      ...ANIMATION_EASING.spring,
    },
  }),
};

// Scroll trigger view options (common across app)
export const viewportConfig = {
  once: true,
  amount: 0.1,
};

// Counter animation configuration
export const counterConfig = {
  duration: 2,
  ease: ANIMATION_EASING.easeOutExpo,
};

// Tap animation for buttons
export const tapScale = {
  whileTap: { scale: 0.95 },
};

// Hover lift effect
export const hoverLift = {
  whileHover: { y: -4 },
  transition: { duration: 0.3 },
};
