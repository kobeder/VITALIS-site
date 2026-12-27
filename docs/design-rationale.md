# Design rationale

Written by: Maxim Cornelis (design and accessibility), with AI assistance; the relaxation filter states by Kobe (informational task); booking details to be confirmed with Emiel.

## Sketches

![VITALIS wireframe showing home, class list and booking on phone and laptop](vitalis-wireframes.svg)

- These are design sketches, not screenshots of a completed website. The first draft puts the main action beside the introduction on laptop. On a phone the same action stays near the top, then the service sections and class information stack in one column. The booking keeps the class facts and available times before the personal details. A filter stays visible rather than being hidden in a menu.
- Compared with the starter, the home uses a dedicated introduction, a three-service overview and a separate booking section; the header changes from a repair-themed mark to a VITALIS wordmark.

## Palette and type

All values are defined once in `src/app/(site)/globals.css`. The state tokens reuse these colours rather than introducing new hex values.

| Colour (its name and value) | What it is used for |
| --- | --- |
| ink `#20382E` | Primary text, headings and primary controls |
| ink-soft `#465B50` | Secondary text, labels |
| canvas `#F9F7F1` | Main page and control background |
| line `#A9B6AA` | Decorative dividers and cards |
| link `#285940` | Underlined text links and primary hover |
| focus `#285940` | Keyboard focus ring |
| blue-tint `#E5EDE5` | Secondary surfaces, info and footer |
| mint `#9BB7A1` | Brand accent and success marker |
| mint-tint `#DCE9DB` | Active navigation and success chip |
| mint-wash `#EDF3EA` | Hero and selected slot |
| purple `#A9B1C3` | Secondary decorative accent |
| purple-tint `#E1E5EF` | Info chip |
| purple-wash `#F1F3F8` | Alternate page surface |
| coral `#C08371` | Warm decorative accent / error marker |
| coral-tint `#F2DED6` | Error chip |
| coral-wash `#FAEEE9` | Error message surface |
| yellow `#D0B574` | Warning marker |
| yellow-tint `#F2E6C7` | Warning chip |
| yellow-wash `#FAF3E2` | Warning surface |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| ink (#20382E) | canvas (#F9F7F1) | 11.76:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | canvas (#F9F7F1) | 6.82:1 | WCAG relative luminance calculation |
| link (#285940) | canvas (#F9F7F1) | 7.56:1 | WCAG relative luminance calculation |
| ink (#20382E) | blue-tint (#E5EDE5) | 10.55:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | blue-tint (#E5EDE5) | 6.12:1 | WCAG relative luminance calculation |
| link (#285940) | blue-tint (#E5EDE5) | 6.78:1 | WCAG relative luminance calculation |
| ink (#20382E) | mint-tint (#DCE9DB) | 10.03:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | mint-tint (#DCE9DB) | 5.82:1 | WCAG relative luminance calculation |
| link (#285940) | mint-tint (#DCE9DB) | 6.45:1 | WCAG relative luminance calculation |
| ink (#20382E) | mint-wash (#EDF3EA) | 11.17:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | mint-wash (#EDF3EA) | 6.48:1 | WCAG relative luminance calculation |
| link (#285940) | mint-wash (#EDF3EA) | 7.18:1 | WCAG relative luminance calculation |
| ink (#20382E) | purple-tint (#E1E5EF) | 9.99:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | purple-tint (#E1E5EF) | 5.80:1 | WCAG relative luminance calculation |
| link (#285940) | purple-tint (#E1E5EF) | 6.42:1 | WCAG relative luminance calculation |
| ink (#20382E) | purple-wash (#F1F3F8) | 11.35:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | purple-wash (#F1F3F8) | 6.58:1 | WCAG relative luminance calculation |
| link (#285940) | purple-wash (#F1F3F8) | 7.29:1 | WCAG relative luminance calculation |
| ink (#20382E) | coral-tint (#F2DED6) | 9.72:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | coral-tint (#F2DED6) | 5.64:1 | WCAG relative luminance calculation |
| link (#285940) | coral-tint (#F2DED6) | 6.25:1 | WCAG relative luminance calculation |
| ink (#20382E) | coral-wash (#FAEEE9) | 11.08:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | coral-wash (#FAEEE9) | 6.43:1 | WCAG relative luminance calculation |
| link (#285940) | coral-wash (#FAEEE9) | 7.12:1 | WCAG relative luminance calculation |
| ink (#20382E) | yellow-tint (#F2E6C7) | 10.15:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | yellow-tint (#F2E6C7) | 5.89:1 | WCAG relative luminance calculation |
| link (#285940) | yellow-tint (#F2E6C7) | 6.52:1 | WCAG relative luminance calculation |
| ink (#20382E) | yellow-wash (#FAF3E2) | 11.39:1 | WCAG relative luminance calculation |
| ink-soft (#465B50) | yellow-wash (#FAF3E2) | 6.61:1 | WCAG relative luminance calculation |
| link (#285940) | yellow-wash (#FAF3E2) | 7.32:1 | WCAG relative luminance calculation |
| canvas (#F9F7F1) | ink (#20382E) | 11.76:1 | WCAG relative luminance calculation |
| canvas (#F9F7F1) | link (#285940) | 7.56:1 | WCAG relative luminance calculation |

The ratios were calculated from the exact CSS sRGB hex values using the WCAG linearisation and (Llighter + 0.05)/(Ldarker + 0.05) formula; they are code-level measurements, not a Lighthouse or browser audit. Normal text must reach 4.5:1; large text 3:1. The focus ring uses the same dark green as links, with an offset of 3 px. Decorative borders do not carry the meaning of controls.

- **Our fonts and sizes:** Georgia (serif) for headings, Hanken Grotesk (sans serif) for body text, system fallbacks. Body 17 px, small labels 14 px, headings 24–72 px using responsive clamps. Heading weight 700 and control labels are bold. 
- **Why these colours and fonts fit our users:** The cream and muted natural green create a calm wellness identity, while dark text remains legible for someone browsing at a gym or on a phone. Serif headings separate the editorial sections from practical, sans-serif booking fields. The user interviews in D1 show that both laptop and phone use matter.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | Wrapped navigation, intro and primary link first; service overview and booking panel in one column. | Intro and visual side by side, three service columns and a booking panel beside membership information. |
| Group classes | Single readable column, with clear linked class names and large action targets. The relaxation filter should stay visible when implemented. | A list of readable cards; the filter should be visible before the results. |
| Class detail / booking | Class title, facts and explanation precede the booking controls, one time option per row on narrow devices. | Main description and booking form alongside the facts; two time options per row where space permits. |
| About and Contact | Reading column, labels wrap above long values; navigation remains visible. | Wider reading column with contact labels next to the values. |

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visual hierarchy and proximity | A single prominent class action, with related services grouped and distinct from the booking section. | Home page. |
| Fitts's Law | Primary controls use a minimum 44–48 px height; slot labels occupy the whole card. Button text can wrap rather than causing horizontal scrolling. | Header navigation, class list, booking form. |
| Signifiers | The selected menu item has an underline, background and aria-current; ordinary links are underlined and buttons are visually distinct. | Header, cards and throughout the site. |
| Visibility of system status | Availability is written in words; the existing submit button announces that a request is saving. | Class detail and booking form. |
| Error prevention and recovery | Full slots are disabled with a text label, errors use visible messages and focus moves to the error summary; the same request ID makes retries safe. | Existing booking form (keep this logic as Emiel completes the task). |

## Forms and feedback

**Form:** Group class booking on a class detail page. The current starter implementation has the following states from code inspection. The live site currently has no bookable classes, so an end-to-end test remains necessary.

| State | What the user sees |
| --- | --- |
| Empty | Choose a time, name and e-mail are required; the current template also shows an optional note. Agree with Emiel whether the note is removed to meet R13. |
| Pending | “Saving your booking…”; submission is disabled and a screen-reader status announces the same. |
| Invalid | A summary and individual field errors say what to correct; the form returns typed values. |
| Full | A full slot is disabled and says Full; a slot that fills while the user is typing returns a refusal rather than pretending the booking is saved. |
| Failed | A failed send says Not saved; a lost connection says Not confirmed and explains that retrying will not create two bookings. |
| Repeated | The same request ID prevents another booking from being created if the request is repeated. |
| Saved | The server opens an honest booking confirmation; verify that class, day and time are included when the task is ready (R1). |

**Form:** Relaxation filter on Group classes (informational task, written by Kobe).

| State | What the user sees |
| --- | --- |
| Empty | Above the list, two choices: **All classes** (selected at first) and **Relaxation**. Every group class is shown. Nothing is required. |
| Pending | The filter is a link: the browser loads the filtered page, as with any link. Nothing is saved, so there is no "saving" message. |
| Invalid | Not possible to choose a wrong value on the page. An unknown value typed in the address (for example `?category=xyz`) shows all classes, with **All classes** selected. |
| Full | Not applicable: the filter does not book anything, so nothing can be full. |
| Failed | If the page cannot load, the browser shows its own error, and the user can reload. If no class is marked as relaxing, the page says: "No relaxing classes right now. Show all classes." with a link back. |
| Repeated | Choosing **Relaxation** twice shows the same list. Nothing is saved or sent twice. |
| Saved | Not applicable: nothing is saved. The feedback is the list itself: **Relaxation** is marked as selected, and only the relaxing classes are shown. The address keeps the filter, so the user can share or bookmark it. |

The filter is planned, not built yet. Kobe tests these states once it is built, and updates this table.

## What makes it our own

- **What differs from the starter:** A forest-and-cream identity with muted accents, serif display typography, softer card corners instead of thick coloured offsets, a VITALIS wordmark, service overview, and a class-focused home with a clear primary action. Legacy cycling text is excluded from the home fallback. The generated studio image is intended to replace cycling imagery when uploaded by a CMS editor.
- **What we kept from the starter, and why it fits our users:** Semantic headings, real links and buttons, visible keyboard focus, skip link, wrapping navigation, labels and native radio buttons. The booking code stays with the transactional task owner. These choices support the phone and laptop users described in D1.
- **Verification before merge:** See the dated preview results below. Complete the remaining checks after the real example classes and filter exist.

## Preview verification — 26 December 2026

Preview: [VITALIS design branch](https://vitalis-site-git-maxim-vitalis-design-accessibility-acme-53d1.vercel.app/). AI-assisted browser checks of the preview (before this documentation-only commit).

| Check | Observed result |
| --- | --- |
| Home at 390 px | Viewport 390 px, document width 390 px; navigation wraps and services stack vertically. No horizontal scrolling. |
| Home at 1100 px | Viewport 1100 px, document width 1100 px; service columns, hero and booking information fit. |
| R11, 360 px | Home and Group classes both measured 360 px document width at 360 px viewport. |
| Group classes at 1100 px | Document width equals viewport width (1100 px). |
| Headings | Home has an H1 followed by two main H2 sections; service titles are H3s under Find your balance. |
| Keyboard focus (partial R10) | Tab moved to the VITALIS logo, Home, then Group classes; each had a solid 3 px outline. Complete keyboard-only booking/filter flows remain untested. |
| Class navigation | Explore group classes opened the Group classes page. It honestly says bookings are not open yet. |
| Contrast (R12, code-level) | Calculations recorded above; no claim of a complete automated accessibility audit. |
| Images and forms | The home currently uses a text-only hero fallback. The class list still shows an old bicycle repair image with descriptive alt text. The new fitness image requires CMS editor coordination. No booking form or filter was available for an end-to-end check. |

Screenshots of the home preview at the two requested widths, showing the visible focus ring on Group classes:

- [Both actual screenshots in PR #6](https://github.com/kobeder/VITALIS-site/pull/6#issue-7294880200) (390 px and 1100 px).

Outstanding team checks after the preview: Emiel and Kobe need to make the transactional and informational tasks available; then test both tasks with only the keyboard, check every form label and state and document actual outcomes with Jaro in D6. No booking or production data was changed.

## Production verification — 27 December 2026

[PR #6](https://github.com/kobeder/VITALIS-site/pull/6) was merged into main (commit `4d9517d`). GitHub reports a successful Vercel deployment for that commit. The team's [registered live site](https://vitalis-site-teal.vercel.app/) displays the new VITALIS home, navigation and team-code footer.

AI-assisted checks in Chrome on the registered production site:

| Check | Result |
| --- | --- |
| Home and Group classes, responsive widths | At 360, 390 and 1100 px the document's scroll width equalled the client width (345, 375 and 1085 px respectively, accounting for the vertical scrollbar). Neither page needed sideways scrolling. The home class links were 55 and 48 px high. |
| Heading hierarchy | Home has one H1, section H2s and nested service H3s; Group classes has one H1. |
| Keyboard focus (partial R10) | Tab reached the skip link, VITALIS wordmark, four navigation links and both Home class links; all eight had a solid 3 px dark-green outline. Enter on View group classes opened the class list. |
| Availability and labels | The class list says Not open yet. Neither page has a booking form or relaxation filter, so their full keyboard-only flows, visible labels, errors and confirmation remain untested. |
| Imagery and content | Group classes still shows the legacy bicycle-tools photograph with descriptive alt text. Home, About and Contact now have VITALIS copy (updated in /admin on 27 December 2026). Privacy still describes an optional booking note. CMS editor login is needed to replace the legacy image. |
| Contrast (partial R12) | The existing CSS-token ratios above remain the design evidence; the real booking page and filter states still require checks when available. |

**Release follow-up:** Coordinate the image and old page copy with the CMS editor (Kobe/Eric), and the booking and filter with Emiel/Kobe. When real example classes, time slots and filtering are available, repeat R10–R12 for both tasks; Jaro can record the actual usability-test findings and the retest in D6. This is a partial design/accessibility verification, not a completed release check or a human usability test. No production data was created or changed during testing.