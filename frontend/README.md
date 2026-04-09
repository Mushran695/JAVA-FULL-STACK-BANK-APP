# Bank App - Frontend Application

A modern, secure, and responsive banking application built with cutting-edge web technologies. This project demonstrates professional full-stack development practices with authentication, authorization, and a comprehensive dashboard.

## 🎯 Project Overview

Bank App is a fully functional frontend application for a banking system, featuring:
- Secure user authentication and authorization
- Role-based access control (Admin and User roles)
- Responsive dashboard with real-time data management
- User profile management
- Modern UI/UX with dark mode support
- Production-ready code structure

## 🛠️ Technology Stack

### Frontend Framework & Tools
- **React 18+** - UI library with hooks and functional components
- **TypeScript** - Type-safe development with strict mode enabled
- **Vite** - Next-generation build tool with HMR
- **React Router v6** - Client-side routing and navigation
- **Tailwind CSS** - Utility-first CSS framework for responsive design

### State Management & Data Fetching
- **TanStack React Query** - Server state management and data fetching
- **Axios** - Promise-based HTTP client with interceptors
- **React Context API** - Global state management for authentication

### UI Components & Styling
- **Custom Component Library** - Shadcn/ui components (Accordion, Dialog, Dropdown, Forms, etc.)
- **Lucide Icons** - Modern, consistent icon set
- **Sonner** - Toast notifications system
- **Radix UI** - Headless UI primitives

### Testing & Quality Assurance
- **Vitest** - Fast unit testing framework
- **Playwright** - End-to-end testing
- **ESLint** - Code linting and best practices
- **TypeScript** - Static type checking

### Development Workflow
- **Bun** - Fast JavaScript runtime and package manager
- **PostCSS** - CSS transformations and autoprefixing
- **Tailwind CSS** - Design tokens and responsive utilities

## 📁 Project Structure

```
src/
├── api/                 # API integration layer
│   ├── auth.ts         # Authentication endpoints
│   └── axios.ts        # Axios configuration & interceptors
├── components/         # Reusable React components
│   ├── ui/            # Shadcn/ui component library
│   ├── Navbar.tsx     # Top navigation component
│   ├── AppSidebar.tsx # Navigation sidebar
│   ├── FormInput.tsx  # Reusable form input
│   └── ...
├── context/           # React Context providers
│   └── AuthContext.tsx # Authentication context
├── hooks/             # Custom React hooks
│   ├── use-mobile.tsx # Mobile responsiveness
│   └── use-toast.ts   # Toast notifications
├── pages/             # Page components
│   ├── Login.tsx      # Login page
│   ├── Register.tsx   # Registration page
│   ├── Dashboard.tsx  # Main dashboard
│   ├── Profile.tsx    # User profile page
│   └── ...
├── lib/               # Utilities and helpers
│   └── utils.ts       # Common utility functions
└── test/              # Testing files
    ├── example.test.ts
    └── setup.ts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun runtime
- npm, yarn, or bun package manager

### Installation

```bash
# Install dependencies using Bun
bun install

# Or using npm
npm install
```

### Development Server

```bash
# Start development server with HMR
bun run dev

# Or using npm
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
# Create optimized production build
bun run build

# Or using npm
npm run build
```

### Running Tests

```bash
# Run unit tests
bun run test

# Run E2E tests
bun run test:e2e

# Run tests in watch mode
bun run test:watch
```

## 🔐 Key Features

### Authentication System
- JWT-based authentication
- Secure password handling
- Protected routes with ProtectedRoute component
- Automatic token refresh
- Role-based access control

### Dashboard & User Management
- CRUD operations for user management
- Real-time data updates with React Query
- Role-based UI rendering
- User filtering and search

### Responsive Design
- Mobile-first approach
- Tailwind CSS responsive utilities
- Mobile sidebar toggle
- Adaptive layout for all screen sizes

### Error Handling
- Axios interceptors for API errors
- User-friendly error messages
- Form validation with feedback
- Toast notifications for user actions

## 📊 Performance Features

- Tree-shaking and code splitting with Vite
- Optimized bundle size
- Lazy loading of routes
- Efficient re-renders with React hooks
- CSS-in-JS with Tailwind for minimal CSS

## 🎨 UI/UX Highlights

- Clean, modern interface
- Consistent design system
- Accessible components (ARIA labels)
- Dark mode support via Tailwind
- Smooth animations and transitions
- Loading states and spinners
- Empty states and error screens

## 🔧 Configuration Files

- `vite.config.ts` - Build configuration
- `tailwind.config.ts` - Design tokens and theme
- `tsconfig.json` - TypeScript compiler options
- `eslint.config.js` - Code quality rules
- `vitest.config.ts` - Testing framework setup
- `playwright.config.ts` - E2E testing configuration

## 📈 Code Quality Standards

- **Type Safety**: Strict TypeScript mode enabled
- **Code Formatting**: Consistent code style
- **Testing**: Unit and E2E test coverage
- **Performance**: Optimized bundle and runtime performance
- **Accessibility**: WCAG compliance
- **Documentation**: Clear inline comments and type definitions

## 🌟 Learning Outcomes

This project demonstrates proficiency in:
- Modern React patterns (hooks, context, custom hooks)
- TypeScript for type-safe development
- State management with React Query and Context API
- Responsive design with Tailwind CSS
- API integration and error handling
- Testing with Vitest and Playwright
- Build optimization with Vite
- Professional project structure and documentation

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 About

Built with best practices for production-ready applications, this project showcases modern frontend development techniques and can serve as a solid foundation or reference for similar projects.
