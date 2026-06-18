export const brandConfig = {
  // Brand Identity
  name: "Pixel Nest",
  tagline: "Crafting Digital Excellence",
  industry: "IT Services & Digital Transformation",
  
  // Color Palette
  colors: {
    primary: "#45A29E",      // Teal - Primary brand color
    accent: "#FFD34F",       // Golden Yellow - CTA & highlights
    dark: "#1A1A1A",         // Deep black
    light: "#F8F9FA",        // Light background
    neutral: {
      50: "#FAFAFA",
      100: "#F5F5F5", 
      200: "#E5E5E5",
      300: "#D4D4D4",
      400: "#A3A3A3",
      500: "#737373",
      600: "#525252",
      700: "#404040",
      800: "#262626",
      900: "#171717"
    }
  },
  
  // Typography
  fonts: {
    display: "var(--font-display)", // Inter for headings
    body: "var(--font-body)",       // Inter for body text
    mono: "var(--font-mono)"        // Monospace for code
  },
  
  // Spacing Scale
  spacing: {
    xs: "0.5rem",    // 8px
    sm: "1rem",      // 16px
    md: "1.5rem",    // 24px
    lg: "2rem",      // 32px
    xl: "3rem",      // 48px
    "2xl": "4rem",   // 64px
    "3xl": "6rem",   // 96px
    "4xl": "8rem"    // 128px
  },
  
  // Border Radius
  radius: {
    sm: "0.5rem",    // 8px
    md: "1rem",      // 16px
    lg: "1.5rem",    // 24px
    xl: "2rem",      // 32px
    "2xl": "3rem"    // 48px
  },
  
  // Shadows
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)"
  },
  
  // Glassmorphism
  glass: {
    light: "rgba(255, 255, 255, 0.1)",
    dark: "rgba(0, 0, 0, 0.1)",
    border: "rgba(255, 255, 255, 0.2)",
    backdrop: "blur(20px)"
  },
  
  // Gradients
  gradients: {
    primary: "linear-gradient(135deg, #45A29E 0%, #2D7D7A 100%)",
    accent: "linear-gradient(135deg, #FFD34F 0%, #FFB800 100%)",
    hero: "linear-gradient(135deg, #45A29E 0%, #2D7D7A 50%, #1A5F5C 100%)",
    glass: "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
    mesh: "radial-gradient(circle at 20% 80%, rgba(69, 162, 158, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 211, 79, 0.1) 0%, transparent 50%)"
  },
  
  // Animation Durations
  animations: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
    slower: "700ms"
  },
  
  // Breakpoints
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px"
  }
};

export const siteConfig = {
  // Site Information
  title: "Pixel Nest - Premium IT Services & Digital Transformation",
  description: "Transform your business with Pixel Nest's premium IT services. Web development, mobile apps, cloud solutions, and digital transformation expertise.",
  url: "https://pixelnest.studio",
  
  // Contact Information
  contact: {
    email: "hello@pixelnest.studio",
    phone: "+1 (234) 567-890",
    address: "Global • Remote First",
    hours: "Mon-Fri: 9AM-6PM EST"
  },
  
  // Social Media
  social: {
    twitter: "https://twitter.com/pixelnest",
    linkedin: "https://linkedin.com/company/pixelnest",
    instagram: "https://instagram.com/pixelnest",
    github: "https://github.com/pixelnest"
  },
  
  // Services
  services: [
    {
      id: "web-development",
      name: "Web Development",
      shortDesc: "Custom websites and web applications",
      longDesc: "Full-stack web development with modern technologies and best practices",
      icon: "Code",
      category: "Development"
    },
    {
      id: "mobile-development", 
      name: "Mobile Development",
      shortDesc: "Native and cross-platform mobile apps",
      longDesc: "iOS and Android development with React Native and Flutter",
      icon: "Smartphone",
      category: "Development"
    },
    {
      id: "ui-ux-design",
      name: "UI/UX Design",
      shortDesc: "Beautiful, intuitive user experiences",
      longDesc: "User-centered design with accessibility and performance focus",
      icon: "Palette",
      category: "Design"
    },
    {
      id: "cloud-devops",
      name: "Cloud & DevOps",
      shortDesc: "Scalable cloud infrastructure and automation",
      longDesc: "AWS, Azure, and Google Cloud solutions with CI/CD pipelines",
      icon: "Cloud",
      category: "Infrastructure"
    },
    {
      id: "ecommerce",
      name: "E-commerce Solutions",
      shortDesc: "Complete online store platforms",
      longDesc: "Shopify, WooCommerce, and custom e-commerce development",
      icon: "ShoppingCart",
      category: "Business"
    },
    {
      id: "automation",
      name: "Automation & Integration",
      shortDesc: "Streamline workflows and connect tools",
      longDesc: "API integrations, workflow automation, and business process optimization",
      icon: "Workflow",
      category: "Business"
    }
  ],
  
  // Industries
  industries: [
    "Technology",
    "Healthcare", 
    "Finance",
    "Education",
    "E-commerce",
    "Manufacturing",
    "Real Estate",
    "Non-profit"
  ],
  
  // Technologies
  technologies: [
    "React", "Next.js", "Node.js", "TypeScript", "Python", "AWS", "Azure", "Docker",
    "Shopify", "WordPress", "Figma", "Framer", "Firebase", "PostgreSQL", "MongoDB"
  ]
};

export default brandConfig;
