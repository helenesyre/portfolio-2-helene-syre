# Portfolio 2

**Desktop:** ![Homepage Desktop](/public/images/portfolio-desktop.jpg)

This project is my second portfolio project, showcasing my skills in web development, design, and building interactive user interfaces.

Project Link: [https://www.helenesyre.no/](https://www.helenesyre.no/)

## Description

This portfolio project demonstrates my ability to create visually appealing and functional web applications using modern web technologies. It includes various components such as a responsive layout, interactive UI elements and some of my design work. This project highlights my skills in React, Next.js, Tailwind CSS, and form handling with React Hook Form and data validation with Zod.

## Getting Started

To get a local copy of the project up and running, follow these steps:

1. Clone the repository:

```bash
git clone https://github.com/helenesyre/portfolio-2-helene-syre.git
```

2. Navigate to the project directory:

```bash
cd portfolio-2-helene-syre
```

3. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

4. Create a `.env` file in the root of the project and add your environment variables if needed.

```bash
# Example environment variables
NEXT_PUBLIC_API_URL=your_api_url_here
```

5. Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Scripts

The following scripts are available in the project:

```bash
npm run dev      # Start the development server
npm run build    # Build the project for production
npm run start    # Start the production server
npm run lint     # Run linting
```

## Tech Stack

- [Next.js](https://nextjs.org) - React framework for server-side rendering and static site generation.
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework.
- [Lucide React](https://lucide.dev) - Icon library for React.
- [Vercel](https://vercel.com) - Deployment platform for Next.js applications.
- [React Hook Form](https://react-hook-form.com) - Form management library for React.
- [Zod](https://github.com/colinhacks/zod) - TypeScript-first schema declaration and validation library.

## Project Structure

```
app/
  ├─ _components/           # Reusable UI components
  │   ├── about/            # About related components
  │   ├── cards/            # Card related components
  │   ├── footer/           # Footer related components
  │   ├── forms/            # Form related components
  │   ├── header/           # Header section related components
  │   ├── logos/            # Logo related components
  │   ├── navigation/       # Navigation related components
  │   └── ui/               # General UI components
  ├─ _lib/                  # Utility functions and types
  ├─ about/                 # About pages
  │   └── page.tsx          # About page
  ├─ contact/               # Contact pages
  │   └── page.tsx          # Contact page
  ├─ data/                  # Data files and mock data
  │   ├── education.ts      # Education related data
  │   ├── experience.ts     # Experience related data
  │   ├── projects.ts       # Projects related data
  │   └── skills.ts         # Skills related data
  ├─ docs/                  # Documentation files
  ├─ projects/              # Project pages
  │   └── [slug]/           # Dynamic project pages
  │       └── page.tsx      # Project detail page
  └─ page.tsx               # Project listing page
public/                     # Static assets
README.md                   # Project documentation
```

## Deploy

The app is deployed on Vercel. You can find the deployment instructions and more details in the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

---

## Contact

Helene Syre - [@syre_design](https://www.instagram.com/syre_design/) - syrehelene@gmail.com - [Linkedin](https://www.linkedin.com/in/helene-syre/) - [Portfolio](https://www.helenesyre.no/)
