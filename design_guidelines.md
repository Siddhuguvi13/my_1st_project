# Design Guidelines: Tech Idiyapam Portfolio

## Design Approach
**User-Directed Personal Brand**: Following Siddarth's specific vision for a modern, clean, minimal portfolio that balances professional tech expertise with local, approachable flavor.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Soft Blue: 210 50% 60% (primary brand color, tech vibes)
- White: 0 0% 100% (clean backgrounds)
- Light Gray: 210 10% 95% (section backgrounds)

**Supporting Colors:**
- Charcoal Text: 210 15% 25% (primary text)
- Medium Gray: 210 8% 60% (secondary text)
- Accent Blue: 210 60% 55% (CTAs, links, hover states)

**Dark Mode** (if implemented):
- Background: 210 20% 10%
- Surface: 210 15% 15%
- Text: 210 5% 90%

### B. Typography
**Font Families:**
- Headings: 'Inter' or 'Outfit' (modern, clean, tech-forward)
- Body: 'Inter' or 'DM Sans' (excellent readability)
- Accent/Logo: Same as headings for consistency

**Type Scale:**
- Hero Name: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headings: text-3xl md:text-4xl, font-semibold
- Tagline: text-xl md:text-2xl, font-medium
- Body: text-base md:text-lg
- Small/Meta: text-sm

### C. Layout System
**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 to p-8
- Section spacing: py-16 md:py-24
- Grid gaps: gap-6 to gap-8
- Element margins: mb-4, mb-6, mb-8

**Container Strategy:**
- Max width: max-w-6xl mx-auto
- Horizontal padding: px-6 md:px-8
- Full-width sections with inner containers

### D. Component Library

**Navigation:**
- Fixed/sticky header with blur backdrop
- Clean logo/name on left, nav links on right
- Smooth scroll behavior to sections
- Mobile: Hamburger menu with slide-in drawer

**Hero Section:**
- Single viewport (80-90vh) with centered content
- Profile image: rounded-full, w-32 h-32 md:w-40 md:h-40, subtle shadow
- Name + Tagline hierarchy
- Social links row (YouTube, GitHub, LinkedIn) with icon buttons
- Short intro paragraph (max-w-2xl centered)
- Soft gradient background (light blue to white)

**About Section:**
- Two-column layout on desktop (bio + visual element)
- Clean card-based timeline/milestones with icons
- Rounded corners (rounded-xl to rounded-2xl)
- Light gray background for contrast

**Projects Section:**
- YouTube video grid: 2 columns on tablet, 3 columns on desktop
- Video cards: thumbnail, title, view count/date
- Placeholder space for future coding projects
- Hover effects: slight scale transform (scale-105), shadow increase

**Contact Section:**
- Centered form with clean input styling
- Input fields: border-2, focus:ring-2, rounded-lg
- Submit button: primary blue, rounded-lg, px-8 py-3
- Form max-width: max-w-xl
- White/light background card

**Footer:**
- Simple centered layout
- Copyright text with heart emoji
- Social links repeated
- Subtle top border

### E. Animations
**Scroll Animations:**
- Fade-in on scroll (opacity + translateY)
- Stagger children elements by 100-150ms
- Use Intersection Observer for trigger

**Micro-interactions:**
- Button hover: slight scale + shadow
- Card hover: lift effect (translateY -2px)
- Link hover: color transition + underline
- Smooth transitions: transition-all duration-300

**Performance:**
- will-change: transform for animated elements
- Prefers-reduced-motion respected

### F. Responsive Breakpoints
- Mobile: < 768px (stack all, single column)
- Tablet: 768px - 1024px (2 columns where appropriate)
- Desktop: > 1024px (full layout, 3 columns for videos)

## Images
**Profile Image:** 
- Provided link: https://drive.google.com/file/d/1xfKCmq_y6gXFTPJhImusv6rUsJ5s3RWl/view?usp=drive_link
- Placement: Hero section, centered above name
- Treatment: Circular crop, subtle border or glow

**Hero Background:**
- Soft gradient overlay (no image needed)
- Or subtle tech pattern/mesh if desired

**YouTube Thumbnails:**
- Dynamically loaded from YouTube API or manual links
- Aspect ratio: 16:9
- Rounded corners: rounded-lg

## Key Design Principles
1. **Clean & Minimal:** Generous whitespace, uncluttered layouts
2. **Local Flavor:** Warm, approachable tone through copy and subtle design touches
3. **Professional Tech:** Modern design patterns, smooth interactions
4. **Mobile-First:** Perfect experience on all devices
5. **Performance:** Optimized animations, efficient code