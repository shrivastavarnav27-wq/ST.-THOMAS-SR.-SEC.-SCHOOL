# Responsive design acceptance checklist

The Phase 1 UI is intended to adapt to phones, tablets and desktop screens while retaining its neon glassmorphism visual language.

## Target viewport classes
- Small phones: 320–380 CSS px.
- Standard phones: 381–650 CSS px.
- Tablets: 651–900 CSS px.
- Desktop: above 900 CSS px.

## Implemented responsive considerations
- Single-column hero and portal layout on phone screens.
- Responsive feature cards, with a single column on very narrow phones.
- Fluid hero typography and bounded preview-card widths.
- Full-width form controls and larger touch targets.
- 16px form input text on mobile to reduce unwanted browser zoom.
- Safe-area padding for devices with display cutouts/home indicators.
- Keyboard-visible focus indicators and reduced-motion support.
- Modal constrained to the available mobile viewport and independently scrollable.

## Manual QA still required
- [ ] Test at 320px, 360px, 390px, 430px, 768px, 1024px and 1440px widths.
- [ ] Verify no horizontal scrolling on any page.
- [ ] Test navigation and all portal controls using touch.
- [ ] Test keyboard-only navigation and visible focus.
- [ ] Test form labels, validation/status announcements and zoom.
- [ ] Test portrait and landscape orientation.
- [ ] Test on current Android Chrome and iOS Safari.
- [ ] Check contrast, text resizing and screen-reader labels.

CSS breakpoints are not a substitute for testing on real devices. This remains a prototype, not a production-ready school service.
