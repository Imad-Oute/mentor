# Motion Developer Guide

## Table of Contents
1. [Quick Start](#quick-start)
2. [Animation Utilities](#animation-utilities)
3. [Accessibility](#accessibility)
4. [Components](#components)
5. [Performance](#performance)
6. [Examples](#examples)

## Quick Start

### Adding a Simple Animation

```tsx
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

function MyComponent() {
  return (
    <motion.div {...fadeInUp} transition={{ duration: 0.4 }}>
      Hello World
    </motion.div>
  );
}
```

### Using Reduced Motion

```tsx
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { fadeInUp, fadeIn } from "@/lib/animations";

function MyComponent() {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion ? fadeIn : fadeInUp;
  
  return <motion.div {...variants}>Content</motion.div>;
}
```

## Animation Utilities

### Available Variants (`@/lib/animations`)

| Variant | Description | Use Case |
|---------|-------------|----------|
| `fadeInUp` | Fade in with upward motion | General entrance animations |
| `fadeIn` | Simple opacity fade | Reduced motion fallback |
| `slideInLeft` | Slide in from left | Side panel animations |
| `slideInRight` | Slide in from right | Side panel animations |
| `scaleIn` | Scale up with fade | Emphasis animations |
| `staggerContainer` | Container for staggered children | Lists, grids |
| `pageVariants` | Full-page transitions | Route changes |

### Transitions

```tsx
import { standardTransition, springTransition } from "@/lib/animations";

// Smooth easing
<motion.div transition={standardTransition} />

// Bouncy spring
<motion.div transition={springTransition} />
```

### Viewport Configuration

```tsx
import { viewportConfig } from "@/lib/animations";

<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={viewportConfig}
/>
```

## Accessibility

### Always Respect Reduced Motion

**✅ DO:**
```tsx
const shouldReduceMotion = useReducedMotion();

if (shouldReduceMotion) {
  return <SimpleComponent />;
}

return <AnimatedComponent />;
```

**❌ DON'T:**
```tsx
// Never ignore reduced motion preference
<motion.div animate={{ x: 100 }} />
```

### Helper Function

```tsx
import { getReducedMotionVariants } from "@/lib/animations";

const variants = getReducedMotionVariants(shouldReduceMotion, complexVariants);
```

## Components

### Page Transitions

Already set up in `AppRoutes.tsx`. All route changes automatically animate.

### Magnetic Button

```tsx
import { MagneticButton } from "@/components/ui/MagneticButton";

<MagneticButton
  strength={0.3} // 0-1, default 0.3
  className="bg-primary text-white px-6 py-3 rounded-lg"
>
  Click Me
</MagneticButton>
```

### Ripple Button

```tsx
import { RippleButton } from "@/components/ui/RippleButton";

<RippleButton
  rippleColor="rgba(255, 255, 255, 0.6)"
  className="bg-accent text-white px-6 py-3 rounded-lg"
>
  Click Me
</RippleButton>
```

### Hero Parallax

```tsx
import { HeroParallax } from "@/components/hero/HeroParallax";

<HeroParallax speed={0.5}>
  <div className="hero-content">
    <h1>My Hero Section</h1>
  </div>
</HeroParallax>
```

### Scroll Progress Bar

```tsx
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

function App() {
  return (
    <>
      <ScrollProgressBar />
      {/* Rest of app */}
    </>
  );
}
```

### Skeleton Loader

```tsx
import { Skeleton } from "@/components/ui/Skeleton";

// Default
<Skeleton className="w-full h-20" />

// Text variant
<Skeleton variant="text" className="w-3/4" />

// Circular (avatar)
<Skeleton variant="circular" className="w-12 h-12" />

// No animation
<Skeleton animation="none" className="w-full h-40" />
```

## Performance

### Lazy Loading Heavy Libraries

```tsx
import { loadGsap, loadLottie, preloadAnimationLib } from "@/lib/dynamicAnimationLoader";

// Load on demand
async function playComplexAnimation() {
  const gsap = await loadGsap();
  gsap.to(element, { x: 100, duration: 1 });
}

// Preload during idle time
useEffect(() => {
  preloadAnimationLib(loadGsap);
}, []);
```

### Bundle Size Budget

- **Initial JS**: < 150KB increase
- **Framer Motion**: ~60KB (gzipped)
- **Lenis**: ~5KB (gzipped)
- **GSAP**: Lazy-loaded only when needed
- **Lottie**: Lazy-loaded only when needed

### Performance Tips

1. **Use `viewport={{ once: true }}`** for scroll animations
2. **Avoid animating `width` and `height`** - use `transform: scale()` instead
3. **Use `will-change` sparingly** - Framer Motion handles this
4. **Lazy load heavy libraries** - use `dynamicAnimationLoader`
5. **Test on low-end devices** - animations should maintain 60fps

## Examples

### Staggered List Animation

```tsx
import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/lib/animations";

function List({ items }) {
  return (
    <motion.ul {...staggerContainer}>
      {items.map((item) => (
        <motion.li key={item.id} {...fadeInUp}>
          {item.name}
        </motion.li>
      ))}
    </motion.ul>
  );
}
```

### Scroll-Triggered Animation

```tsx
import { motion } from "framer-motion";
import { fadeInUp, viewportConfig } from "@/lib/animations";

function Section() {
  return (
    <motion.section
      {...fadeInUp}
      viewport={viewportConfig}
      whileInView="animate"
    >
      Content appears on scroll
    </motion.section>
  );
}
```

### Custom Variant with Reduced Motion

```tsx
import { useReducedMotion } from "@/hooks/useReducedMotion";

function MyComponent() {
  const shouldReduceMotion = useReducedMotion();
  
  const variants = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
  };
  
  return <motion.div variants={variants} />;
}
```

### Page Transition Override

```tsx
// In a specific page component
import { motion } from "framer-motion";

function SpecialPage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page content */}
    </motion.div>
  );
}
```

## Troubleshooting

### Animations Not Working

1. Check if `prefers-reduced-motion` is enabled
2. Verify Framer Motion is imported correctly
3. Check browser console for errors
4. Ensure `AnimatePresence` is used for exit animations

### Performance Issues

1. Reduce number of animated elements
2. Use `viewport={{ once: true }}` for scroll animations
3. Lazy load heavy libraries
4. Check for layout thrashing (animating width/height)

### Lenis Not Smooth

1. Check if reduced motion is enabled
2. Verify Lenis is initialized in `main.tsx`
3. Check browser console for Lenis logs
4. Try adjusting `duration` in `lenis.ts`

## Best Practices

1. ✅ Always use `useReducedMotion` for animations
2. ✅ Import variants from `@/lib/animations`
3. ✅ Use `viewport={{ once: true }}` for scroll animations
4. ✅ Lazy load GSAP, Lottie, Three.js
5. ✅ Test with reduced motion enabled
6. ✅ Keep animations under 400ms for micro-interactions
7. ✅ Use spring physics sparingly
8. ✅ Prefer `transform` over `width`/`height`

## Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Lenis Smooth Scroll](https://github.com/studio-freight/lenis)
- [Motion Accessibility Guide](./MOTION_ACCESSIBILITY.md)
- [WCAG Animation Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html)
