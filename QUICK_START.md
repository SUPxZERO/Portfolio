# Quick Start: Using the New Color System

## 🎨 Core Colors at a Glance

| Name | Hex | Usage |
|------|-----|-------|
| **Primary** | `#5578f7` | Main buttons, links, headings |
| **Secondary** | `#8b5cf6` | Secondary actions, alternatives |
| **Accent** | `#06b6d4` | Highlights, features, badges |
| **Success** | `#10b981` | Completion, positive states |
| **Warning** | `#f59e0b` | Alerts, achievements |
| **Error** | `#ef4444` | Errors, danger states |

## 🚀 Quick Component Usage

### Button Examples
```tsx
// Primary CTA
<Button variant="primary">Get Started</Button>

// Secondary action
<Button variant="secondary">Learn More</Button>

// Feature action
<Button variant="accent">Featured</Button>

// Link style
<Button variant="outline">More Info</Button>
```

### Badge Examples
```tsx
// Technology
<Badge variant="primary">React</Badge>

// Status
<Badge variant="success">Active</Badge>

// Alert
<Badge variant="warning">Beta</Badge>

// Category
<Badge variant="accent">Featured</Badge>
```

### Card Examples
```tsx
// Standard card
<Card>Your content</Card>

// Premium card
<Card variant="premium">Premium content</Card>

// Gradient card
<Card variant="gradient" gradient="primary">
  Gradient content
</Card>
```

### Section Examples
```tsx
// Light section
<Section title="About" subtitle="Learn more" variant="light">
  Content
</Section>

// Premium section
<Section title="Skills" variant="premium">
  Content
</Section>

// Accent section
<Section title="Contact" variant="accent">
  Content
</Section>
```

## 🎯 Tailwind Class Reference

### Text Colors
```
text-primary-500  → Main text links
text-primary-600  → Hover state
text-primary-700  → Headings
text-slate-600    → Body text
text-slate-700    → Secondary headings
```

### Background Colors
```
bg-primary-50     → Light backgrounds
bg-primary-500    → Button backgrounds
bg-white          → Cards
bg-slate-900      → Footer
```

### Gradients
```
bg-gradient-to-r from-primary-500 to-secondary-600
bg-gradient-to-br from-accent-500 to-primary-600
```

### Shadows
```
shadow-premium     → Standard cards
shadow-premium-lg  → Hover/hover cards
shadow-premium-sm  → Small elements
shadow-accent      → Feature elements
```

### Borders
```
border-primary-100     → Subtle borders
border-primary-300     → Medium borders
border-slate-200       → Standard borders
```

## 📋 Color Shades Quick Reference

### Primary (Blue)
```
-50:  #f0f4ff  (lightest)
-100: #e0e9ff
-200: #c7d5ff
-300: #a3bbff
-400: #7c9eff
-500: #5578f7  ⭐ MAIN
-600: #3e5ce5  (hover)
-700: #2d45cc  (active)
-800: #2437a3
-900: #1f2b7f  (darkest)
```

### Secondary (Purple)
```
-50:  #f5f0ff  (lightest)
-100: #ede0ff
-200: #ddc7ff
-300: #c5a3ff
-400: #a878ff
-500: #8b5cf6  ⭐ MAIN
-600: #7c3aed  (hover)
-700: #6d28d9  (active)
-800: #581c87
-900: #3f0f5c  (darkest)
```

### Accent (Cyan)
```
-50:  #f0fdf9  (lightest)
-100: #dafff3
-200: #b5f5e9
-300: #87ead9
-400: #52dcc6
-500: #06b6d4  ⭐ MAIN
-600: #0891b2  (hover)
-700: #0e7490  (active)
-800: #155e75
-900: #164e63  (darkest)
```

## 🎨 Common Patterns

### Primary Action Button
```tsx
<Button variant="primary" icon={<CheckIcon />}>
  Confirm
</Button>
// Output: Gradient blue button with shadow
```

