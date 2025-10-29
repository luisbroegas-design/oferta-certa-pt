# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is **Oferta Certa PT**, a Portuguese credit marketplace application that allows users to browse, compare, and request personal credit offers from certified financial institutions. The application displays transparent pricing (TAEG, TAN, MTIC) and allows filtering by amount and term.

Built with Vite, React, TypeScript, shadcn-ui, and Supabase.

## Development Commands

```bash
# Install dependencies
npm i

# Start development server (runs on port 8080)
npm run dev

# Build for production
npm run build

# Build in development mode
npm run build:dev

# Lint code
npm run lint

# Preview production build
npm run preview
```

## Architecture

### Tech Stack
- **Build Tool**: Vite with React SWC plugin
- **Frontend**: React 18 with TypeScript
- **UI Components**: shadcn-ui (Radix UI primitives with Tailwind CSS)
- **Routing**: React Router DOM v6
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Backend**: Supabase (PostgreSQL database with auto-generated types)
- **Forms**: React Hook Form with Zod validation
- **Styling**: Tailwind CSS with custom design tokens

### Directory Structure

```
src/
├── components/
│   ├── ui/              # shadcn-ui components (autoconfigured, don't modify manually)
│   ├── FilterBar.tsx    # Credit offer filtering component
│   └── ProductCard.tsx  # Credit product display card
├── hooks/
│   ├── use-toast.ts     # Toast notifications hook
│   └── use-mobile.tsx   # Mobile detection hook
├── integrations/
│   └── supabase/
│       ├── client.ts    # Supabase client configuration
│       └── types.ts     # Auto-generated database types
├── lib/
│   └── utils.ts         # Utility functions (cn, etc.)
├── pages/
│   ├── Index.tsx        # Homepage with product listing
│   ├── ProductDetail.tsx # Individual product detail page
│   ├── LeadForm.tsx     # Lead submission form
│   └── NotFound.tsx     # 404 page
├── App.tsx              # Root component with routing
└── main.tsx             # Application entry point
```

### Key Routes

- `/` - Homepage with product listing and filters
- `/ofertas/:slug` - Product detail page
- `/pedido` - Lead submission form
- `*` - 404 Not Found page

**Important**: Always add new custom routes BEFORE the catch-all `*` route in `App.tsx`.

### Database Schema

The application uses Supabase with three main tables:

1. **produtos_credito** - Credit products/offers
   - Contains TAEG, TAN, MTIC, amount ranges, term ranges
   - Has `ativo` flag and `destaque` for featured products
   - Ordered by `destaque` (descending) then `ordem` (ascending)
   - Linked to `parceiros` via foreign key

2. **parceiros** - Financial institution partners
   - Contains name, logo, contact information
   - Has `ativo` flag for enabled/disabled partners

3. **leads** - User submissions/inquiries
   - Captures user information (name, email, phone)
   - Links to `produto_id` and `parceiro_id`
   - Tracks GDPR consent and timestamps
   - Has `estado` field for lead status tracking

### Data Fetching Patterns

The application uses direct Supabase client calls (not React Query hooks) for data fetching:

```typescript
// Example from Index.tsx
const { data, error } = await supabase
  .from("produtos_credito")
  .select(`
    *,
    parceiro:parceiros(*)
  `)
  .eq("ativo", true)
  .order("destaque", { ascending: false })
  .order("ordem", { ascending: true });
```

Always use the auto-generated types from `src/integrations/supabase/types.ts` for type safety.

### Styling Conventions

- Uses Tailwind CSS utility classes
- Custom gradient defined as `gradient-hero` class
- Design system uses CSS variables for theming (in `index.css`)
- shadcn-ui components use `class-variance-authority` for variants
- Use the `cn()` utility from `@/lib/utils` to merge class names

### Component Patterns

1. **shadcn-ui components** (`components/ui/`) - These are autoconfigured by Lovable. Prefer editing custom components rather than modifying these directly.

2. **Custom components** - Located directly in `components/`:
   - Keep them focused and single-purpose
   - Export types alongside components
   - Use TypeScript interfaces for props

3. **Page components** - Located in `pages/`:
   - Each page is a default export
   - Handle their own data fetching
   - Use composition with smaller components

### Path Aliases

The project uses `@/` as an alias for `src/`:

```typescript
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
```

### Supabase Configuration

Supabase client is configured in `src/integrations/supabase/client.ts`. The types in `types.ts` are auto-generated from the database schema and should be regenerated when the schema changes.

Database migrations are stored in `supabase/migrations/`.

### Form Handling

Use React Hook Form with Zod validation for all forms. Example pattern from `LeadForm.tsx`:

```typescript
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  // Define schema
});

const form = useForm({
  resolver: zodResolver(formSchema),
});
```

### Build Configuration

- Vite is configured to use port 8080
- Path alias `@` points to `./src`
- Development mode includes `lovable-tagger` plugin
- Uses SWC for faster builds

### Important Notes

- This is a Lovable project - changes via Lovable are automatically committed
- The UI component library (shadcn-ui) is managed; prefer customization through composition
- All Portuguese text should maintain proper Portuguese grammar and terminology
- TAEG (Taxa Anual Efetiva Global) and TAN (Taxa Anual Nominal) are key financial metrics
- RGPD (GDPR) compliance is required for all user data collection
