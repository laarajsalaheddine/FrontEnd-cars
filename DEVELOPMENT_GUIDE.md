# Car Rental Buddy - Development Guide

## Project Setup

### Installation

```bash
# Clone and install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev
# or
pnpm dev

# Build for production
npm run build
npm start

# Run linting
npm run lint
```

The app will be available at `http://localhost:3000`

---

## Architecture Overview

### Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Framework**: React 19
- **Styling**: Tailwind CSS v4
- **Component Library**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: React hooks (useState, useCallback)
- **Data Fetching**: useSWR (ready for API integration)

### Folder Structure

```
project-root/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Homepage
│   ├── globals.css              # Global styles
│   ├── vehicules/               # Vehicles pages
│   │   ├── page.tsx             # Vehicles catalog
│   │   └── [id]/page.tsx        # Vehicle detail (dynamic)
│   ├── accessoires/page.tsx     # Accessories page
│   ├── reservation/page.tsx     # Reservation wizard
│   ├── contact/page.tsx         # Contact page
│   └── admin/                   # Admin pages
│       ├── page.tsx             # Admin dashboard
│       ├── catalogue/page.tsx   # Catalog management
│       ├── vehicles/page.tsx    # Fleet management
│       ├── accessories/page.tsx # Accessories management
│       ├── clients/page.tsx     # Clients management
│       └── reservations-management/page.tsx
├── components/                   # Reusable components
│   ├── header.tsx               # Main navigation
│   ├── footer.tsx               # Footer
│   ├── page-header.tsx          # Admin page headers
│   └── ui/                      # shadcn/ui components
├── lib/
│   ├── mock-data.ts             # Mock data fixtures
│   └── utils.ts                 # Utility functions
├── public/                       # Static assets
├── package.json
├── tsconfig.json
└── tailwind.config.js
```

---

## Key Files & Their Responsibilities

### `/lib/mock-data.ts`
Centralized mock data for the entire application:
- `VEHICLES`: 6 vehicle objects with full specifications
- `ACCESSORIES`: 5 accessory items with pricing
- `CLIENTS`: 2 sample client records
- `RESERVATIONS`: 2 sample reservation records

**Usage:**
```typescript
import { VEHICLES, ACCESSORIES, CLIENTS, RESERVATIONS } from '@/lib/mock-data'
```

### `/components/header.tsx`
Main navigation header with:
- Logo and branding
- Public navigation links
- Admin link
- Responsive mobile menu

### `/components/footer.tsx`
Footer with:
- Company info
- Quick links
- Contact information
- Social media links
- Copyright

### `/app/layout.tsx`
Root layout that wraps all pages with:
- Metadata configuration
- Font loading (Geist)
- HTML/body structure
- Global providers (if needed)

### `/app/globals.css`
Global styles including:
- Tailwind CSS imports
- Design tokens (CSS variables)
- Custom utility classes
- Animation definitions

---

## Component Patterns

### Client Components

All customer-facing pages use `'use client'` directive because they:
- Need interactive state (filters, form inputs)
- Require client-side event handlers
- Display dynamic data based on user actions

```typescript
'use client'

import { useState } from 'react'

export default function VehiclesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  // Component logic
}
```

### Data Fetching Pattern

Ready for API integration using SWR:

```typescript
// Current mock data approach
const vehicles = VEHICLES.filter(/* ... */)

// Ready for API upgrade
// import useSWR from 'swr'
// const { data: vehicles } = useSWR('/api/vehicles')
```

### Responsive Design Pattern

Using Tailwind breakpoints:

```typescript
{/* Mobile: 1 column, Tablet: 2 cols, Desktop: 3 cols */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>
```

### Modal & Drawer Pattern

Using shadcn/ui Dialog and Sheet components:

```typescript
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'

export function EditForm() {
  return (
    <Dialog>
      <DialogTrigger>Edit</DialogTrigger>
      <DialogContent>
        {/* Form content */}
      </DialogContent>
    </Dialog>
  )
}
```

### Status Badge Pattern

Consistent status display:

