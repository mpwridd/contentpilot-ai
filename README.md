# ContentPilot AI ⚡

AI-powered content creation engine built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Blog Post Generator** — SEO-optimized blog content with multiple formats (listicle, how-to, guide, opinion)
- **Social Media Creator** — Platform-specific posts for Twitter/X, LinkedIn, Instagram, TikTok with character limits and hashtag suggestions
- **Email Template Builder** — Cold outreach, follow-up, newsletter, and promotional email templates
- **Ad Copy Generator** — Google, Facebook, and Instagram ad copy with headline and description variations
- **Content Calendar** — Weekly/monthly view with content type tags and status tracking (draft/scheduled/published)
- **Content History** — Search, filter, and favorite past generated content
- **Theme Toggle** — Light and dark mode support
- **Responsive Design** — Works beautifully on desktop and mobile

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Markdown:** React Markdown
- **Storage:** localStorage

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
app/
├── layout.tsx          # Root layout with Inter font
├── page.tsx            # Main entry point
├── globals.css         # Tailwind styles + animations
├── types.ts            # TypeScript interfaces
├── components/
│   ├── ContentPilot.tsx      # Main app with tab navigation
│   ├── BlogGenerator.tsx     # Blog post creation form
│   ├── SocialPostCreator.tsx # Social media post creator
│   ├── EmailGenerator.tsx    # Email template builder
│   ├── AdCopyGenerator.tsx   # Ad copy generator
│   ├── ContentCalendar.tsx   # Content calendar
│   ├── ContentHistory.tsx    # Content history & favorites
│   ├── ToneSelector.tsx      # Visual tone picker
│   ├── OutputPreview.tsx     # Rich preview with edit/copy/export
│   ├── Sidebar.tsx           # Navigation & stats
│   └── ThemeToggle.tsx       # Dark/light mode toggle
└── lib/
    ├── simulateContent.ts    # Content generation engine
    └── storage.ts            # localStorage CRUD operations
```

## Deploy

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-repo/contentpilot-ai)

## License

MIT
