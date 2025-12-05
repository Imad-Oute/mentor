# Motion Accessibility Guide

## Overview
This project implements comprehensive motion accessibility features to ensure all users can enjoy the experience, regardless of their motion preferences or accessibility needs.

## Reduced Motion Support

### What is `prefers-reduced-motion`?
`prefers-reduced-motion` is a CSS media query and browser API that detects if a user has requested reduced motion in their operating system settings. This is crucial for users with:
- Vestibular disorders
- Motion sensitivity
- Epilepsy or seizure disorders
- Cognitive disabilities
- Personal preference for minimal motion

### How to Enable Reduced Motion

#### macOS
1. Open System Preferences
2. Go to Accessibility → Display
3. Check "Reduce motion"

#### Windows 10/11
1. Open Settings
2. Go to Ease of Access → Display
3. Turn on "Show animations in Windows"

#### iOS
1. Open Settings
2. Go to Accessibility → Motion
3. Turn on "Reduce Motion"

#### Android
1. Open Settings
2. Go to Accessibility
3. Turn on "Remove animations"

## Implementation in This Project

### 1. `useReducedMotion` Hook
All animation components use the `useReducedMotion` hook to detect user preferences:

```tsx
import { useReducedMotion } from "@/hooks/useReducedMotion";

const MyComponent = () => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return <SimpleVersion />;
  }
  
  return <AnimatedVersion />;
};
```

### 2. Components with Reduced Motion Support

All the following components respect `prefers-reduced-motion`:

- ✅ **PageTransitionWrapper** - Disables page transitions
- ✅ **MagneticButton** - Disables magnetic effect, keeps basic hover
- ✅ **RippleButton** - Disables ripple animation
- ✅ **HeroParallax** - Disables parallax scrolling
- ✅ **ScrollProgressBar** - Hidden when reduced motion is enabled
- ✅ **Lenis Smooth Scroll** - Disabled automatically

### 3. Fallback Animations
When reduced motion is enabled, components fall back to:
- Simple opacity transitions (200ms or less)
- Instant state changes
- No transform animations
- No spring physics

## Testing Checklist

### Manual Testing
- [ ] Enable reduced motion in OS settings
- [ ] Refresh the application
- [ ] Navigate between pages - should see instant transitions
- [ ] Hover over buttons - should see minimal or no animation
- [ ] Scroll pages - should see no parallax or smooth scroll
- [ ] Check console for "prefers-reduced-motion" detection logs

### Automated Testing
Run the following test to verify reduced motion support:

```bash
npm test -- useReducedMotion.test.ts
```

### Browser DevTools Testing
1. Open Chrome DevTools
2. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
3. Type "Emulate CSS prefers-reduced-motion"
4. Select "prefers-reduced-motion: reduce"
5. Verify animations are disabled

## Performance Considerations

### Why Reduced Motion Improves Performance
- Fewer GPU calculations
- Lower CPU usage
- Reduced battery consumption
- Faster page loads
- Better experience on low-end devices

### Metrics
With reduced motion enabled:
- **Page transitions**: 300ms → 0ms
- **Scroll animations**: Disabled
- **Micro-interactions**: 200ms → 100ms
- **Bundle size impact**: 0KB (no additional code)

## Best Practices for Developers

### 1. Always Check Reduced Motion
```tsx
const shouldReduceMotion = useReducedMotion();
const variants = shouldReduceMotion ? simpleVariants : complexVariants;
```

### 2. Provide Meaningful Fallbacks
Don't just remove animations - provide instant, clear state changes:
```tsx
// ❌ Bad
if (shouldReduceMotion) return null;

// ✅ Good
if (shouldReduceMotion) {
  return <div className="opacity-100">{content}</div>;
}
```

### 3. Use Helper Functions
```tsx
import { getReducedMotionVariants } from "@/lib/animations";

const variants = getReducedMotionVariants(shouldReduceMotion, complexVariants);
```

### 4. Test Both Modes
Always test your components with both:
- Reduced motion enabled
- Reduced motion disabled

## Accessibility Standards

This implementation follows:
- **WCAG 2.1 Success Criterion 2.3.3** (Animation from Interactions - Level AAA)
- **WCAG 2.2 Success Criterion 2.3.3** (Animation from Interactions)
- **Apple Human Interface Guidelines** for motion
- **Material Design** accessibility guidelines

## Resources

- [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [WCAG 2.1 Animation Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html)
- [Framer Motion Accessibility](https://www.framer.com/motion/guide-accessibility/)

## Support

If you encounter any accessibility issues, please:
1. Check this guide first
2. Test with reduced motion enabled
3. Report issues with specific steps to reproduce
4. Include your OS and browser version