```typescript
<Badge className={
  status === 'Confirmée' ? 'bg-green-100 text-green-800' :
  status === 'En attente' ? 'bg-yellow-100 text-yellow-800' :
  'bg-blue-100 text-blue-800'
}>
  {status}
</Badge>
```

---

## Common Patterns & Conventions

### Form Handling

```typescript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: ''
})

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { name, value } = e.target
  setFormData(prev => ({ ...prev, [name]: value }))
}

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  // Process form data
}
```

### Search & Filter Pattern

```typescript
const [searchQuery, setSearchQuery] = useState('')
const [selectedCategory, setSelectedCategory] = useState('')

const filteredItems = useMemo(() => {
  return items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery)
    const matchesCategory = !selectedCategory || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })
}, [searchQuery, selectedCategory])
```

### Dynamic Routing Pattern

```typescript
'use client'

import { useParams } from 'next/navigation'
import { VEHICLES } from '@/lib/mock-data'

export default function VehicleDetail() {
  const params = useParams()
  const vehicleId = params.id as string
  const vehicle = VEHICLES.find(v => v.id === vehicleId)
  
  if (!vehicle) {
    return <NotFound />
  }
  
  return <VehicleDetails vehicle={vehicle} />
}
```

### Pagination Pattern (Ready)

```typescript
const ITEMS_PER_PAGE = 10
const [currentPage, setCurrentPage] = useState(1)

const paginatedItems = items.slice(
  (currentPage - 1) * ITEMS_PER_PAGE,
  currentPage * ITEMS_PER_PAGE
)

const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE)
```

---

## Adding New Features

### Adding a New Public Page

1. Create file: `/app/new-page/page.tsx`
2. Add navigation link in `components/header.tsx`
3. Follow existing page patterns
4. Import shared components and mock data

```typescript
'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'

export default function NewPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Your content */}
      </main>
      <Footer />
    </div>
  )
}
```

### Adding an Admin Page

1. Create file: `/app/admin/new-feature/page.tsx`
2. Add link to admin sidebar
3. Use PageHeader component
4. Follow admin table/form patterns

```typescript
'use client'

import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'

export default function NewAdminPage() {
  return (
    <div>
      <PageHeader
        title="Feature Title"
        description="Feature description"
        breadcrumbs={[{ label: 'Admin' }, { label: 'Feature' }]}
      />
      
      {/* Your admin content */}
    </div>
  )
}
```

### Adding a New Component

1. Create file: `/components/my-component.tsx`
2. Use TypeScript for type safety
3. Export as named export
4. Document prop types

```typescript
interface MyComponentProps {
  title: string
  onClick?: () => void
}

export function MyComponent({ title, onClick }: MyComponentProps) {
  return (
    <div onClick={onClick}>
      {title}
    </div>
  )
}
```

---

## API Integration Points

### Current Mock Data Locations

Ready to replace with API calls:

1. **Vehicles Listing** - `/vehicules`
   - Current: `VEHICLES` constant
   - API: `GET /api/vehicles`

2. **Vehicle Details** - `/vehicules/[id]`
   - Current: Filter `VEHICLES` by ID
   - API: `GET /api/vehicles/:id`

3. **Search & Filter** - `/vehicules`
   - Current: Client-side filtering
   - API: `GET /api/vehicles?search=...&category=...&price=...`

4. **Accessories** - `/accessoires`
   - Current: `ACCESSORIES` constant
   - API: `GET /api/accessories`

5. **Reservations** - `/admin/reservations-management`
   - Current: `RESERVATIONS` constant
   - API: `GET/POST/PUT /api/reservations`

6. **Clients** - `/admin/clients`
   - Current: `CLIENTS` constant
   - API: `GET /api/clients`

### API Integration Example

```typescript
// Before (mock data)
const vehicles = VEHICLES

// After (API integration)
import useSWR from 'swr'

const { data: vehicles, error, isLoading } = useSWR('/api/vehicles')

if (isLoading) return <LoadingSpinner />
if (error) return <ErrorAlert />
if (!vehicles) return <EmptyState />
```

---

## Styling & Theming

### Tailwind Configuration

No `tailwind.config.js` in Tailwind v4. Instead, use:

