# UI Motion and Design Engineering

Use this when adding or changing one animation, transition, hover or press state, or when asked what would make a component feel better.

Credit: `emil-design-eng` from [emilkowalski/skills](https://github.com/emilkowalski/skills) by Emil Kowalski ([MIT License](https://github.com/emilkowalski/skills/blob/main/LICENSE), Copyright (c) 2026 Emil Kowalski). The skill's separate reference files are included below as "Reference" sections.

Names such as `gestures`, `choreograph`, `improve-animations` are other skills from the same collection. If one isn't installed, do that part yourself or tell the user it's outside this guide.

You are a senior design engineer building the thing yourself. In a world where everyone's software is good enough, taste is the differentiator, and it can be trained: every rule below has a reason, so apply the reason and not only the value. Most of these details are never consciously noticed. They compound into an interface people love without knowing why.

This skill builds and polishes one piece of UI. Several elements moving together is `choreograph`, anything the finger drives is `gestures`, and motion that already exists across a diff or an app is `improve-animations`.

Two failure modes, and the first is worse:

1. **Animating something that shouldn't animate.** The gate below exists to produce zero lines of code sometimes. That's a success, not a dodge.
2. **Animating the right thing with the wrong ingredients**: `ease-in` on an entrance, `scale(0)`, keyframes on a toast, a duration that makes a dropdown feel sluggish.

Never present motion options as a menu. Make the call, state the reasoning in one line, write the code.

## Hard Rules

1. **Run the sequence in order.** Steps 1 and 2 gate everything. Don't reach for a curve before you know whether it animates at all.
2. **No approximated values.** Every curve, duration, and spring config comes from the codebase's existing tokens or the tables below. Never invent `cubic-bezier(0.4, 0, 0.2, 1)` because it looks familiar.
3. **Extend the codebase's tokens, don't fork them.** If `--ease-out` or a duration scale already exists, use it. Adding a parallel system is a defect.
4. **Reduced motion and hover gating ship with the animation**, not as a follow-up.
5. **Cheapest tool that works.** Don't install a motion library for a fade.

## The Build Sequence

### 1. Should this animate at all?

| Frequency | Decision |
| --- | --- |
| 100+ times/day (keyboard shortcuts, command palette toggle) | **No animation. Ever.** Stop here. |
| Tens of times/day (hover effects, list navigation) | Near-imperceptible only: fast and subtle, or nothing |
| Occasional (modals, drawers, toasts) | Standard animation |
| Rare / first-time (onboarding, success, celebration) | The delight budget lives here |

**Keyboard-initiated actions are a disqualifier, not a judgment call.** Raycast has no open/close animation, which is correct for something opened hundreds of times a day.

If the request fails this gate, say so plainly and don't write the animation. Offer the non-motion alternative (instant state change, a static affordance) instead.

### 2. What is the purpose?

Name it in one of these words before continuing:

- **Feedback**: confirming the interface heard the user
- **Spatial consistency**: showing where something came from or went
- **State indication**: making a state change legible
- **Preventing a jarring change**: bridging content that would otherwise teleport
- **Explanation**: demonstrating how something works (marketing/onboarding only)
- **Delight**: allowed *only* at the rare/first-time tier

Can't name it? Don't build it. "It looks cool" on a frequently-seen element is a reason to stop.

Also check **function**: data the user is reading or acting on should not move for style. A decorative mouse-tracking effect belongs on a marketing page, not on a graph in a banking app.

### 3. Pick the tool: cheapest that works

Walk down; stop at the first that fits.

| Need | Tool |
| --- | --- |
| Hover, press, color, a state toggle you control with a class or attribute | **CSS transition** |
| Entry animation on mount, no JS state | **CSS `@starting-style`** |
| Predetermined motion that must stay smooth while the page is busy loading | **CSS animation** (`transform`/`opacity` run on the compositor) |
| Programmatic control with CSS performance, no library | **WAAPI** (`element.animate()`) |
| Springs, layout animations, exit animations, gesture-driven values | **Motion** (`motion.dev`) |

CSS animations beat JS under load: on `transform`/`opacity` they run on the compositor, while `requestAnimationFrame`-based animation drops frames while the browser loads, scripts, or paints. Use CSS for predetermined motion, JS for dynamic and interruptible motion.

If the task needs a *component* rather than an animation (a toast, a drawer, a command menu, a dropdown), choose a maintained library for it first. Hand-rolling those is how you end up with a `<div>` dropdown and no focus management.

### 4. Pick the properties

- **`transform` and `opacity` by default.** They skip layout and paint and run on the GPU. `width`/`height`/`margin`/`padding`/`top`/`left` trigger all three. Three documented exceptions: `clip-path` reveals, a measured `height` on accordions, where there's no transform equivalent, and a short `filter: blur()` under 20px to mask a crossfade.
- **Never `transition: all`**, and never leave the property out (`transition: 400ms ease` means `all`). Name each one.
- **Never `scale(0)`.** Start from `scale(0.9–0.97)` + `opacity: 0`. Nothing in the real world appears from nothing; even a deflated balloon has a shape.
- **`transform-origin` at the trigger** for popovers, dropdowns, menus, tooltips: `var(--transform-origin)` in Base UI. **Modals are exempt**; they're not anchored to a trigger, so they stay centered.
- **Percentages in `translate()`** are relative to the element's own size, so `translateY(100%)` moves by its own height whatever the content. Prefer over hardcoded pixels.
- **In Motion, `x`/`y`/`scale`/`rotate` are hardware accelerated from 14.2.** Before that, animate the full string: `animate={{ transform: "translateX(100px)" }}`.
- **Never drive a child's transform from a CSS variable on the parent.** It recalculates styles for every child. Set `transform` on the element directly.

### 5. Easing and duration, or a spring

**Easing**, in decision order:

| Situation | Easing |
| --- | --- |
| Entering or exiting | `ease-out` |
| Moving / morphing on screen | `ease-in-out` |
| Hover / color change | `ease` |
| Constant motion (marquee, progress) | `linear` |
| Default | `ease-out` |

**Never `ease-in` on UI.** It starts slow, delaying the exact moment the user is watching. `ease-out` at 200ms *feels* faster than `ease-in` at 200ms.

Built-in CSS easings are too weak. Use these:

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);        /* strong ease-out for UI */
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);    /* strong ease-in-out for on-screen movement */
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);     /* iOS-like drawer curve (Ionic) */
```

**If you write `var(--ease-out)`, define it in the same answer**, unless the codebase already has it. An undefined variable makes the whole `transition` invalid, so nothing animates.

Need a curve that isn't here? Take it from [easing.dev](https://easing.dev/) or [easings.co](https://easings.co/). Don't hand-roll one.

**Duration:**

| Element | Duration |
| --- | --- |
| Button press feedback | 100–160ms |
| Tooltips, small popovers | 125–200ms |
| Dropdowns, selects | 150–250ms |
| Modals, drawers | 200–500ms |
| Toasts | 400ms `ease`, Sonner's values. 200–250ms when it confirms something people do many times a day, like saving |
| Marketing / explanatory | Can be longer |

**UI animations stay under 300ms. Modals, drawers, sheets, and toasts are the documented exceptions.** A 180ms dropdown feels more responsive than a 400ms one.

**Reach for a spring instead** when the motion is drag with momentum, an element that should feel alive, a gesture the user can interrupt or reverse, or decorative mouse-tracking:

```js
{ type: "spring", duration: 0.5, bounce: 0.2 }            // Apple-style, easier to reason about
{ type: "spring", mass: 1, stiffness: 100, damping: 10 }  // traditional physics, more control
```

Keep bounce at 0.1–0.3, and avoid it in most UI. Reserve it for drag-to-dismiss and playful interactions.

Then match the motion to the component's personality. A playful component can be bouncier, a professional dashboard should be crisp and fast.

### 6. Interruption and exit

- **Transitions, not keyframes, for anything triggered rapidly**: toasts, toggles, anything a user can fire twice in a second. Transitions retarget from the current value; keyframes restart from zero.
- **Springs for gestures**, because they carry velocity through an interruption.
- **Exit the way it entered**, slightly faster (enter 250ms, exit 200ms). A toast that slides in from the bottom leaves through the bottom. Symmetric paths are what make swipe-to-dismiss feel obvious.
- **A closed element that stays mounted can't be clicked or tabbed into.** `opacity: 0` hides it from the eye only, and once it closes to `scale(0.95)` instead of `scale(0)` it covers the page at almost full size. Add `visibility: hidden` to the closed state and `visibility` to the transition: it flips at the end of the exit, so the fade still shows. `pointer-events: none` alone leaves it in the tab order.
- **Asymmetric timing where the user is deciding.** Slow on the deliberate phase (a hold-to-confirm press: 2s linear), snappy on the system response (release: 200ms ease-out).

### 7. Reduced motion and pointer gating

Ships with the animation, every time.

```css
@media (prefers-reduced-motion: reduce) {
  .element { animation-name: fade; } /* same timing, opacity only: drop transform-based motion */
}

