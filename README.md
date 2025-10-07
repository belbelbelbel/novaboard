# NovaBoard

A modern SaaS landing page and dashboard web app built for a frontend and mobile engineer's portfolio project.

## Overview

NovaBoard is a premium analytics platform designed to showcase frontend mastery in React, Next.js, and modern UI/UX design. This project demonstrates a complete SaaS application with a public marketing site and a protected user dashboard.

**Built by:** Ronald Belonwu

## Features

- **Landing Page**: Modern hero section, features showcase, pricing tiers, and testimonials
- **Authentication**: Firebase-ready login and signup pages
- **Dashboard**: Protected analytics dashboard with real-time charts and metrics
- **Dark Mode**: Premium dark theme with light mode toggle
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Animations**: Smooth Framer Motion animations throughout

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Auth Ready**: Firebase (Authentication + Firestore)
- **Deployment**: Vercel

## Project Structure

\`\`\`
/
├── app/
│   ├── page.tsx              # Landing page
│   ├── login/page.tsx        # Login page
│   ├── signup/page.tsx       # Signup page
│   ├── dashboard/page.tsx    # Protected dashboard
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles & theme
├── components/
│   ├── navbar.tsx            # Navigation component
│   ├── footer.tsx            # Footer component
│   └── ui/                   # shadcn/ui components
├── data/
│   └── mockData.ts           # Mock analytics data
└── README.md
\`\`\`

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository or download the ZIP file
2. Install dependencies:

\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server:

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Firebase Setup (Optional)

To enable authentication:

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Enable Email/Password authentication in Firebase Console
3. Create a `.env.local` file with your Firebase config:

\`\`\`env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
\`\`\`

4. Update the auth logic in `app/login/page.tsx` and `app/signup/page.tsx`

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or manually:

\`\`\`bash
npm run build
vercel deploy
\`\`\`

## Design Philosophy

- **Premium Dark Theme**: Inspired by modern SaaS products like Vercel and Linear
- **Minimal Animations**: Smooth, professional transitions without being distracting
- **Glassmorphism**: Subtle backdrop blur effects for depth
- **Typography**: Clean, readable fonts with proper hierarchy
- **Spacing**: Consistent padding and margins throughout

## License

This is a portfolio project. Feel free to use it as inspiration for your own projects.

## Contact

Built by Ronald Belonwu - Frontend & Mobile Engineer

- GitHub: [Your GitHub]
- LinkedIn: [Your LinkedIn]
