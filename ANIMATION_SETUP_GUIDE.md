# Animation System Documentation

This documentation covers two animation utilities: **AOSInit** (scroll-based animations) and **TextFade** (fade animations with framer-motion).

## Table of Contents
1. [Installation](#installation)
2. [AOSInit - Scroll Animations](#aosinit---scroll-animations)
3. [TextFade - Fade Animations](#textfade---fade-animations)
4. [Usage Examples](#usage-examples)

---

## Installation

Install the required dependencies:

```bash
npm install aos framer-motion
npm install -D @types/aos
```

---

## AOSInit - Scroll Animations

### Component Code

Create `src/components/AOSInit.tsx`:

```tsx
"use client";

import { useEffect } from 'react';
import 'aos/dist/aos.css';

export default function AOSInit() {
  useEffect(() => {
    import('aos').then((AOS) => {
      AOS.init({
        duration: 1000,
        once: false,
        mirror: true,
      });
    });
  }, []);

  return null;
}
```

### Setup

Add `<AOSInit />` to your root layout (e.g., `app/layout.tsx`):

```tsx
import AOSInit from "@/components/AOSInit";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AOSInit />
        {children}
      </body>
    </html>
  );
}
```

### Usage

Add data attributes to any HTML element:

```tsx
<div data-aos="fade-up" data-aos-duration="700" data-aos-delay="0">
  Your content here
</div>

<div data-aos="fade-up" data-aos-duration="700" data-aos-delay="150">
  Staggered animation
</div>

<div data-aos="fade-up" data-aos-duration="700" data-aos-delay="300">
  More staggered animation
</div>
```

### AOS Attributes Reference

- `data-aos` - Animation type (fade-up, fade-down, fade-left, fade-right, zoom-in, etc.)
- `data-aos-duration` - Duration in milliseconds (default: 1000)
- `data-aos-delay` - Delay before animation starts in milliseconds
- `data-aos-easing` - Easing function (ease, linear, ease-in-out, etc.)
- `data-aos-once` - Whether animation should happen only once (true/false)
- `data-aos-anchor-placement` - Which position of the element relative to window should trigger animation

### Configuration Options

In the `AOS.init()` call, you can configure:

```tsx
AOS.init({
  duration: 1000,      // Animation duration (ms)
  once: false,         // Animation repeats on scroll up/down
  mirror: true,        // Animate out when scrolling past them
  offset: 120,         // Offset from original trigger point
  delay: 0,            // Delay animation
  easing: 'ease',      // Easing function
});
```

---

## TextFade - Fade Animations

### Component Code

Create `src/components/animation/TextFade.tsx`:

```tsx
'use client';
import { motion, useInView } from 'framer-motion';
import * as React from 'react';

export function TextFade({
  direction,
  children,
  className = '',
  staggerChildren = 0.1,
}: {
  direction: 'up' | 'down';
  children: React.ReactNode;
  className?: string;
  staggerChildren?: number;
}) {
  const FADE_DOWN = {
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const } },
    hidden: { opacity: 0, y: direction === 'down' ? -18 : 18 },
  };
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'show' : ''}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: staggerChildren,
          },
        },
      }}
      className={className}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child) ? (
          <motion.div variants={FADE_DOWN}>{child}</motion.div>
        ) : (
          child
        )
      )}
    </motion.div>
  );
}
```

### Usage

Wrap any content with `<TextFade>`:

```tsx
import { TextFade } from "@/components/animation/TextFade";

// Fade up animation
<TextFade direction="up" className="flex flex-col gap-4">
  <h2>Get started in minutes not days</h2>
  <p>Join over 2,000+ businesses already using our service.</p>
</TextFade>

// Fade down animation with custom stagger
<TextFade direction="down" staggerChildren={0.2}>
  <h3>Feature One</h3>
  <p>Description here</p>
</TextFade>
```

### Props

- **`direction`** (required): `'up'` | `'down'` - Direction of the fade animation
- **`children`** (required): React.ReactNode - Content to animate
- **`className`** (optional): string - CSS classes for the wrapper
- **`staggerChildren`** (optional): number - Delay between child animations in seconds (default: 0.1)

### How It Works

- Animates when element comes into view (scroll-triggered)
- Animates only **once** (`once: true`)
- Each direct child element fades in with a stagger effect
- Uses spring animation for natural movement
- Direction controls whether elements fade from above or below

---

## Usage Examples

### Example 1: Hero Section with TextFade

```tsx
import { TextFade } from "@/components/animation/TextFade";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center gap-8">
      <TextFade direction="up" className="flex flex-col items-center gap-4">
        <h1 className="text-5xl font-bold text-white">
          Welcome to Our Platform
        </h1>
        <p className="text-xl text-gray-400">
          Build amazing things with our tools
        </p>
      </TextFade>

      <TextFade direction="up" staggerChildren={0.15}>
        <button className="px-6 py-3 bg-blue-500 rounded-lg">
          Get Started
        </button>
        <button className="px-6 py-3 border border-white rounded-lg">
          Learn More
        </button>
      </TextFade>
    </section>
  );
}
```

### Example 2: Cards with AOS

```tsx
export default function FeaturesSection() {
  return (
    <div className="grid grid-cols-3 gap-8">
      <div data-aos="fade-up" data-aos-duration="700" data-aos-delay="0">
        <Card title="Feature 1" />
      </div>
      <div data-aos="fade-up" data-aos-duration="700" data-aos-delay="150">
        <Card title="Feature 2" />
      </div>
      <div data-aos="fade-up" data-aos-duration="700" data-aos-delay="300">
        <Card title="Feature 3" />
      </div>
    </div>
  );
}
```

### Example 3: Combining Both Systems

```tsx
import { TextFade } from "@/components/animation/TextFade";

export default function CombinedSection() {
  return (
    <section className="py-20">
      {/* Header with TextFade */}
      <TextFade direction="up" className="flex flex-col items-center gap-6 mb-12">
        <h2 className="text-4xl font-bold">Our Features</h2>
        <div className="w-[400px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
        <p className="text-lg text-gray-400">
          Everything you need to succeed
        </p>
      </TextFade>

      {/* Cards with AOS stagger */}
      <div className="grid grid-cols-3 gap-8">
        <div data-aos="fade-up" data-aos-delay="0">
          <FeatureCard />
        </div>
        <div data-aos="fade-up" data-aos-delay="150">
          <FeatureCard />
        </div>
        <div data-aos="fade-up" data-aos-delay="300">
          <FeatureCard />
        </div>
      </div>
    </section>
  );
}
```

---

## When to Use Which?

### Use **AOSInit** when:
- You need scroll-triggered animations on ANY element
- You want granular control with data attributes
- You're animating cards, images, or containers
- You need animations that can reverse when scrolling back up

### Use **TextFade** when:
- Animating text content (headings, paragraphs)
- You want staggered child animations
- You need spring-based natural animations
- You want one-time animations that don't repeat

---

## Best Practices

1. **Performance**: Don't overuse animations - animate only key elements
2. **Stagger Delays**: Use 100-200ms delays between items for smooth staggering
3. **Duration**: Keep animations between 500-1000ms for best UX
4. **Mobile**: Consider reducing/disabling complex animations on mobile
5. **Accessibility**: Respect `prefers-reduced-motion` if implementing custom logic

---

## Quick Setup Checklist

When you provide this file in your new project, I will:

1. ✅ Install dependencies (`aos`, `framer-motion`, `@types/aos`)
2. ✅ Create `src/components/AOSInit.tsx`
3. ✅ Create `src/components/animation/TextFade.tsx`
4. ✅ Add `<AOSInit />` to your root layout
5. ✅ Verify setup and provide usage examples specific to your project

---

That's it! You now have both animation systems ready to use. Simply copy the components and start adding animations to your project.
