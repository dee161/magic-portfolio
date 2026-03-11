# Magic Portfolio - Project Overview

## 🎯 Project Summary
**Magic Portfolio** is a modern, beginner-friendly portfolio template built with **Next.js 16** and **Once UI** design system. It provides a clean, customizable showcase for designers and developers with built-in support for projects, blog posts, galleries, and more.

### Key Info
- **Framework**: Next.js 16 with React 19
- **Design System**: Once UI
- **Content Format**: MDX (Markdown with JSX)
- **Node Version**: v18.17+
- **Styling**: SCSS + CSS-in-JS (Once UI tokens)

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with theme setup
│   ├── page.tsx           # Home page
│   ├── about/             # About/CV page
│   ├── work/              # Portfolio projects
│   │   ├── page.tsx
│   │   ├── [slug]/        # Individual project page
│   │   └── projects/      # Project MDX content
│   ├── blog/              # Blog section
│   │   ├── posts/         # Blog post MDX files
│   │   └── [slug]/        # Individual post page
│   ├── gallery/           # Image gallery page
│   └── api/               # Backend routes
│       ├── authenticate/
│       ├── check-auth/
│       ├── og/            # Open Graph image generation
│       └── rss/           # RSS feed
│
├── components/            # Reusable React components
│   ├── Header.tsx         # Sticky navigation
│   ├── Footer.tsx         # Footer with social links
│   ├── ProjectCard.tsx    # Project display card
│   ├── work/
│   │   └── Projects.tsx   # Project list component
│   ├── blog/
│   │   ├── Posts.tsx      # Blog list component
│   │   ├── Post.tsx       # Individual blog post view
│   │   └── ShareSection.tsx
│   └── gallery/
│       └── GalleryView.tsx
│
├── resources/             # Configuration & data
│   ├── content.tsx        # All site content (person, home, about, etc.)
│   ├── once-ui.config.ts  # UI/design tokens configuration
│   ├── icons.ts           # Icon registry (from react-icons)
│   └── custom.css         # Custom styling overrides
│
├── types/                 # TypeScript definitions
│   ├── content.types.ts   # Content type definitions
│   └── config.types.ts    # Configuration types
│
└── utils/                 # Utility functions
    └── utils.ts           # MDX file reading & post processing
```

---

## 🎨 UI Components & Design System

### Once UI Architecture
Built on **Once UI**, a design system with:
- **Components**: Heading, Text, Button, Column, Row, Grid, Card, etc.
- **Layout system**: Flexbox-based, responsive
- **Design tokens**: Colors, spacing, typography, effects
- **Data attributes**: CSS-driven theming (`data-theme`, `data-brand`, `data-neutral`, etc.)

### Key UI Components

#### 1. **Header** (`Header.tsx`)
- Sticky/fixed navigation bar
- Dynamic navigation based on route configuration
- Time zone display (if enabled in config)
- Theme toggle button
- Responsive on mobile (hides items on small screens)
- Uses `usePathname()` hook to highlight active route

```tsx
Features:
- Location display (top-left)
- Navigation buttons (home, about, work, blog, gallery)
- Theme switcher
- Time display with live updates every 1 second
```

#### 2. **ProjectCard** (`ProjectCard.tsx`)
- Displays portfolio projects with:
  - Image carousel/slider
  - Project title & description
  - Team member avatars (if any)
  - Links to case study and live project
- Responsive design

#### 3. **Projects List** (`work/Projects.tsx`)
- Fetches all MDX project files
- Supports range filtering: `range={[1, 5]}` (show projects 1-5)
- Supports exclusions: `exclude={['project-slug']}`
- Auto-sorts by publish date (newest first)
- Maps to ProjectCard components

#### 4. **Posts List** (`blog/Posts.tsx`)
- Similar to Projects, but for blog posts
- Grid layout configurable (1, 2, or 3 columns)
- Optional thumbnail display
- Customizable direction (row/column)

#### 5. **Footer** (`Footer.tsx`)
- Copyright notice with dynamic year
- Social media icon links
- Attribution to Once UI (required for free license)
- Responsive layout

#### 6. **Theme Toggle** (`ThemeToggle.tsx`)
- Light/Dark/System theme switcher
- Persists theme selection in local storage
- Uses CSS data attributes for theme application

---

## 📄 Pages Structure

### 1. **Home Page** (`page.tsx`)
```tsx
Elements:
- Featured project section
- Hero headline ("Building bridges between design and code")
- Introduction text
- Featured project link (highlighted)
- Recent projects showcase
- Newsletter signup (optional)
- Latest blog posts
- Call-to-action buttons
```

**Uses components**: RevealFx (animation), Projects, Posts, Mailchimp

### 2. **About Page** (`about/page.tsx`)
- Personal introduction with avatar
- Table of Contents (optional)
- Work experience with achievements & images
- Skills & expertise
- Education
- Calendar/availability link
- Social media links (marked as "essential")

### 3. **Work/Projects Page** (`work/page.tsx`)
- Lists all portfolio projects
- Displays Projects component with no filtering
- Generates SEO metadata & schema

### 4. **Blog Page** (`blog/page.tsx`)
- Grid of blog posts
- Configurable columns & layout
- Links to individual post pages

### 5. **Individual Project Page** (`work/[slug]/page.tsx`)
- Full case study display
- MDX content rendering
- Related projects suggestions
- Password protection support

---

## 📝 Content Management System

### Configuration Files

#### **`content.tsx`** (Main content config)
Exports all site content as TypeScript objects:

```tsx
person: Person {
  firstName, lastName, name, role, avatar, email, location, languages
}