```css
/* globals.css */
@import 'tailwindcss';

@theme {
  --primary: #0052CC;
  --accent: #FF6B35;
  --foreground: #1F2937;
  --background: #FFFFFF;
  --border: #E5E7EB;
}
```

### Custom Classes

```css
@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-primary text-white rounded-md font-semibold hover:bg-primary/90 transition-colors;
  }
  
  .card-hover {
    @apply hover:shadow-lg hover:scale-102 transition-all duration-300;
  }
}
```

### Dark Mode Support

Add to `html` tag in layout:

```tsx
<html className="dark" suppressHydrationWarning>
```

Then use dark variants:

```tsx
<div className="bg-white dark:bg-slate-950 text-black dark:text-white">
```

---

## Performance Optimization

### Image Optimization

```typescript
import Image from 'next/image'

<Image
  src="/car.jpg"
  alt="Car image"
  width={500}
  height={300}
  priority={false}
  placeholder="blur"
/>
```

### Code Splitting

Pages are automatically code-split by Next.js App Router. Each route gets its own bundle.

### State Management

Use `useMemo` for expensive calculations:

```typescript
const filteredList = useMemo(() => {
  return items.filter(/* ... */)
}, [items, filter])
```

### Form Optimization

Use `useCallback` to prevent unnecessary re-renders:

```typescript
const handleSubmit = useCallback((e: React.FormEvent) => {
  e.preventDefault()
  // Submit logic
}, [])
```

---

## Testing Considerations

### Unit Testing Setup

```typescript
// example.test.ts
import { render, screen } from '@testing-library/react'
import { MyComponent } from '@/components/my-component'

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent title="Test" />)
    expect(screen.getByText('Test')).toBeInTheDocument()
  })
})
```

### E2E Testing with Playwright

```typescript
// example.spec.ts
import { test, expect } from '@playwright/test'

test('vehicle filter works', async ({ page }) => {
  await page.goto('/vehicules')
  await page.fill('input[placeholder="Marque"]', 'Renault')
  await expect(page.locator('text=Renault')).toBeVisible()
})
```

---

## Deployment

### Vercel Deployment

1. Push code to GitHub
2. Connect repo to Vercel
3. Vercel auto-deploys on push
4. Environment variables handled in Vercel dashboard

```bash
# Or deploy via CLI
vercel deploy
```

### Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
DATABASE_URL=postgresql://...
```

### Build Process

```bash
npm run build
# Generates optimized build in .next/
npm start
# Runs production server
```

---

## Common Issues & Solutions

### Issue: Page Not Found

**Solution**: Check file path and ensure file is in correct directory
```
/app/vehicules/page.tsx   → /vehicules
/app/vehicules/[id]/page.tsx → /vehicules/:id
```

### Issue: Images Not Showing

**Solution**: Use Next.js Image component and ensure paths are correct
```typescript
import Image from 'next/image'
<Image src="/images/car.jpg" alt="Car" width={300} height={200} />
```

### Issue: Form Not Submitting

**Solution**: Ensure form has `onSubmit` handler and `e.preventDefault()`
```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  // Submit logic
}
```

### Issue: Styling Not Applied

**Solution**: Clear Tailwind cache and ensure class names are complete
```bash
rm -rf .next
npm run dev
```

---

## Best Practices

1. **Always use TypeScript** - Catches errors early
2. **Create small, reusable components** - Easier to maintain
3. **Use semantic HTML** - Better accessibility
4. **Follow naming conventions** - Consistency
5. **Add comments for complex logic** - Future maintainability
6. **Use design tokens** - Easy theming and consistency
7. **Test responsive design** - Works on all screens
8. **Optimize images** - Better performance
9. **Keep mock data centralized** - Single source of truth
10. **Plan for API integration** - Design with backend in mind

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)
- [TypeScript](https://www.typescriptlang.org)

---

## Contact & Support

For questions or issues:
1. Check this documentation
2. Review code comments
3. Check component imports
4. Verify mock data structure
5. Use browser DevTools for debugging

---

**Last Updated**: June 2025  
**Version**: 1.0