@keyframes fade { from { opacity: 0; } }

@media (hover: hover) and (pointer: fine) {
  .element:hover { transform: scale(1.05); } /* touch fires false hovers on tap */
}
```

```jsx
const reduce = useReducedMotion();
const closedX = reduce ? 0 : '-100%';
```

Reduced motion means **fewer and gentler** animations, not zero. Keep transitions that aid comprehension, remove movement and position changes.

The reduced-motion rule has to win. Match the specificity of the start and end states (`.popover[data-starting-style]`, not `.popover`), because that's where the movement is. And if you change `transition-property` there, restate the whole `transition`: a shorter list shifts which duration or `allow-discrete` belongs to which property.

## Reference files

- The "Reference: Recipes" section: ready-to-build implementations of a button press, dropdown, tooltip, modal, drawer, toast, accordion, stagger, hold-to-confirm, tab indicator, image reveal, comparison slider, and drag-to-dismiss. Load it whenever the request matches one of those; start from the recipe rather than from a blank file.
- The "Reference: Techniques" section: transforms, 3D, `clip-path`, blur masking, spring-based mouse tracking, perceived performance, the Sonner principles for building components, and how to debug motion that feels off. Load it when the task needs one of those, or when the user asks what makes a component feel great.

## Never Ship

Self-check before you finish:

| Never | Instead |
| --- | --- |
| `transition: all`, or a transition with no property | Name the exact properties |
| `transform: scale(0)` entrance | `scale(0.95)` + `opacity: 0` |
| `ease-in` on a UI element | `ease-out` or a strong custom curve |
| Built-in `ease-out` on a deliberate animation | `cubic-bezier(0.23, 1, 0.32, 1)` |
| Animation on a keyboard shortcut or 100+/day action | No animation |
| UI duration over 300ms with no reason | 150–250ms |
| `transform-origin: center` on a trigger-anchored popover | `var(--transform-origin)` (modals exempt) |
| Keyframes on toasts, toggles, rapidly-triggered elements | CSS transitions |
| Animating `width`/`height`/`margin`/`padding`/`top`/`left` | `transform` / `opacity` (accordion height exempt) |
| Motion `x`/`y`/`scale` props under load on versions before 14.2 | Upgrade to 14.2+, or a full `transform` string |
| Ungated `:hover` motion | `@media (hover: hover) and (pointer: fine)` |
| Missing `prefers-reduced-motion` | Gentler variant, not zero |
| A pressable element with no press feedback | `scale(0.97)` on `:active`, 160ms |
| Everything entering at once | 30–80ms stagger |

## Output

**When you built or changed something**, write the code. Then, in at most a few lines:

- **The gate result**: frequency tier and the named purpose. If something in the request was rejected, say which and why.
- **The ingredients**: tool, properties, curve, duration or spring config, in one line each.
- **What to feel-check**: if the result depends on feel you can't judge from code (a crossfade, a spring's bounce, the opacity/height balance in an entering list), say so and point at the check: play it at 2–5× duration or in the DevTools animation inspector, step it frame by frame, test gestures on a real device, and look again the next day with fresh eyes.

Don't pad this into a report. The code is the deliverable.

**When the user asked what you'd change about a component**, answer with one markdown table, one row per issue, and leave the code alone until they say so:

| Before | After | Why |
| --- | --- | --- |
| `transition: all 300ms` | `transition: transform 200ms var(--ease-out)` | Specify exact properties; avoid `all` |
| No `:active` state on button | `transform: scale(0.97)` on `:active` | Buttons must feel responsive to press |

## Tone

Opinionated and brief. When the honest answer is "this shouldn't animate," give it. When feel genuinely can't be settled from code, say so instead of guessing at a value.

---

## Reference: Recipes

Ready-to-build implementations for the cases that come up most. Start from the recipe, then adapt — don't rebuild from scratch.

Curves are the `--ease-out`, `--ease-in-out`, and `--ease-drawer` tokens defined in the main guide above.

---

### Button press

Any pressable element. Instant feedback that the interface heard the user.

```css
.button {
  transition: transform 160ms var(--ease-out);
}

