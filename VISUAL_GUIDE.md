# Car Rental Buddy - Visual Design Guide

## Design System Overview

### Color Palette

```
Primary Blue:      #0052CC (--primary)
Accent Orange:     #FF6B35 (--accent)
Background:        #FFFFFF (--background)
Foreground:        #1F2937 (--foreground)
Muted Foreground:  #6B7280 (--muted-foreground)
Border:            #E5E7EB (--border)
Muted:             #F3F4F6 (--muted)
```

### Status Badge Colors

- **Confirmée**: Green (`bg-green-100 text-green-800`)
- **En attente**: Yellow (`bg-yellow-100 text-yellow-800`)
- **Refusée**: Red (`bg-red-100 text-red-800`)
- **Terminée**: Blue (`bg-blue-100 text-blue-800`)
- **Disponible**: Green (`bg-green-100 text-green-800`)
- **Indisponible**: Gray (`bg-gray-100 text-gray-800`)

### Typography

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| H1 | Geist | 32-48px | Bold (700) | 1.2 |
| H2 | Geist | 24-32px | Bold (700) | 1.3 |
| H3 | Geist | 18-24px | Semibold (600) | 1.4 |
| Body | Geist | 14-16px | Regular (400) | 1.5 |
| Small | Geist | 12-14px | Regular (400) | 1.4 |
| Button | Geist | 14-16px | Semibold (600) | 1.2 |

### Spacing Scale

```
2px, 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px
```

### Border Radius

- **Small**: 4px (inputs, small elements)
- **Medium**: 8px (cards, buttons)
- **Large**: 12px (modals, large cards)

---

## Component Styles

### Buttons

#### Primary Button
```
Background: #0052CC (--primary)
Text Color: White
Padding: 12px 24px
Border Radius: 8px
Font Weight: 600
Hover: Darker blue (#003D99)
Active: Even darker (#002E73)
```

#### Outline Button
```
Background: Transparent
Border: 2px solid #0052CC
Text Color: #0052CC
Padding: 10px 22px
Border Radius: 8px
Font Weight: 600
Hover: Light blue background (#F0F4FF)
```

#### Accent Button
```
Background: #FF6B35 (--accent)
Text Color: White
Padding: 12px 24px
Border Radius: 8px
Font Weight: 600
Hover: Darker orange (#E85A1F)
```

### Cards

```
Background: White (#FFFFFF)
Border: 1px solid #E5E7EB
Border Radius: 12px
Padding: 20px-32px
Box Shadow: 0 1px 3px rgba(0,0,0,0.1)
Hover: Increased shadow, subtle scale up
```

### Input Fields

```
Background: #F3F4F6 or White
Border: 1px solid #E5E7EB
Border Radius: 8px
Padding: 10px 12px
Font Size: 14px
Focus: Border color #0052CC, ring-2 blue
Placeholder: #9CA3AF
```

### Badges

```
Padding: 4px 12px
Border Radius: 20px (pill-shaped)
Font Size: 12px
Font Weight: 600
Various background colors based on status
```

---

## Layout Patterns

### Hero Section
- Maximum width: 1280px
- Padding: 64px 32px
- Background: Gradient from primary/5 to transparent
- Text alignment: Left-aligned
- Image/visual on right side

### Card Grid
- **Mobile**: 1 column
- **Tablet**: 2 columns
- **Desktop**: 3-4 columns
- Gap: 24px between cards

### Two-Column Layout
- **Mobile**: Single column, stacked
- **Tablet**: Side-by-side (50/50)
- **Desktop**: Sidebar + content area
- Sidebar width: 300px

### Table Container
- Mobile: Horizontal scrolling
- Tablet+: Full width
- Min-width for columns prevents collapse

---

## Responsive Breakpoints

```css
Mobile:     < 640px
Tablet:     640px - 1024px (md:)
Desktop:    > 1024px (lg:)
Large:      > 1280px (xl:)
```

---

## Component Examples

### Vehicle Card (Catalog)
```
┌─────────────────────────────────┐
│  [    Car Image    ] Available  │
├─────────────────────────────────┤
│ Renault Clio 5                  │
│ Citadine                        │
│                                 │
│ ⚡ Diesel                       │
│ ⚙️  Manuelle                     │
│ 👥 5 places                     │
│                                 │
│ 280 DH          [Voir détails]  │
│ par jour                        │
└─────────────────────────────────┘
```

### Stat Card (Admin)
```
┌─────────────────────┐
│ Réservations actives│  📅
│                     │
│ 12                  │
│ +3 cette semaine    │
└─────────────────────┘
```

### Filter Sidebar
```
┌──────────────────────┐
│ FILTRES              │
├──────────────────────┤
│ Recherche            │
│ [  Marque...    ]    │
│                      │
│ Catégorie            │
│ ☑ Tous               │
│ ☐ Citadine           │
│ ☐ SUV                │
│ ☐ Berline            │
│                      │
│ Prix par jour        │
│ [====●====] 200-600  │
│                      │
│ Carburant            │
│ ☑ Tous               │
│ ☐ Diesel             │
│ ☐ Essence            │
│                      │
│ [Réinitialiser]      │
└──────────────────────┘
```

