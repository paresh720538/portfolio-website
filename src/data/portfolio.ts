export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  location: string;
  experience: string;
  email: string;
  phone: string;
  linkedin: string;
  github?: string;
  avatar?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'backend' | 'frontend' | 'database' | 'devops' | 'tools';
  icon: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  duration: string;
  location: string;
  description: string;
  projects: Project[];
  technologies: string[];
  achievements: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  metrics?: {
    label: string;
    value: string;
  }[];
  github?: string;
  demo?: string;
  image?: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  grade: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  location: string;
  availability: 'Available' | 'Busy' | 'Open to opportunities';
}

// Personal Information
export const personalInfo: PersonalInfo = {
  name: "Paresh Tripathy",
  title: "Python Developer & Software Engineer",
  tagline: "Building scalable microservices and cloud solutions with Python expertise",
  location: "Noida, Uttar Pradesh, India",
  experience: "3.7+ years",
  email: "pareshtripathy071@gmail.com",
  phone: "+91 7205384589",
  linkedin: "linkedin.com/in/paresh-tripathy-9a3441256",
  github: "github.com/paresh-tripathy", // You can update this with actual GitHub
};

// Core Skills
export const skills: Skill[] = [
  // Backend
  { name: "Python", level: 95, category: "backend", icon: "🐍" },
  { name: "Django", level: 90, category: "backend", icon: "🎯" },
  { name: "FastAPI", level: 85, category: "backend", icon: "⚡" },
  { name: "Flask", level: 80, category: "backend", icon: "🌶️" },
  { name: "REST APIs", level: 90, category: "backend", icon: "🔗" },
  { name: "Microservices", level: 85, category: "backend", icon: "🏗️" },
  
  // Databases
  { name: "PostgreSQL", level: 85, category: "database", icon: "🐘" },
  { name: "MySQL", level: 80, category: "database", icon: "🗄️" },
  { name: "MongoDB", level: 75, category: "database", icon: "🍃" },
  { name: "Redis", level: 70, category: "database", icon: "📦" },
  
  // DevOps & Cloud
  { name: "AWS", level: 80, category: "devops", icon: "☁️" },
  { name: "Docker", level: 85, category: "devops", icon: "🐳" },
  { name: "GitLab CI/CD", level: 75, category: "devops", icon: "🔄" },
  { name: "Linux", level: 80, category: "devops", icon: "🐧" },
  
  // Frontend
  { name: "React", level: 70, category: "frontend", icon: "⚛️" },
  { name: "JavaScript", level: 75, category: "frontend", icon: "📜" },
  { name: "TypeScript", level: 70, category: "frontend", icon: "📘" },
  { name: "HTML/CSS", level: 80, category: "frontend", icon: "🎨" },
  
  // Tools
  { name: "Git", level: 85, category: "tools", icon: "🌿" },
  { name: "Postman", level: 80, category: "tools", icon: "📮" },
  { name: "Celery", level: 75, category: "tools", icon: "🥬" },
  { name: "JWT/OAuth2", level: 80, category: "tools", icon: "🔐" },
];

// Professional Experience
export const experiences: Experience[] = [
  {
    id: "chetu",
    company: "Chetu India Pvt Ltd",
    position: "Python Developer",
    duration: "Jun 2024 – Present",
    location: "Noida, India",
    description: "Leading development of enterprise-scale web applications with focus on real estate and healthcare domains.",
    technologies: ["Python", "Django", "FastAPI", "PostgreSQL", "AWS", "Docker", "Celery"],
    achievements: [
      "Developed global property search algorithms",
      "Optimized response times by 40%",
      "Integrated Sumsub for document verification",
      "Implemented multi-tenant SaaS architecture"
    ],
    projects: [
      {
        id: "real-estate-platform",
        title: "Real Estate Platform (Zillow-like)",
        description: "Comprehensive property management and search platform with advanced filtering and global reach.",
        technologies: ["Django REST Framework", "PostgreSQL", "Celery", "Redis", "AWS S3"],
        features: [
          "Global property search with advanced algorithms",
          "Asynchronous processing via Celery",
          "Sumsub integration for document verification",
          "Interactive property tour communication",
          "Real-time notifications",
          "Advanced property filtering system"
        ],
        metrics: [
          { label: "Properties Listed", value: "50,000+" },
          { label: "Daily Searches", value: "10,000+" },
          { label: "Response Time", value: "< 200ms" }
        ]
      },
      {
        id: "healthcare-cloud",
        title: "Healthcare Cloud Application",
        description: "Secure, scalable healthcare management platform with automated SaaS functionality.",
        technologies: ["Flask", "MySQL", "Docker", "AWS", "PCA/PLS Analysis"],
        features: [
          "Multi-tenant SaaS functionality",
          "Automated patient data processing",
          "PCA/PLS analysis modules",
          "Secure Docker-based offline deployment",
          "HIPAA compliant data handling",
          "Real-time health monitoring dashboards"
        ],
        metrics: [
          { label: "Response Time Improvement", value: "40%" },
          { label: "Patients Managed", value: "25,000+" },
          { label: "Uptime", value: "99.9%" }
        ]
      }
    ]
  },
  {
    id: "hostmud",
    company: "Hostmud Cloud Solutions",
    position: "Python Developer",
    duration: "Jan 2022 – May 2024",
    location: "Remote",
    description: "Specialized in building high-performance backend systems and e-commerce solutions with focus on scalability and security.",
    technologies: ["FastAPI", "PostgreSQL", "AWS", "Docker", "Redis", "JWT"],
    achievements: [
      "Managed 40,000+ employee records",
      "Processed 3.6M+ monthly records",
      "Implemented JWT/OAuth2 security",
      "Built real-time analytics dashboards"
    ],
    projects: [
      {
        id: "customer-relationship-service",
        title: "Customer Relationship Service (CRS)",
        description: "Enterprise-grade CRS platform managing large-scale employee and customer data with high-performance processing.",
        technologies: ["FastAPI", "PostgreSQL", "Redis", "Celery", "JWT", "AWS"],
        features: [
          "Batch processing & multithreading optimization",
          "JWT/OAuth2 authentication system",
          "Indexed queries for high efficiency",
          "Real-time data synchronization",
          "Advanced search and filtering",
          "Automated backup and recovery"
        ],
        metrics: [
          { label: "Employees Managed", value: "40,000+" },
          { label: "Monthly Records", value: "3.6M+" },
          { label: "Query Performance", value: "< 50ms" }
        ]
      },
      {
        id: "ecommerce-platform",
        title: "E-commerce Platform",
        description: "Comprehensive e-commerce solution with real-time analytics and inventory management.",
        technologies: ["Django", "PostgreSQL", "AWS EC2", "Redis", "Celery"],
        features: [
          "Real-time analytics dashboards",
          "Automated inventory management",
          "Custom reporting modules",
          "Payment gateway integration",
          "Auto-scaling infrastructure",
          "Advanced order processing system"
        ],
        metrics: [
          { label: "Orders Processed", value: "100,000+" },
          { label: "Uptime", value: "99.8%" },
          { label: "Load Time", value: "< 2s" }
        ]
      }
    ]
  }
];

