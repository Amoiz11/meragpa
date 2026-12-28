# MeraGPA — GPA & CGPA Calculator

A modern, fast, and responsive GPA & CGPA calculator built with **Next.js**, **Tailwind CSS**, and **Supabase**. Calculate semester GPA, cumulative CGPA, explore university grading systems, and export clean PDF transcripts.

**Live Demo:** [https://meragpa.vercel.app](https://meragpa.vercel.app)

## Features

- **GPA Calculator** — Add courses, credit hours, and grades to instantly calculate semester GPA.
- **CGPA Calculator** — Track multiple semesters and compute your cumulative GPA in real time.
- **University Grading Systems** — Searchable grading scales for supported universities stored in Supabase.
- **PDF Transcript Export** — Generate and download formatted transcript PDFs using `jsPDF` and `jspdf-autotable`.
- **Admin Dashboard** — Manage university grading systems via a protected admin portal.
- **PWA Support** — Includes web app manifest, icons, and service worker for installability.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Backend / Database:** [Supabase](https://supabase.com/) (`@supabase/supabase-js`, `@supabase/ssr`)
- **PDF Generation:** `jspdf` & `jspdf-autotable`
- **Icons:** `lucide-react`
- **Deployment:** [Vercel](https://vercel.com/)

## Project Structure

```text
├── public/                 # Static assets, icons, and service worker
├── src/
│   ├── app/
│   │   ├── admin/          # Admin dashboard & login for managing universities
│   │   ├── cgpa-calculator/# Multi-semester CGPA calculator page
│   │   ├── gpa-calculator/ # Semester GPA calculator page
│   │   ├── grading-system/ # University grading scale reference
│   │   └── terms/          # Terms page
│   ├── components/         # UI, layout, calculator, background & PDF components
│   ├── lib/                # Calculations, constants, and Supabase clients
│   └── types/              # TypeScript type definitions
└── supabase_setup.sql      # Database schema setup script
```

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Amoiz11/meragpa.git
   cd meragpa
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This project is deployed on **Vercel** and connected directly to the `main` branch of this repository for automatic deployments on every push. Make sure the Supabase environment variables are configured in your Vercel project settings.