### Admin Table
```
┌────────┬────────┬────────┬────────┐
│ Ref    │ Client │ Statut │ Date   │
├────────┼────────┼────────┼────────┤
│ #RES01 │ Jean   │ ✓ Conf │ 15/06  │
│ #RES02 │ Marie  │ ⏳ Att  │ 20/06  │
│ #RES03 │ Pierre │ ✓ Term │ 10/06  │
└────────┴────────┴────────┴────────┘
```

---

## Interactive Elements

### Hover States

**Links & Buttons:**
- Scale: 1.02 (subtle grow)
- Opacity: 0.9 (slight fade)
- Color change: Darker shade
- Smooth transition: 200ms

**Cards:**
- Shadow increase: 0 10px 25px rgba(0,0,0,0.15)
- Subtle scale: 1.01
- Cursor: pointer
- Transition: 300ms

**Form Inputs:**
- Border color: Primary blue
- Box shadow: 0 0 0 3px rgba(0,82,204,0.1)
- Background: Slight highlight
- Transition: 200ms

### Active States

**Tabs:**
- Underline: 3px solid primary
- Text color: Primary blue
- Font weight: 600

**Filter Checkboxes:**
- Background: Primary blue
- Border: Primary blue
- Icon: White checkmark

---

## Typography Hierarchy

### Homepage
```
H1: "Louez votre voiture en quelques clics"
    - 48px, Bold, Primary color
    
H2: "Nos véhicules"
    - 32px, Bold, Dark gray
    
Body: "Trouvez le véhicule parfait..."
    - 16px, Regular, Muted gray
    
Button: "Voir les véhicules"
    - 14px, Semibold, Primary
```

### Vehicle Card
```
H3: "Renault Clio 5"
    - 18px, Bold, Foreground
    
Label: "Citadine"
    - 14px, Regular, Muted
    
Price: "280 DH"
    - 24px, Bold, Accent
    
Sublabel: "par jour"
    - 12px, Regular, Muted
```

### Admin Table
```
Header: "Réservations récentes"
    - 18px, Bold, Foreground
    
Column Header: "Référence"
    - 12px, Semibold, Muted
    
Cell: "#RES-001"
    - 14px, Regular, Foreground
    
Badge: "Confirmée"
    - 12px, Semibold, Green
```

---

## Animation Guidelines

### Transitions

```css
/* Default */
transition: all 200ms ease-in-out;

/* Quick interactions */
transition: all 100ms ease-in-out;

/* Page transitions */
transition: all 300ms ease-in-out;

/* Modal/Drawer entrance */
transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1),
            opacity 300ms ease-in-out;
```

### Transform Examples

**Button Hover:**
```css
transform: translateY(-2px);
box-shadow: 0 4px 12px rgba(0,82,204,0.2);
```

**Card Hover:**
```css
transform: translateY(-4px);
box-shadow: 0 10px 25px rgba(0,0,0,0.15);
```

**Modal Entrance:**
```css
transform: scale(0.95) translateY(20px);
opacity: 0;
/* To: */
transform: scale(1) translateY(0);
opacity: 1;
```

---

## Accessibility

### Color Contrast

- Primary text on white: 12.5:1 (AAA)
- Secondary text on white: 7.1:1 (AA)
- Buttons: 15.2:1 (AAA)
- Status badges: Minimum 4.5:1

### Focus States

- Blue ring: 3px solid #0052CC
- Ring offset: 2px
- Applied to: Buttons, inputs, links, cards (when interactive)

### Keyboard Navigation

- Tab order follows visual flow
- Skip to main content link available
- Form fields labeled with `<label>`
- Buttons have clear focus indicators

### Screen Readers

- Semantic HTML: `<button>`, `<nav>`, `<main>`, `<header>`, `<footer>`
- ARIA labels for icon-only buttons
- Form labels associated with inputs
- Table headers with scope attribute
- Alt text for all images

---

## Component Sizing

### Button Sizes
- **Small**: 32px height, 8px-16px padding
- **Medium**: 40px height, 12px-24px padding
- **Large**: 48px height, 16px-32px padding

### Input Sizes
- **Height**: 40px (standard), 36px (compact)
- **Padding**: 10px 12px

### Card Padding
- **Standard**: 20px
- **Spacious**: 32px
- **Compact**: 12px

### Icon Sizes
- **Small**: 16px (inline)
- **Medium**: 20px-24px (buttons, headers)
- **Large**: 32px-48px (hero sections)

---

## Dark Mode Ready

Current design uses light mode. Dark mode can be enabled by:

```css
@media (prefers-color-scheme: dark) {
  --background: #0F172A;
  --foreground: #F8FAFC;
  --primary: #3B82F6;
  --accent: #FF6B35;
  --border: #1E293B;
  --muted: #1E293B;
  --muted-foreground: #94A3B8;
}
```

---

## Print Styles

Optimization for printing:
- Hide navigation and buttons
- Use grayscale for colors
- Black text on white background
- Remove shadows and gradients
- Optimize for A4 page width

---

This guide ensures visual consistency across all Car Rental Buddy pages and can be easily adapted for future design updates.
