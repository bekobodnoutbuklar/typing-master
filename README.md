# Typing Master — Premium Typing Speed & Learning Platform

A professional, full-featured typing speed and learning platform built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui. All features run client-side with LocalStorage persistence — no backend or API keys required.

## Features

- **Typing Test**: 8 time modes (15s to unlimited), 8 text categories, 5 difficulty levels, 3 languages (English, Uzbek, Russian)
- **Real-time WPM & Accuracy**: Live calculations during typing with color-coded feedback (correct/green, incorrect/red)
- **Dashboard**: Personal stats, recent tests, daily challenge, quick test start
- **Results & Statistics**: WPM and accuracy charts, test history, personal records
- **Learning Center**: 10 progressive lessons from home row to advanced paragraphs
- **Practice Mode**: Focused practice for letters, words, numbers, punctuation, code symbols
- **Daily Challenge**: Daily targets for WPM and accuracy with rewards
- **Achievements**: Unlock achievements based on real performance (First Test, 50/80/100 WPM, 95% Accuracy, 100 Tests, 1 Hour Practice)
- **Settings**: Language, theme (light/dark/system), sound, font size, caret style, data management
- **Responsive**: Desktop sidebar navigation, mobile-friendly navigation
- **Offline**: All features work without internet connection

## Technologies

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components
- Lucide React Icons
- Framer Motion
- Recharts (charts)
- Zustand (state management)
- LocalStorage (data persistence)
- Vitest (unit testing)
- React Testing Library
- Playwright (E2E testing)

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd typing-master

# Install dependencies
npm install

# Run development server
npm run dev

# Run unit tests
npm run test

# Run E2E tests
npm run test:e2e

# Build for production
npm run build

# Start production server
npm start
```

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests with Vitest |
| `npm run test:e2e` | Run E2E tests with Playwright |

## Project Structure

```
typing-master/
├── app/
│   ├── dashboard/       # Dashboard page
│   ├── typing-test/     # Typing test page
│   ├── practice/        # Practice mode page
│   ├── lessons/         # Learning Center
│   ├── daily-challenge/ # Daily Challenge
│   ├── records/         # Records & Statistics
│   ├── settings/        # Settings page
│   ├── layout.tsx       # Root layout with sidebar
│   ├── page.tsx         # Home (redirects to dashboard)
│   └── globals.css      # Tailwind v4 styles
├── components/
│   ├── ui/              # shadcn/ui base components
│   ├── layout/          # Sidebar and mobile nav
│   ├── typing/          # Typing test components
│   ├── stats/           # Statistics components
│   └── ...
├── lib/
│   ├── store.ts         # Zustand store with LocalStorage
│   ├── typing-engine.ts # WPM/accuracy calculations
│   ├── texts.ts         # Typing texts by language/category/difficulty
│   ├── i18n.ts          # Translations (EN/UZ/RU)
│   ├── utils.ts         # Utility functions
│   └── types.ts         # TypeScript types
├── tests/
│   ├── unit/            # Unit tests
│   ├── components/      # Component tests
│   └── e2e/             # Playwright E2E tests
├── vitest.config.ts     # Vitest configuration
├── playwright.config.ts # Playwright configuration
└── package.json
```

## Deployment to Vercel

1. Push your code to a GitHub repository
2. Connect your repository to Vercel
3. Import the project — Vercel auto-detects Next.js
4. Deploy — no environment variables required

## Data Persistence

All user data (test results, records, achievements, lesson progress, daily challenge state, settings) is stored in LocalStorage under the key `typing_master_v1`. Data persists across page reloads and browser sessions.

## Testing

- **33 unit tests** covering WPM calculations, accuracy, timer, text retrieval, i18n, and Zustand store
- **Playwright E2E tests** for critical user flows

## License

MIT
