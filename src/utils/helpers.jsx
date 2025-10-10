// Utility function to combine CSS classes
export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};

// Format date utility
export const formatDate = (dateString) => {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Generate gradient backgrounds
export const getGradientBg = (type = "primary") => {
  const gradients = {
    primary: "bg-gradient-to-br from-primary-600 to-primary-700",
    earth: "bg-gradient-to-br from-earth-500 to-earth-600",
    neutral: "bg-gradient-to-br from-neutral-500 to-neutral-600",
    overlay: "bg-gradient-to-b from-black/50 to-black/30",
  };
  return gradients[type] || gradients.primary;
};

// Responsive image sizes
export const getImageSizes = (breakpoint = "default") => {
  const sizes = {
    thumbnail: "w-20 h-20",
    small: "w-32 h-32",
    medium: "w-64 h-64",
    large: "w-96 h-96",
    hero: "w-full h-screen",
    card: "w-full h-48 sm:h-56 lg:h-64",
    avatar: "w-12 h-12 sm:w-16 sm:h-16",
    default: "w-full h-auto",
  };
  return sizes[breakpoint] || sizes.default;
};

// utils/helpers.js
export const fadeInUp = {
  hidden: { 
    opacity: 0, 
    y: 20 
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: "linear" // Consistent easing
    },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, 
      delayChildren: 0.1,
    },
  },
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// SEO Meta data generator
export const generateSEOMeta = (page) => {
  const seoData = {
    home: {
      title: "Serene Spaces Interior Design - Transform Your Space Into Art",
      description:
        "Professional interior design services for residential and commercial spaces. Creating beautiful, functional environments since 2010.",
      keywords:
        "interior design, home design, commercial design, space planning, 3D visualization",
    },
    about: {
      title: "About Us - Serene Spaces Interior Design",
      description:
        "Learn about our award-winning interior design team and our approach to creating stunning, functional spaces.",
      keywords: "interior designer, design team, about us, design philosophy",
    },
    services: {
      title: "Interior Design Services - Residential & Commercial",
      description:
        "Complete interior design services including residential design, commercial spaces, and 3D visualization.",
      keywords:
        "interior design services, residential design, commercial design, 3D rendering",
    },
    portfolio: {
      title: "Portfolio - Featured Interior Design Projects",
      description:
        "Explore our portfolio of completed interior design projects for homes and businesses.",
      keywords:
        "interior design portfolio, design projects, before and after, design gallery",
    },
  };

  return seoData[page] || seoData.home;
};
