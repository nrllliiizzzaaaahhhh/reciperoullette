# Recipe Finder App - Design Guidelines

## Design Approach: Reference-Based

Drawing inspiration from **Tasty, HelloFresh, and Yummly** - combining vibrant food imagery with clean, modern interfaces that make cooking feel accessible and exciting.

**Core Principles:**
- Food-first visual hierarchy emphasizing appetizing imagery
- Playful yet professional tone that encourages cooking exploration
- Immediate value delivery with minimal friction
- Trust through visual clarity and match transparency

## Color Palette

**Light Mode:**
- Primary: 24 85% 55% (Vibrant tomato red - energetic, appetite-stimulating)
- Secondary: 142 60% 45% (Fresh herb green - natural, healthy)
- Background: 30 15% 98% (Warm cream - soft, inviting)
- Surface: 0 0% 100% (Pure white for cards)
- Text Primary: 20 10% 15% (Warm charcoal)
- Text Secondary: 20 8% 45% (Muted brown)

**Dark Mode:**
- Primary: 24 75% 60% (Softer red for dark backgrounds)
- Secondary: 142 50% 55% (Balanced green)
- Background: 20 15% 8% (Deep warm gray)
- Surface: 20 12% 12% (Elevated dark surface)
- Text Primary: 30 10% 95% (Warm off-white)
- Text Secondary: 30 8% 70% (Muted warm gray)

## Typography

**Fonts:**
- Primary: 'Inter' (Google Fonts) - Clean, modern, excellent readability for UI
- Display: 'Playfair Display' (Google Fonts) - Elegant serif for recipe titles

**Hierarchy:**
- Hero/Page Titles: Display font, 3xl-4xl, font-bold
- Recipe Titles: Display font, xl-2xl, font-semibold
- Section Headers: Primary font, lg-xl, font-semibold
- Body Text: Primary font, sm-base, font-normal
- Captions/Meta: Primary font, xs-sm, font-medium

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 8, 12, and 16
- Micro spacing: p-2, gap-2 (tight element spacing)
- Standard spacing: p-4, m-4, gap-4 (component internals)
- Section spacing: py-8, py-12 (mobile/tablet sections)
- Large spacing: py-16, px-8 (desktop sections, generous breathing room)

**Container Strategy:**
- Full-width hero with max-w-7xl inner container
- Main content: max-w-6xl centered
- Ingredient input area: max-w-4xl for focus

## Component Library

**Hero Section:**
- Full-width background with vibrant food imagery (blurred overlay)
- Centered headline: "What's in Your Kitchen?" (Display font, 4xl)
- Subheading explaining the value proposition
- Integrated ingredient search bar (lg size, rounded-2xl, shadow-xl)
- Quick start ingredient chips below search (common items: "Chicken", "Pasta", "Tomatoes")

**Ingredient Input Component:**
- Floating search bar with autocomplete dropdown
- Selected ingredients displayed as removable tags with food emoji icons
- Tag colors: subtle green background (142 40% 92%) with darker green text
- Smooth remove animation on tag deletion
- Ingredient counter: "12 ingredients added"

**Recipe Cards (Grid Layout):**
- 3-column grid on desktop (grid-cols-3), 2-column tablet, 1-column mobile
- Card structure:
  - Square recipe image (aspect-square, object-cover, rounded-t-xl)
  - Match badge overlay (top-right): circular, percentage with color gradient
    - 90-100%: Green background
    - 70-89%: Yellow background
    - 50-69%: Orange background
  - Card body (p-4):
    - Recipe title (Display font, lg, font-semibold)
    - Cooking time + servings (icons + text, text-sm)
    - Ingredient match list (first 3 shown, "+3 more")
    - Missing ingredients indicator (red chip if any)
  - Hover: Subtle lift (shadow-lg, -translate-y-1, transition)

**Filter/Sort Bar:**
- Sticky position below header
- Horizontal layout with:
  - Sort dropdown (Time, Match %, Difficulty)
  - Dietary filter chips (Vegetarian, Vegan, Gluten-Free, Dairy-Free)
  - Active filters shown with count badge

**Recipe Detail Modal:**
- Full-screen overlay with close button
- Left: Large hero image (60% width)
- Right: Scrollable content (40% width)
  - Recipe title, rating stars, time, servings
  - Two-column ingredient list with checkboxes
    - Owned ingredients: Green checkmark, normal weight
    - Missing ingredients: Red icon, highlighted background
  - Step-by-step instructions (numbered, generous spacing)
  - "Start Cooking" CTA button (Primary color, full-width)

**Empty States:**
- "No ingredients added yet" - illustration + helpful prompt
- "No recipes found" - suggestion to remove filters or add different ingredients

**Navigation:**
- Minimal top bar with logo (left), "My Pantry" and "Favorites" links (right)
- Mobile: Hamburger menu

## Images

**Hero Section:**
- Large hero background: Overhead shot of diverse fresh ingredients on wooden cutting board (vibrant vegetables, herbs, proteins). Professional food photography with warm lighting.
- Slightly blurred with dark overlay (30% opacity) for text readability

**Recipe Cards:**
- Each card requires appetizing recipe photograph
- Professional food photography style: natural lighting, shallow depth of field
- Plated dishes shown from 45-degree angle
- Vibrant colors emphasized

**Empty State:**
- Friendly illustrated icon of pantry/refrigerator (simple line art style)
- Warm, inviting color scheme matching brand

**Image Treatment:**
- All images: rounded corners (rounded-xl for cards, rounded-2xl for hero)
- Subtle shadow on hover
- Aspect ratio maintained: aspect-square for cards, aspect-video for detail view

## Animations

Use sparingly, only for essential feedback:
- Tag removal: Fade out + scale down (200ms)
- Card hover: Smooth lift transition (150ms)
- Modal appearance: Fade in backdrop + slide up content (250ms)
- Match percentage: Count-up animation on first load (subtle)