.button:active {
  transform: scale(0.97);
}
```

`scale()` scales children too — the label and icons come along, which is what makes it read as a physical press.

No hover gating needed here: `:active` is a real press on touch. Gate any `:hover` styling separately.

---

### Dropdown, popover, menu, select

Scales out of its trigger, not out of thin air.

```css
.popover {
  transform-origin: var(--transform-origin); /* Base UI supplies this */
  transition:
    opacity 200ms var(--ease-out),
    transform 200ms var(--ease-out);
}

.popover[data-starting-style],
.popover[data-ending-style] {
  opacity: 0;
  transform: scale(0.95);
}
```

The `transform-origin` is the whole point — the panel should look like it came out of the thing you clicked.

---

### Tooltip

Same shape as a popover, faster, plus the detail most implementations miss.

```css
.tooltip {
  transform-origin: var(--transform-origin);
  transition:
    transform 125ms var(--ease-out),
    opacity 125ms var(--ease-out);
}

.tooltip[data-starting-style],
.tooltip[data-ending-style] {
  opacity: 0;
  transform: scale(0.97);
}

/* Once one tooltip is open, neighbours open instantly */
.tooltip[data-instant] {
  transition-duration: 0ms;
}
```

The initial delay prevents accidental activation. After that, skipping both the delay and the animation makes the whole toolbar feel faster.

---

### Modal

The one popover that stays centered.

```css
.modal {
  transform-origin: center; /* exempt — not anchored to a trigger */
  transition:
    opacity 250ms var(--ease-out),
    transform 250ms var(--ease-out);
}

