# WoofPal - Architecture Document

## Overview

WoofPal is a **pet training & care mobile app** built with React Native (Expo). It guides dog owners through structured training programs, daily care routines, and a gamified journey system. The app supports multiple pets (up to 4), two languages (English & Croatian), and monetizes via subscriptions through Superwall.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.79.6 + Expo 53 (managed) |
| Language | TypeScript 5.8.3 |
| Routing | Expo Router 5 (file-based) |
| State Management | Zustand 5 + TanStack React Query 5 |
| Styling | NativeWind 4 (Tailwind CSS for RN) |
| Backend API | Hono + tRPC 11 |
| Database | Supabase (PostgreSQL) |
| Serverless | Supabase Edge Functions (Deno) |
| Payments | Superwall (subscription paywalls) |
| Auth | Custom email/password via Supabase Edge Functions |
| Social SDK | Facebook SDK (react-native-fbsdk-next) |
| i18n | Custom hook-based (English + Croatian) |
| Notifications | Expo Notifications |

---

## Directory Structure

```
rork-woofpal-new1-main/
├── app/                          # Screens (Expo Router file-based routing)
│   ├── _layout.tsx               # Root layout - provider stack
│   ├── (tabs)/                   # Main tab navigation (5 tabs)
│   │   ├── _layout.tsx           # Custom tab bar
│   │   ├── index.tsx             # My Journey - checkpoint/level progression
│   │   ├── knowledge.tsx         # Knowledge hub (Programs, Commands, Games, Problems)
│   │   ├── tasks.tsx             # Daily tasks & calendar
│   │   ├── care.tsx              # Pet care guides (10 sections)
│   │   └── settings.tsx          # Settings & pet management
│   ├── auth/                     # Authentication screens
│   │   ├── welcome.tsx
│   │   ├── login.tsx
│   │   └── signup.tsx
│   ├── checkpoint/[id].tsx       # Checkpoint detail (dynamic)
│   ├── program/[id].tsx          # Training program detail
│   ├── command/[id].tsx          # Command training detail
│   ├── game/[id].tsx             # Game/activity detail
│   ├── problem/[id].tsx          # Problem-solving guide
│   ├── care/[id].tsx             # Care guide detail
│   ├── questionnaire.tsx         # Onboarding questionnaire (20+ questions)
│   ├── language-selection.tsx    # Language picker
│   ├── subscription-inactive.tsx # Paywall screen
│   └── sources-references.tsx    # Knowledge sources
├── components/                   # Reusable UI components
│   ├── CalendarModal.tsx         # Calendar UI with event creation
│   ├── ConfettiAnimation.tsx     # Achievement celebration
│   ├── NotificationSettings.tsx  # Notification preferences UI
│   └── PetNameHeader.tsx         # Current pet name display
├── hooks/                        # Zustand stores & custom hooks
│   ├── useAuthStore.ts           # Auth state (user, login, logout)
│   ├── usePetStore.ts            # Multi-pet management & daily tasks
│   ├── useKnowledgeStore.ts      # Content progress tracking
│   ├── useCalendarStore.ts       # Calendar events & reminders
│   ├── useLocalization.ts        # i18n (en/hr)
│   ├── useQuestionnaireStore.ts  # Questionnaire responses
│   └── useNavTransition.ts       # Tab navigation animations
├── lib/                          # Services & utilities
│   ├── trpc.ts                   # tRPC client setup
│   ├── supabase.ts               # Supabase client
│   ├── userService.ts            # User CRUD + subscription polling
│   ├── superwall.ts              # Superwall SDK wrapper
│   ├── paywallHelper.ts          # Paywall utilities
│   ├── facebookService.ts        # Facebook SDK integration
│   └── notifications.ts          # Notification scheduling
├── constants/                    # Static content & config
│   ├── checkpointContent.ts      # 18 checkpoint lessons (largest file ~188KB)
│   ├── commandsContent.ts        # Command training content
│   ├── programsContent.ts        # 5 training programs
│   ├── gamesContent.ts           # Interactive games
│   ├── solveProblemsContent.ts   # Behavioral problem solutions
│   ├── careContent.ts            # 10 care section content
│   ├── knowledgeData.ts          # General pet knowledge
│   ├── colors.ts                 # Color palette (primary: #609C72)
│   └── images.ts                 # Image URL helpers
├── locales/                      # Translations
│   ├── index.ts                  # Language types & map
│   ├── en.ts                     # English (600+ keys)
│   └── hr.ts                     # Croatian
├── types/                        # TypeScript types
│   └── pet.ts                    # Pet-related type definitions
├── backend/                      # Backend API
│   ├── hono.ts                   # Hono server + tRPC mount
│   └── trpc/
│       ├── app-router.ts         # Main tRPC router
│       ├── create-context.ts     # tRPC context + superjson
│       └── routes/auth/          # Auth procedures
├── supabase-edge-functions/      # Serverless functions (Deno)
│   └── supabase-edge-functions/
│       ├── create-user.supabase
│       ├── login-user.supabase
│       ├── delete-user.supabase
│       ├── get-subscription-status.supabase
│       ├── update-subscription.supabase
│       └── webhook-handler.supabase
├── app.json                      # Expo config (bundle: app.rork.woofpal)
├── eas.json                      # EAS Build profiles
├── tsconfig.json                 # TypeScript config (strict, @ alias)
├── babel.config.js               # Babel with module-resolver
└── package.json                  # Dependencies
```