// Education
export const education: Education[] = [
  {
    degree: "B-Tech, Computer Science",
    institution: "Gandhi Engineering College",
    duration: "2020–2024",
    grade: "SGPA: 8.4"
  },
  {
    degree: "Higher Secondary",
    institution: "KIIT Higher Secondary School",
    duration: "2018–2020",
    grade: "SGPA: 7.5"
  }
];

// Featured Projects (beyond work experience)
export const featuredProjects: Project[] = [
  {
    id: "microservices-architecture",
    title: "Microservices Architecture Framework",
    description: "Scalable microservices framework with API gateway, service discovery, and monitoring.",
    technologies: ["FastAPI", "Docker", "Redis", "PostgreSQL", "Nginx"],
    features: [
      "Service discovery and load balancing",
      "Centralized logging and monitoring",
      "API rate limiting and caching",
      "Health check endpoints",
      "Auto-scaling capabilities"
    ],
    github: "https://github.com/paresh-tripathy/microservices-framework"
  },
  {
    id: "data-pipeline",
    title: "Real-time Data Processing Pipeline",
    description: "High-throughput data processing system for real-time analytics and reporting.",
    technologies: ["Python", "Apache Kafka", "Redis", "MongoDB", "AWS Lambda"],
    features: [
      "Real-time data ingestion",
      "Stream processing with Kafka",
      "Automated data validation",
      "Custom analytics engine",
      "Dashboard visualization"
    ],
    metrics: [
      { label: "Events/Second", value: "10,000+" },
      { label: "Latency", value: "< 100ms" },
      { label: "Accuracy", value: "99.9%" }
    ]
  }
];

// Contact Information
export const contactInfo: ContactInfo = {
  email: "pareshtripathy071@gmail.com",
  phone: "+91 7205384589",
  linkedin: "linkedin.com/in/paresh-tripathy-9a3441256",
  location: "Noida, Uttar Pradesh, India",
  availability: "Open to opportunities"
};

// Core Competencies (for quick reference)
export const coreCompetencies = [
  "Microservices Architecture (Django, FastAPI, Flask)",
  "Cloud & DevOps (AWS, Docker, GitLab CI/CD)",
  "Databases (PostgreSQL, MySQL, MongoDB)",
  "API Development & Integration",
  "Data Processing & Analytics"
];

// Navigation Menu
export const navigationMenu = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

// Social Media Links
export const socialLinks = [
  {
    name: 'LinkedIn',
    url: `https://${personalInfo.linkedin}`,
    icon: 'linkedin'
  },
  {
    name: 'GitHub',
    url: `https://${personalInfo.github}`,
    icon: 'github'
  },
  {
    name: 'Email',
    url: `mailto:${personalInfo.email}`,
    icon: 'mail'
  }
];

// Theme Configuration
export const themeConfig = {
  colors: {
    dark: {
      bg: '#0A0A0A',
      card: '#1F1F23',
      border: '#27272A',
      text: '#FFFFFF',
      muted: '#9CA3AF'
    },
    light: {
      bg: '#FFFFFF',
      card: '#F8FAFC',
      border: '#E2E8F0',
      text: '#0A0A0A',
      muted: '#6B7280'
    },
    accent: {
      from: '#6366f1',
      to: '#8b5cf6'
    },
    success: '#10B981'
  }
};