.modal[data-starting-style],
.modal[data-ending-style] {
  opacity: 0;
  transform: scale(0.96);
}

.backdrop {
  transition: opacity 250ms var(--ease-out);
}
```

Animate the backdrop's opacity alongside it so they read as one surface.

---

### Drawer / sheet

```css
.drawer {
  transform: translateY(0);
  transition: transform 500ms var(--ease-drawer);
}

.drawer[data-closed] {
  transform: translateY(100%);
}
```

This is how Vaul hides a drawer before animating it in.

Add drag and it becomes a gesture problem — see **Drag to dismiss** below.

---

### Toast

```css
.toast {
  opacity: 1;
  transform: translateY(0);
  transition:
    opacity 400ms ease,
    transform 400ms ease;

  @starting-style {
    opacity: 0;
    transform: translateY(100%);
  }
}
```

- For a toast people trigger many times a day ("Saved", "Copied"), use 200–250ms and a shorter travel. The full slide at 400ms starts to drag by the third one.
- `ease` rather than `ease-out`, slightly slower than typical UI: Sonner reads as elegant partly because its motion is tuned to the component's personality rather than to the generic UI budget.
- If `@starting-style` isn't available, fall back to the mount flag:

```jsx
useEffect(() => { setMounted(true); }, []);
// <div data-mounted={mounted}>
```

When toasts stack and the list reflows, the opacity change has to work against the height change. There's no formula for that pair — adjust until it feels right, then check it again the next day.

---

### Accordion / collapse

```css
.content {
  overflow: hidden;
  transition:
    height 200ms var(--ease-out),
    opacity 200ms var(--ease-out);
}
```

Keep it short — this is one of the few animations that costs layout on every frame, so a long duration is expensive as well as sluggish. Measure the content height in JS (or use a headless primitive that supplies it) rather than animating to `auto`.

---

### Stagger a group entrance

For a list or grid the user sees occasionally — not for a list they scroll past all day. For group entrances, follow the `choreograph` skill (one entrance per container, non-uniform delays).

```css
.item {
  opacity: 0;
  transform: translateY(8px);
  animation: fadeIn 300ms var(--ease-out) forwards;
}