---

## Provider Stack (app/_layout.tsx)

The root layout wraps the app in nested providers:

```
QueryClientProvider (TanStack React Query)
  └── LocalizationProvider
        └── AuthProvider
              └── PetStoreProvider
                    └── KnowledgeStoreProvider
                          └── CalendarProvider
                                └── NavTransitionProvider
                                      └── GestureHandlerRootView
                                            └── tRPC Context
                                                  └── Stack (Expo Router)
```

---

## User Flow

```
Language Selection → Welcome → Questionnaire (20+ questions)
    ↓
Sign Up / Login
    ↓
Subscription Check
    ├── Active → Main App (5 tabs)
    └── Inactive → Paywall (Superwall)
```

---

## Core Features

### 1. My Journey (Gamified Training)
- **6 levels** with **3 checkpoints each** (18 total)
- Progressive unlock system (must complete previous checkpoints)
- Levels: Foundation → Basic Commands → Impulse Control → Advanced → Real World → Social Skills
- Each checkpoint has lessons with steps and completion tracking

### 2. Knowledge Hub
- **4 sections**: Programs, Commands, Games, Problem-Solving
- Filter by: All, Completed, In Progress, Favourites
- Lesson-based structure with per-pet progress stored in AsyncStorage

### 3. Daily Tasks
- Checklist: Walk, Commands, Water, Food
- Calendar integration with event types: custom, vaccination, vet, grooming, medicine, training, walk, party
- Push notification reminders

### 4. Care Management
- **10 sections**: Brushing, Grooming, Bathing, Nail Trim, Teeth Cleaning, Ear Care, Hygiene, Mental Health, Shopping, Photography
- Educational content with colorful gradient UI

### 5. Pet Management
- Up to 4 pets per account
- Per-pet data: name, avatar, photos, tasks, journey progress, knowledge progress
- All pet data persisted in AsyncStorage

---

## Data & State Architecture

### Local State (Zustand + AsyncStorage)
- **Auth state**: user info, auth status, subscription
- **Pet data**: multi-pet profiles, daily tasks, journey progress
- **Knowledge progress**: per-pet completion, favorites, training attempts
- **Calendar events**: per-pet events with reminders
- **Settings**: language, notification preferences

### Remote State (Supabase)
- **Users table**: id, name, email, password, subscription_status, subscription_type, timestamps
- **Subscription polling**: every 60 seconds via userService

### Data Flow
```
AsyncStorage ←→ Zustand Stores ←→ React Components
                                       ↕
                             tRPC Client → Hono Server → tRPC Router
                                       ↕
                          Supabase Edge Functions → PostgreSQL
```