### Feature Highlight Badge
```tsx
<Badge variant="accent" size="md">
  Featured
</Badge>
// Output: Cyan badge with white text
```

### Premium Card
```tsx
<Card variant="premium" className="hover:shadow-premium-lg">
  Premium Content
</Card>
// Output: White card with blue-tinted shadow
```

### Section with Gradient Title
```tsx
<Section 
  id="skills" 
  title="My Skills"
  subtitle="What I can do"
  variant="premium"
>
  {/* Content */}
</Section>
// Output: Section with gradient text title and enhanced divider
```

## 🔄 Color Transitions

### Hover Effects
```
Button hover:    scale-105 + shadow-premium-lg
Card hover:      scale-105 + shadow-premium-lg
Link hover:      color transition in 200ms
Icon hover:      color transition + scale-125
```

### Active States
```
Button active:   scale-95
Link active:     darker color shade
Badge active:    darker background
```

## 📱 Responsive Colors

All color utilities work with responsive prefixes:
```
sm:text-primary-600    → On small screens
md:bg-primary-50       → On medium screens
lg:border-primary-300  → On large screens
```

## ✅ Best Practices

### DO ✅
- Use primary for main CTAs
- Use accent for features
- Use slate for text and backgrounds
- Combine gradients for visual interest
- Maintain sufficient contrast

### DON'T ❌
- Use red for non-error states
- Mix gradients randomly
- Use shadows without purpose
- Depend only on color for meaning
- Exceed 3 main colors per section

## 🎯 Component Color Map

| Component | Primary Use | Secondary Use | Accent Use |
|-----------|------------|---------------|------------|
| Button | Main CTA | Alternative | Feature |
| Badge | Default | Info | Feature |
| Card | Default | Default | Default |
| Section | Title (gradient) | - | - |
| Link | Underline | Hover | - |
| Icon | Default | Hover | Feature |
| Text | Headings | Body | Accent |

## 🔧 Customization

### Changing Button Color
```tsx
// Was
<Button variant="primary">Old Style</Button>

// Now
<Button variant="secondary">New Style</Button>
```

### Changing Card Appearance
```tsx
// Was
<Card>Plain Card</Card>

// Now
<Card variant="premium">Premium Card</Card>

// Or with gradient
<Card variant="gradient" gradient="primary">
  Gradient Card
</Card>
```

### Changing Section Background
```tsx
// Was
<Section className="bg-white">

// Now
<Section variant="premium">
  Premium Section with gradient background
</Section>
```

## 🚦 Color States

### Interactive Elements
```
Default:  Primary-500
Hover:    Primary-600 (darker)
Active:   Primary-700 (even darker)
Disabled: Opacity-50
```

### Backgrounds
```
Default:  White
Light:    Slate-50/Primary-50
Premium:  Gradient background
Dark:     Slate-900
```

## 📞 Need Help?

### For Color Specifications
→ See `COLOR_REFERENCE.md`

### For Full Implementation Details
→ See `MASTER_PROMPT.md`

### For Sprint Information
→ See `SPRINT_PLAN.md`

### For Component Usage
→ Check specific component files in `src/components/`

---

**Version**: 1.0  
**Last Updated**: February 2, 2026  
**Status**: ✅ Production Ready

---

## Color Palette Visual Guide

```
PROFESSIONAL COOL PALETTE

Primary (Trust & Professional)
█ #5578f7 ← Main color used throughout
  ↓ on hover: #3e5ce5
  ↓ on active: #2d45cc

Secondary (Creative Energy)
█ #8b5cf6 ← Alternative actions
  ↓ on hover: #7c3aed
  ↓ on active: #6d28d9

Accent (Tech Innovation)
█ #06b6d4 ← Feature highlights
  ↓ on hover: #0891b2
  ↓ on active: #0e7490

Supporting
█ #10b981 (Success)
█ #f59e0b (Warning)
█ #ef4444 (Error)
█ #1f2937 (Text)
█ #ffffff (Background)
```

---

Happy coding! 🎨✨