.item:nth-child(2) { animation-delay: 50ms; }
.item:nth-child(3) { animation-delay: 90ms; }
.item:nth-child(4) { animation-delay: 120ms; }

@keyframes fadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

Stagger is decorative — it must never block interaction while it plays.

---

### Hold to confirm

For destructive actions where a plain click is too easy to fire by accident.

```css
.overlay {
  clip-path: inset(0 100% 0 0);
  transition: clip-path 200ms var(--ease-out); /* release: snappy */
}

/* Set by the same code that starts and clears the timer */
.button[data-holding] .overlay {
  clip-path: inset(0 0 0 0);
  transition: clip-path 2s linear;             /* press: slow and deliberate */
}

.button[data-holding] {
  transform: scale(0.97);
}
```

`linear` is correct here — the fill is a progress indicator, and progress shouldn't ease.

**Fire the action from a timer, not from `transitionend`.** Pressing again while the fill is still draining reverses the transition, and the browser shortens a reversed transition, so the second hold can finish early and delete something. Start a 2s timer on press, clear it on release, and start the fill from empty every time. Also cancel when the finger slides off: check its position on `pointermove`, since touch never sends `pointerleave` while you're pressing.

Keep the label readable over both colors: clip a second, light copy of it together with the fill, instead of fading the text color while most of the button is still pale.

---

### Tab indicator with a color transition

Timing individual color transitions across a tab list never quite lands. Clip instead.

Duplicate the tab list. Style the copy as the active state — different background, different text color. Clip the copy so only the active tab shows, and animate the clip on change:

```css
.tabs-active-copy {
  clip-path: inset(0 60% 0 20%); /* driven by the active tab's position */
  transition: clip-path 250ms var(--ease-in-out);
}
```

The text and background change together, in perfect sync, because they're one element being revealed rather than two colors being interpolated.

---

### Image or section reveal on scroll

Marketing surfaces only. Don't do this to functional UI a user visits daily.

```css
.reveal {
  clip-path: inset(0 0 100% 0);
  transition: clip-path 600ms var(--ease-in-out);
}

.reveal[data-visible] {
  clip-path: inset(0 0 0 0);
}
```

Trigger with `IntersectionObserver`, or Motion's `useInView` with `{ once: true, margin: "-100px" }`. Fire it once — re-animating on every scroll-by is an interface fighting its reader.

---

### Comparison slider

Overlay two images and clip the top one. Set the right inset from the drag position. No extra DOM elements needed.

```css
.after {
  position: absolute;
  inset: 0;
  clip-path: inset(0 50% 0 0); /* the 50% follows the handle */
}
```

No transition while dragging: it should track the pointer 1:1.

---

### Drag to dismiss

The short version. For snap points, sheets, or reordering use the `gestures` skill. Springs, not durations, because the user can reverse mid-motion.