social: Social[] {
  name, icon, link, essential (for about page)
}

home: Home {
  path, image, title, description, headline, featured, subline
}

about: About {
  path, avatar, intro, work, education, skills...
}

work: Work {
  path, title, display (show/hide section)
}

blog: Blog {
  path, title, display
}

gallery: Gallery {
  path, title, display, images
}
```

#### **`once-ui.config.ts`** (UI/Design config)
```tsx
baseURL: string              // For SEO
routes: RoutesConfig         // Which pages are enabled
protectedRoutes: {}          // Password-protected paths
fonts: FontConfig            // Heading, body, label, code fonts
style: StyleConfig           // Brand colors, theme, borders, scaling
display: DisplayConfig       // Show location, time, theme switcher
dataStyle: DataStyleConfig   // Chart/data visualization styling
```

### MDX Content Files

**Projects**: `src/app/work/projects/*.mdx`
```mdx
---
title: "Project Title"
publishedAt: "2024-01-15"
summary: "Brief description"
images: ["/images/projects/project-01/image.jpg"]
team: 
  - name: "Person Name"
    role: "Role"
    avatar: "/images/avatar.jpg"
    linkedIn: "url"
link: "https://live-project-url.com"
---

## Content here...
```

**Blog Posts**: `src/app/blog/posts/*.mdx`
```mdx
---
title: "Post Title"
publishedAt: "2024-01-15"
summary: "Summary text"
image: "/images/post-image.jpg"
tag: "Category"
---

## Content here...
```

---

## ⚙️ Logic & Core Features

### 1. **Content Loading** (`utils/utils.ts`)
```tsx
getPosts(customPath) → MDX File Processing
├── getMDXFiles()      // Read .mdx files from directory
├── readMDXFile()      // Parse frontmatter & content (gray-matter)
├── getMDXData()       // Convert to JS objects
└── Returns: { metadata, slug, content }

Features:
- Front matter parsing (YAML headers)
- Slug generation from filename
- Metadata extraction (title, date, images, etc.)
- Not found handling
```

### 2. **Dynamic Routing**
- `[slug]` routes use `generateStaticParams()` for SSG
- Falls back to ISR (Incremental Static Regeneration) in production
- Supports password-protected routes via cookies

### 3. **SEO & Metadata**
```tsx
generateMetadata() {
  Meta.generate() → Creates structured metadata
  Schema.generate() → JSON-LD schema for search engines
  
Includes:
- Title, description, OG image
- Canonical URLs
- Author information (schema)
- Article/BreadcrumbList schema
}
```

### 4. **Open Graph Image Generation**
- Dynamic OG images via `/api/og/generate?title=...`
- Used for social media previews
- Cached for performance

### 5. **Password Protection**
- Routes listed in `protectedRoutes` config
- Validation via `/api/check-auth`
- Cookie-based: `authToken === "authenticated"`
- Environment variable: `NEXT_PUBLIC_AUTH_PASSWORD`

### 6. **Theme System**
```tsx
Initialization:
1. Inline script in layout.tsx (no FOUC - Flash of Unstyled Content)
2. Sets default values from once-ui.config
3. Resolves system theme preference
4. Applies CSS data attributes

Theme Storage:
- localStorage: 'theme-preference'
- Syncs across tabs (storage event listener)

Available themes:
- light | dark | system (auto-detect)

Data attributes control:
- data-theme: light/dark
- data-brand: Brand color (cyan, blue, etc.)
- data-neutral: Neutral color (gray, sand, etc.)
- data-accent: Accent color
- data-solid-style: flat/plastic
- data-border: rounded/playful/conservative/sharp
- data-scaling: 90-110%
```

### 7. **Responsive Breakpoints**
Once UI uses these responsive prefixes:
- `s={}` Small screens (< 960px)
- `m={}` Medium screens
- `l={}` Large screens

Example:
```tsx
<Header s={{ position: "fixed" }} /> // Fixed on mobile, default on desktop
```

### 8. **Time Zone Display**
```tsx
TimeDisplay component:
- Accepts IANA timezone (e.g., "Asia/Jakarta")
- Formats time to HH:MM:SS
- Updates every 1 second
- Uses Intl.DateTimeFormat for localization
```

---

## 🔌 API Routes

### `/api/authenticate/route.ts`
- POST: Validates password
- Sets authentication cookie

### `/api/check-auth/route.ts`
- GET: Checks if user is authenticated
- Reads `authToken` cookie
- Returns `{ authenticated: true/false }`

### `/api/og/generate/route.tsx`
- Dynamic Open Graph image generation
- Query params: `title`, `description`, etc.
- Uses `next/og` for image rendering

### `/api/og/fetch/route.ts`
- Fetches external OG images

### `/api/og/proxy/route.ts`
- Proxies OG images

### `/api/rss/route.ts`
- Generates RSS feed for blog posts

---

## 🔐 Type System

### Main Types
```tsx
Person              // Author info
Social              // Social media links
Home, About, Work   // Page configurations
Newsletter          // Newsletter settings
ProjectMetadata     // Project frontmatter
BlogMetadata        // Blog post frontmatter
```

### Configuration Types
```tsx
RoutesConfig        // { "/": true, "/about": true, ... }
StyleConfig         // Theme tokens (colors, borders, etc.)
DisplayConfig       // UI feature toggles
ProtectedRoutesConfig // Password-protected paths
```

---

## 🚀 Development Workflow

### Customize Site
1. Edit `src/resources/content.tsx` - Change person info, links, descriptions
2. Edit `src/resources/once-ui.config.ts` - Change colors, fonts, theme
3. Edit `public/images/` - Replace images

### Add Projects
```bash
Create: src/app/work/projects/my-project.mdx
Copy frontmatter from existing project
Add images to public/images/projects/
```

### Add Blog Posts
```bash
Create: src/app/blog/posts/my-post.mdx
Copy frontmatter from existing post
```

### Environmental Variables
```
NEXT_PUBLIC_AUTH_PASSWORD=your-password  // For protected routes
```

---

## 📊 Technology Stack Summary

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16, React 19 |
| **Design** | Once UI (custom design system) |
| **Styling** | SCSS, CSS-in-JS tokens |
| **Content** | MDX with gray-matter parsing |
| **Routing** | Next.js App Router with dynamic routes |
| **Fonts** | Google Fonts (Geist family) |
| **Icons** | react-icons |
| **SEO** | next/og, JSON-LD schema |
| **Code Quality** | Biome (formatter/linter) |

---

## ✨ Key Features at a Glance

✅ **Responsive** - Mobile-first design with Once UI breakpoints  
✅ **MDX Content** - Write blog/projects in Markdown with JSX  
✅ **SEO Ready** - Auto-generated metadata, OG images, schemas  
✅ **Customizable** - Single config file for colors, fonts, routes  
✅ **Password Protected** - Secure sensitive projects  
✅ **Dark/Light Mode** - Theme toggle with system preference detection  
✅ **Social Links** - Automatic sidebar generation from config  
✅ **Newsletter** - Mailchimp integration ready  
✅ **Animations** - RevealFx, transitions via Once UI  
✅ **Performance** - Static generation (SSG) + ISR support