---

## Backend & API

### Supabase Edge Functions
| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/create-user` | POST | Register new user |
| `/login-user` | POST | Email/password login |
| `/delete-user` | POST | Delete account |
| `/get-subscription-status` | POST | Poll subscription status |
| `/update-subscription` | POST | Update subscription state |
| `/webhook-handler` | POST | Superwall webhook events |

### tRPC API
- Mounted at `/api/trpc` via Hono
- Uses SuperJSON transformer for serialization
- Auth routes under `routes/auth/`

---

## Monetization

- **Superwall** handles subscription paywalls
- API Key: `pk_aHaQlcW2FDrxwJPlaleL-`
- Subscription states: `active` | `inactive`
- Webhook handler processes Superwall events
- Inactive users are redirected to paywall screen

---

## Authentication

- Custom email/password auth (via Supabase Edge Functions)
- Facebook SDK for social login & analytics tracking
- User session stored in AsyncStorage
- **Security Note**: Passwords currently stored in plaintext in database

---

## Internationalization

- **Languages**: English (en), Croatian (hr)
- **600+ translation keys** covering all app content
- Custom `useLocalization` hook with `t(key)` function
- Language preference persisted in AsyncStorage

---

## Build & Deploy

- **EAS Build** profiles: development, preview, production, development-simulator
- Node 20.11.0
- iOS Bundle ID: `app.rork.woofpal`
- Android Package: `app.rork.woofpal`
- EAS Project ID: `4e4e19e6-b49e-4ba8-a70e-d3abe60d1a55`
- Deploy origin: `https://rork.com/`
- **New Architecture: DISABLED** (`newArchEnabled: false`) — required for Superwall SDK compatibility
- **Superwall has NO Expo config plugin** — do NOT add to `plugins` array, configured programmatically only
- Current build number: **3** (bumped 2026-04-13)

---

## Changes Log (2026-04-13)

### Superwall Crash Fix
- **Root cause**: `newArchEnabled: true` caused SIGABRT on `com.meta.react.turbomodulemanager.queue` — Superwall's native module threw ObjC exceptions through TurboModules that JS try-catch cannot intercept
- **Files changed**:
  - `app.json` — `newArchEnabled: false`, `buildNumber: "3"`
  - `lib/superwallSafe.ts` — Rewritten with lazy `require()` instead of top-level import to prevent native crash on module load
  - `lib/superwall.ts` — Rewritten with lazy module loading, mutex for init, longer wait (7.5s)
  - `lib/paywallHelper.ts` — Simplified, removed redundant retry loops
  - `lib/superwallIdentity.ts` — Simplified, removed redundant nested safe calls

---

## Known Issues / Notes

1. **CRITICAL: Plaintext passwords** — Passwords stored without hashing in Supabase edge functions (create-user, login-user)
2. **CRITICAL: No auth on edge functions** — All 6 edge functions accept requests from anyone, CORS allows `*`
3. **CRITICAL: Hardcoded API keys** — Supabase anon key, Superwall key in client-side code
4. **HIGH: No rate limiting** — Login brute force is trivial
5. **HIGH: Webhook handler unverified** — No signature validation, anyone can fake subscription events
6. **HIGH: Weak password requirements** — Minimum 4 characters, no complexity rules
7. **HIGH: Unencrypted AsyncStorage** — User data stored in plaintext on device
8. **MEDIUM: Large content files** — `checkpointContent.ts` is ~188KB; consider lazy loading
9. **MEDIUM: No offline sync** — Data is local-first (AsyncStorage) but no conflict resolution with server
10. **LOW: Subscription polling** — 60-second interval; consider WebSocket/realtime for efficiency

## Security Audit Status

Full security audit performed 2026-04-13. Found 25 issues (4 CRITICAL, 8 HIGH, 8 MEDIUM, 5 LOW). Critical issues must be fixed before handling real user data and payments.