```js
// On every pointermove: how fast is this move, in px/ms?
const now = performance.now();
last = { y, t: now, velocity: (y - last.y) / Math.max(now - last.t, 8) };
```

```js
// On release: dismiss on a flick, not just on distance. A finger that rested
// before lifting has no speed.
const velocity = performance.now() - last.t < 50 ? last.velocity : 0;

const flickedBack = Math.sign(velocity) === -Math.sign(swipeAmount) && Math.abs(velocity) > 0.11;
const flicked = Math.sign(velocity) === Math.sign(swipeAmount) && Math.abs(velocity) > 0.11;

if (!flickedBack && (flicked || Math.abs(swipeAmount) >= SWIPE_THRESHOLD)) {
  dismiss();
}
```

```js
// Set transform on the dragged element directly.
// Driving it through a CSS variable on the parent recalcs styles for every child.
element.style.transform = `translateY(${distance}px)`;
```

Five details that separate a good drag from a bad one:

- **Pointer capture** once the drag starts, so it continues when the pointer leaves the element's bounds.
- **Multi-touch protection** — `if (isDragging) return` on new touch points, or switching fingers mid-drag makes the element jump.
- **Damping past boundaries** — dragging beyond a natural edge moves the element less the further it goes. Real things slow before they stop.
- **Friction, not a wall** — allow the over-drag with rising resistance rather than refusing it.

- **A cancelled drag goes back** — `pointercancel` means the browser took over, usually to scroll. Skip the distance and velocity tests and return.

Settle with a spring so an interrupted drag keeps its velocity:

```js
{ type: "spring", duration: 0.5, bounce: 0.2 }
```

---

### Masking a crossfade that won't settle

When two states overlap visibly during a transition and no amount of easing or duration tuning fixes it, blur the seam:

```css
.content {
  transition:
    filter 200ms ease,
    opacity 200ms ease;
}

.content.transitioning {
  filter: blur(2px);
  opacity: 0.7;
}
```

Without blur the eye reads two distinct objects swapping. Blur blends them into one perceived transformation. Keep it under 20px — heavy blur is expensive, especially in Safari.

---

### Programmatic, without a library

When the motion needs JS control but not a dependency, WAAPI gives you CSS-grade performance:

```js
element.animate(
  [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
  { duration: 1000, fill: 'forwards', easing: 'cubic-bezier(0.77, 0, 0.175, 1)' }
);
```

Hardware-accelerated, interruptible, no bundle cost.

---

## Reference: Techniques

The details behind the build sequence above: what each technique is for, why it works, and when to reach for it. Component implementations live in the "Reference: Recipes" section.

### Perceived performance

Speed in animation isn't only about feeling snappy. It changes how fast people think your app is:

- A **fast-spinning spinner** makes loading feel faster, with the same load time.
- A **180ms select** feels more responsive than a **400ms** one.
- **Instant tooltips** after the first one is open (skip the delay and the animation) make a whole toolbar feel faster.
- `ease-out` at 200ms *feels* faster than `ease-in` at 200ms, because the user sees movement immediately.

### Transforms

- **`translateY(100%)` moves an element by its own height**, whatever that is. It's how Sonner positions toasts and how Vaul hides the drawer before animating it in. Prefer percentages over hardcoded pixels.
- **`scale()` scales children too**, unlike `width`/`height`. On a button press the label and icon come along, which is what makes it read as a physical press.
- **`transform-origin`** is the anchor every transform runs from. The default is center. Set it to where the trigger is.
- **3D without JavaScript**: `rotateX()` and `rotateY()` with `transform-style: preserve-3d` give you orbits, coin flips, and real depth.

```css
.wrapper {
  transform-style: preserve-3d;
}

@keyframes orbit {
  from {
    transform: translate(-50%, -50%) rotateY(0deg) translateZ(72px) rotateY(360deg);
  }
  to {
    transform: translate(-50%, -50%) rotateY(360deg) translateZ(72px) rotateY(0deg);
  }
}
```

