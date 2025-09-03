# Paresh Tripathy Portfolio Website - Development Guide

## Project Overview
Modern, AI-powered portfolio website for Paresh Tripathy, Python Developer with 3.7+ years of experience.

## Tech Stack
- **Framework**: React 18+ with Vite
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Icons**: Lucide React

## Development Commands
```bash
npm run dev          # Start development server (port 3000)
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
npm run clean        # Clean build directory
```

## Project Structure
```
src/
├── components/       # React components
│   ├── Header.tsx   # Navigation with dark mode toggle
│   ├── Hero.tsx     # Landing section with animations
│   ├── About.tsx    # Skills and competencies
│   ├── Experience.tsx # Professional timeline
│   ├── Projects.tsx # Project showcase
│   ├── Skills.tsx   # Skills visualization
│   ├── Contact.tsx  # Contact form
│   ├── Footer.tsx   # Footer with links
│   └── AIChatbot.tsx # AI assistant
├── data/
│   └── portfolio.ts # All portfolio data (TypeScript)
├── index.css        # Tailwind imports and custom styles
└── App.tsx          # Main application component
```

## Design System
- **Colors**: Blue to purple gradients (#6366f1 → #8b5cf6)
- **Dark Mode**: Full support with smooth transitions
- **Typography**: Inter for UI, JetBrains Mono for code
- **Animations**: Framer Motion with stagger effects
- **Responsive**: Mobile-first design approach

## Key Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark/Light mode toggle
- ✅ Smooth scroll navigation
- ✅ Animated transitions and micro-interactions
- ✅ Professional experience timeline
- ✅ Interactive project showcase
- ✅ Skills visualization
- ✅ Contact form with validation
- ✅ AI chatbot for portfolio Q&A
- ✅ Performance optimized

## Data Management
All portfolio content is managed through TypeScript interfaces in `src/data/portfolio.ts`:
- Personal information and contact details
- Professional experience and projects
- Skills with proficiency levels
- Education and achievements

## Performance Considerations
- Code splitting for vendor libraries
- Optimized animations with Framer Motion
- Lazy loading for images
- Efficient re-renders with React best practices

## Theme Configuration
Dark/Light mode switching with:
- System preference detection
- Local storage persistence
- Smooth CSS transitions
- Tailwind dark mode classes

## AI Features
- Interactive chatbot for portfolio Q&A
- Context-aware responses about skills and experience
- Smart recommendations (can be enhanced with API integration)

## Deployment Ready
- Production build optimization
- Static site generation
- SEO-friendly structure
- Accessibility compliance
