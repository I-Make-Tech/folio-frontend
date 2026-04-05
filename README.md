# Folio Frontend

**Folio** is a modern web application that transforms your resume into a dynamic, interactive live portfolio. This is the frontend built with cutting-edge web technologies.

## Overview

Folio Frontend provides an elegant, responsive interface for showcasing your professional work, education, achievements, and contact information. Whether you're a developer, designer, or any professional, Folio transforms your resume data into an engaging portfolio website.

## Features

- 🎨 **Modern, Responsive Design** - Beautiful interface that works seamlessly on all devices
- ✨ **Smooth Animations** - Framer Motion-powered interactions for engaging user experience
- 🌓 **Dark/Light Mode Toggle** - Theme switching for user preference
- 📝 **Resume to Portfolio** - Convert structured resume data into visual portfolio sections
- ✏️ **Editable Content** - Edit and update your portfolio information in real-time
- 📤 **Project Uploads** - Showcase your projects with images and descriptions
- 📧 **Contact Management** - Integrated contact form for potential clients/employers
- ⚡ **Optimized Performance** - Built with Next.js 16 and Turbopack for blazing-fast speeds
- 🎎 **Component-Based** - Reusable UI components for consistent design

## Tech Stack

- **Frontend Framework**: [Next.js 16](https://nextjs.org/) with Turbopack
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/) + [PostCSS](https://postcss.org/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) + [React Icons](https://react-icons.github.io/react-icons/)
- **Forms**: [Tailwind CSS Forms](https://github.com/tailwindlabs/tailwindcss-forms)

## Project Structure

```
src/
├── app/                     # Next.js app directory
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout component
│   ├── page.tsx            # Home page
│   ├── contact/            # Contact page
│   ├── edit/               # Edit portfolio page
│   ├── portfolio/          # Portfolio view page
│   ├── projects/           # Projects showcase page
│   └── upload/             # Project upload page
├── components/             # Reusable components
│   ├── About.tsx          # About section
│   ├── Education.tsx      # Education section
│   ├── Hero.tsx           # Hero/header section
│   ├── Work.tsx           # Work experience section
│   └── ThemeToogle.tsx    # Theme toggle component
└── ThemeProvider.tsx       # Theme context provider

public/
├── files/                  # Static files
└── images/                 # Image assets
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone git@github.com:I-Make-Tech/folio-frontend.git
   cd folio-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables** (if needed)
   ```bash
   cp .env.example .env.local
   ```

### Development

Start the development server with Turbopack:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

The application will auto-reload as you make changes to the code.

## Available Scripts

- **`npm run dev`** - Start development server with Turbopack hot reload
- **`npm run build`** - Build the application for production
- **`npm start`** - Start the production server
- **`npm run lint`** - Run ESLint to check code quality

## Key Pages

- **`/`** - Home/Hero page
- **`/portfolio`** - Portfolio showcase
- **`/projects`** - Projects gallery
- **`/contact`** - Contact form
- **`/edit`** - Edit portfolio content
- **`/upload`** - Upload new projects


### Styling

- Tailwind CSS configuration: `tailwind.config.js`
- PostCSS configuration: `postcss.config.mjs`
- Global styles: `src/app/globals.css`

### Theme

Customize the theme through the `ThemeProvider.tsx` component for application-wide theme management.

## Performance Optimization

This project leverages:
- **Next.js 16** with **Turbopack** for faster builds and development
- **Image Optimization** through Next.js Image component
- **Code Splitting** - Automatic route-based code splitting
- **Static Generation** - Optimized static site generation for better performance

## Browser Support

Modern browsers including:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


**Built with ❤️ by imaketech**