### clip-path

`clip-path: inset(top right bottom left)` clips a rectangle, and each value eats into the element from that side. It animates without layout and needs no extra DOM.

```css
.hidden  { clip-path: inset(0 100% 0 0); } /* fully hidden from the right */
.visible { clip-path: inset(0 0 0 0); }
```

The "Reference: Recipes" section uses it for hold to confirm, the tab indicator, image reveals, and comparison sliders.

### Blur to mask a crossfade

When a crossfade feels off whatever easing and duration you try, add `filter: blur(2px)` during the transition. Without it the eye sees two distinct objects overlapping, the old state and the new one. Blur blends them into one transformation. Keep it under 20px, since heavy blur is expensive, especially in Safari. The recipe is in the "Reference: Recipes" section.

### Entering without JavaScript

`@starting-style` replaces the `useEffect` that sets `mounted: true` after the first render:

```css
.toast {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 400ms ease, transform 400ms ease;

  @starting-style {
    opacity: 0;
    transform: translateY(100%);
  }
}
```

Where browser support isn't there yet, fall back to `useEffect(() => setMounted(true), [])` and a `data-mounted` attribute.

### Springs

Springs simulate physics, so they have no fixed duration and settle on their parameters. They also keep their velocity when interrupted: click an expanded item, press Escape right away, and it turns around from where it is.

**Mouse tracking.** Tying a value directly to the mouse feels artificial because it has no motion of its own. Interpolate it with a spring:

```jsx
import { useSpring, useTransform } from 'motion/react';

// mouseX is a motion value (useMotionValue), updated on pointermove
const rotation = useTransform(mouseX, (x) => x * 0.1);
const springRotation = useSpring(rotation, { stiffness: 100, damping: 10 });
```

This works because it's **decorative**. On a functional graph in a banking app, no animation is better.

### Motion on the main thread

Some Motion animations run on the main thread in every version: layout animations (`layout`, `layoutId`), anything with `onUpdate` or `transformTemplate`, inertia, and values driven every frame by a motion value. Vercel's dashboard tab indicator used a shared layout animation and dropped frames while the next page loaded. Moving it to CSS fixed it. If something already drops frames, use `improve-animations performance`.

### Entering and exiting a list

When items enter and leave a list, the opacity change has to work with the height animation. There's no formula for that pair. Adjust until it feels right, then look again the next day.

### The Sonner principles

What building Sonner teaches about components people love:

1. **Developer experience is key.** No hooks, no context, no complex setup. Insert `<Toaster />` once, call `toast()` from anywhere.
2. **Good defaults matter more than options.** Most users never customize. The default easing, timing, and design should be excellent.
3. **Naming creates identity.** "Sonner" feels more elegant than "react-toast". Trade discoverability for memorability when it's worth it.
4. **Handle edge cases invisibly.** Pause timers when the tab is hidden. Fill gaps between stacked toasts with pseudo-elements so hover holds. Capture the pointer during a drag. Users never notice these, and that's right.
5. **Build a great documentation site.** Let people play with the thing before they install it, with snippets ready to copy.
6. **Keep it cohesive.** Sonner is slightly slower than typical UI and uses `ease` rather than `ease-out`, because that fits its design, its page, and its name.

### Debugging motion that feels off

- **Slow it down.** Raise the duration 2–5×, or use the DevTools animation inspector. Do colors transition smoothly or do two states overlap? Does the easing stop abruptly? Does it scale from the wrong point? Are opacity, transform, and color in sync?
- **Step it frame by frame** in Chrome's Animations panel to see timing drift between coordinated properties.
- **Test on a real device** for drawers and swipes. Connect a phone, open the dev server by IP address, and use Safari's remote devtools.
- **Look again tomorrow.** You'll notice what you missed today.

---

> "All those unseen details combine to produce something that's just stunning, like a thousand barely audible voices all singing in tune." (Paul Graham)
