For teams; a learner working alone can delete this file.

# Content and structure

Written by: Eric, with Kobe (task 2) and Emiel (task 1)

What content VITALIS holds and how it is organised. Everyone who adds a page or a field reads this document so the site keeps one consistent structure. It aligns with `docs/brief.md` (D1), `docs/requirements.md` (D2: R1–R14), and our team concept (`VITALIS – Fitness, Wellness & Recovery`).

The collection our transactional task saves into is configured in `src/course-check.config.ts`: `collection: 'bookings'`, `nameField: 'name'`.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Group classes (`clinics`): name, summary, category (including Relaxation), duration in minutes, intensity, target audience, drop-in price / membership inclusion | What group classes exist, which ones help me relax, and does a class suit me before I book? | `docs/brief.md`, `VITALIS_Concept.pdf`, and R5/R6 in `docs/requirements.md` (6 classes added in `/admin`) | Content model and data (in `/admin`) | Home, Group classes (`/clinics`), class detail (`/clinics/<slug>`) | written |
| Bookable class sessions (`timeSlots`): day, start time (Brussels time), total places, places left | When does the class run, and is there still a place left? | Club timetable (12 Jan 2027 test slots added in `/admin`), R1/R2 in `docs/requirements.md` | Content model and data (in `/admin`) | Group classes (`/clinics`), class detail (`/clinics/<slug>`) | written |
| Class bookings (`bookings`): time slot, user name, e-mail address, optional note | Is my place saved, and how many people are coming to this class? | Booking form live (made-up test data only), R1–R4/R13 | Transactional task & front-desk editors (in `/admin`) | Class detail (`/clinics/<slug>`), Confirmation (`/clinics/<slug>/booked`), `/admin` | written |
| Trainers (`trainers`): name, specialties, short biography, photo, classes taught | Who teaches each class, and what other classes does this trainer teach? | Fictional club roster (4 trainers added in `/admin`), R6/R7 | Content model and data (in `/admin`) | Trainers (`/trainers`), class detail (`/clinics/<slug>`) | written |
| Fitness & wellness facilities (`facilities`): name, area (fitness / wellness / studio), description, photo | What machines, saunas, pools, or studios does VITALIS offer? | `VITALIS_Concept.pdf` (5 facilities added in `/admin`) | Design and accessibility (in `/admin`) | Facilities (`/facilities`) | written |
| Wellness treatments (`treatments`): name, category (massage, facial, body, ritual), duration in minutes, price, description | What massages and recovery treatments are available on site? | `VITALIS_Concept.pdf` (4 treatments added in `/admin`, informational only in v1) | Informational task (in `/admin`) | Facilities (`/facilities`) | written |
| Memberships (`memberships`): name (Basic, Premium, All-in), monthly price, whether group classes are included, summary | What does each membership include, and which ones cover group classes? | `VITALIS_Concept.pdf`, R6, `SiteFacts` pricing rule (3 tiers added in `/admin`) | Content model and data (in `/admin`) | Memberships (`/memberships`), class detail (`/clinics/<slug>`) | written |
| Club contact details & location (`SiteFacts` global): full street address, e-mail address, pricing rule, map pin | Where is VITALIS so I can type the address into my GPS, and how do I reach them? | `docs/brief.md` (`Kortrijksesteenweg 100, 9000 Gent`), R8 | Releases and repository (in `/admin`) | Contact (`/contact`), Footer | written |
| Privacy notice (`pages`: `privacy`): what data bookings store, why, who sees it, how long it is kept | What happens to my name and e-mail address when I book? | `src/seed/seed.ts` and R13 | Research and testing (in `/admin`) | Privacy (`/privacy`) | written |
| About story & photo credits (`pages`: `about`) | Who runs VITALIS, and where do the photos come from? | `src/seed/seed.ts` and `src/seed/images/SOURCES.md` | Design and accessibility (in `/admin`) | About (`/about`) | written |

## Content model

This model defines **six topic collections** (`activities`, `trainers`, `treatments`, `facilities`, `memberships`, `bookings`), plus `timeSlots` for bookable sessions (`users`, `members`, `media`, `pages`, and `throttle` are system collections and do not count toward the topic minimum).

> **Current implementation status:** All six VITALIS topic collections (`clinics` for group classes, `trainers`, `treatments`, `facilities`, `memberships`, `bookings`) plus `timeSlots` are **implemented and migrated in PR #4 (`4d97b20`)** and populated with 34 sample records in `/admin` (27 Dec 2026). We kept the `clinics` slug (displayed as **Group classes**) so the existing booking routes, `src/course-check.config.ts`, and Playwright tests stay green.

| Collection | Its fields |
| --- | --- |
| `activities` *(currently starter slug `clinics`)* | `name` (text, required), `slug` (text, unique, index), `category` (select: `relaxation`, `cardio`, `strength`, `dance`, required), `durationMinutes` (number, positive integer, required), `intensity` (select: `low`, `medium`, `high`, required), `audience` (text, e.g. "Beginners and all levels", required), `priceDropIn` (number, min 0, required), `summary` (textarea, required), `day` (select), `startTime` (text, 24h), `endTime` (text, 24h), `photo` (upload → `media`), `trainers` (relationship → `trainers`, `hasMany: true`), `facility` (relationship → `facilities`), `memberships` (relationship → `memberships`, `hasMany: true`), `timeSlots` (join ← `timeSlots.activity` / `clinic`) |
| `timeSlots` | `activity` / `clinic` (relationship → `activities` / `clinics`, required), `startsAt` (date, UTC stored, displayed in Europe/Brussels time, required), `places` (number, integer ≥ 1, required), `label` (virtual text for `/admin`), `bookings` (join ← `bookings.timeSlot`, editors-only read) |
| `bookings` *(transactional)* | `timeSlot` (relationship → `timeSlots`, required), `name` (text, required — configured as `nameField` in `src/course-check.config.ts`), `email` (email, required), `note` (textarea, optional), `member` (relationship → `members`, hidden while members area is off), `requestId` (text, unique, read-only idempotency key) |
| `trainers` | `name` (text, required), `slug` (text, unique, index), `specialties` (text, required), `bio` (textarea, required), `photo` (upload → `media`), `activities` (join ← `activities.trainers`) |
| `treatments` | `name` (text, required), `slug` (text, unique, index), `category` (select: `massage`, `facial`, `body`, `ritual`, required), `durationMinutes` (number, positive integer, required), `price` (number, min 0, required), `description` (textarea, required), `photo` (upload → `media`) |
| `facilities` | `name` (text, required), `slug` (text, unique, index), `area` (select: `fitness`, `wellness`, `studio`, required), `description` (textarea, required), `photo` (upload → `media`) |
| `memberships` | `name` (text, required — Basic, Premium, All-in), `slug` (text, unique, index), `monthlyPrice` (number, min 0, required), `includesGroupClasses` (checkbox, required), `summary` (textarea, required), `activities` (join ← `activities.memberships`) |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| `activities` and `timeSlots` | One-to-many: each group class has many bookable time slots; each time slot belongs to exactly one class (stored on `timeSlots.activity` / `clinic`, reverse `join` on `activities`). |
| `timeSlots` and `bookings` | One-to-many: each time slot has many bookings (up to `places`); each booking is for exactly one time slot (stored on `bookings.timeSlot`, editors-only reverse `join` on `timeSlots`). |
| `facilities` and `activities` | One-to-many: each studio/room facility hosts many group classes; each class takes place in one studio (`activities.facility`). |
| `activities` and `trainers` | Many-to-many: a trainer teaches multiple group classes, and a group class can be taught by multiple trainers (stored on `activities.trainers` with `hasMany: true`, reverse `join` on `trainers.activities`). |
| `activities` and `memberships` | Many-to-many: a membership includes multiple group classes, and a class can be included in multiple memberships (`activities.memberships` with `hasMany: true`, reverse `join` on `memberships.activities`). |

- **Our many-to-many:** `trainers` and `activities` (group classes) — shown from both sides: each **Group class** detail page (`/clinics/<slug>`) lists every trainer who teaches it with links to their profiles, and each **Trainer** detail page (`/trainers/<slug>`) lists every group class that trainer teaches with links back to each class (fulfilling R7).
- **Our drawing:** ![Our content model](content-model.svg)

## Sitemap

VITALIS has **exactly 9 main pages** (within the 6–9 page limit). Fitness, Wellness, and Treatments are merged into one **Facilities** page (`/facilities`), while `About` (`/about`) and `Trainer detail` (`/trainers/<slug>`) each count as their own page.

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Introduces VITALIS ("Train. Recover. Recharge."), highlights group classes and wellness, and links directly to booking and relaxation classes | Group classes, Facilities, Trainers, Memberships, About, Contact |
| Group classes | `/clinics` | Lists all group classes with the **Relaxation** category filter (Task 2), duration, intensity, and places left | Each group class detail page (`/clinics/<slug>`) |
| Group class detail & booking | `/clinics/<slug>` | Shows full class details (description, duration, intensity, audience, price/memberships, trainers) and the booking form with available time slots (Task 1) | Confirmation page (`/clinics/<slug>/booked`), Trainer detail pages (`/trainers/<slug>`), Memberships |
| Facilities | `/facilities` | Combines Fitness (strength & cardio), Wellness (saunas, pool, jacuzzi), and Treatments (massages & rituals; informational only in v1) | Group classes, Memberships, Contact |
| Trainers | `/trainers` | Lists all trainers with photos and specialties | Trainer detail pages (`/trainers/<slug>`) |
| Trainer detail | `/trainers/<slug>` | Shows one trainer's biography, specialties, and every group class that trainer teaches (reverse side of the many-to-many relation, R7) | Each group class detail page (`/clinics/<slug>`), Trainers |
| Memberships | `/memberships` | Compares Basic, Premium, and All-in formulas and shows which memberships include group classes | Group classes, Contact |
| About | `/about` | Tells the story of VITALIS and credits the images used on the site | Contact, Group classes |
| Contact | `/contact` | Shows the full copyable club address (`Kortrijksesteenweg 100, 9000 Gent`), e-mail address, and map (R8) | Home, About |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/clinics/<slug>/booked` — shows the saved class, day, time, and made-up data notice |
| The privacy page | `/privacy` — explains what booking data is stored, why, who can see it, and how long it is kept |
| The not-found page | Any address that does not exist (Next.js `not-found.tsx`) — explains the page was not found and links back to Home and Group classes |

## Navigation labels

- **The words in our main menu:** Target menu matching the final sitemap: `Home`, `Group classes`, `Facilities`, `Trainers`, `Memberships`, `About`, `Contact` (currently live on the site: `Home`, `Group classes`, `About`, `Contact`, with `Facilities`, `Trainers`, and `Memberships` added once those pages are built).
- **Why users will understand these words:** They match the vocabulary in `VITALIS_Concept.pdf` and `docs/brief.md`. Users immediately recognise **"Group classes"** as the bookable timetable, **"Facilities"** groups fitness machines, wellness zones, and treatments under one clear item to keep the menu compact and stay within 9 pages, and **"Contact"** is where gym visitors expect the address and map.

## Each user task, step by step

**Task 1:** Book a place in a group class on a chosen day and time (transactional, R1–R4, R10–R13)

1. On the **Home** page (`/`), the user selects **Group classes** in the main menu.
2. The **Group classes** page (`/clinics`) lists the available classes with their schedule, summary, and how many places are left. The user opens a class that still has places left (for example, a yoga class) by clicking its card or **Book a time slot**.
3. The class detail page (`/clinics/<slug>`) shows the description, duration, intensity, target audience, trainers, available time slots with remaining places, and the booking form.
4. The user selects a time slot that still has places left, fills in **Your name** and **Your e-mail address** (made-up test details, plus an optional note), and clicks **Book this slot**.
5. If any required field is empty, the e-mail address is invalid, or the slot is full, the booking is not saved, an inline message explains what to fix, and the user's typed values stay in the form (R2, R3).
6. **Outcome:** When valid and space is available, the user lands on the confirmation page (`/clinics/<slug>/booked`) showing the class name, day, time, and the notice: *"Your booking is saved. This is a practice project: use made-up details; no one will contact you."* The booking is stored in `/admin` under **Bookings** (R1, R4).

**Task 2:** Find the group classes that help you relax (informational, R5–R7, R10–R11)

1. On the **Home** page (`/`), the user chooses **Group classes** in the menu.
2. The **Group classes** page (`/clinics`) shows every group class. The user chooses the filter **Relaxation**.
3. The list now shows only the relaxing classes, such as Yoga and Pilates, each with its duration in minutes and its intensity. Classes such as HIIT and Spinning are hidden.
4. The user opens one of these classes by clicking its name. The class page shows what the class is, its duration, its intensity, who it is meant for, its drop-in price or the memberships that include it, and the trainers who teach it.
5. The user clicks a trainer's name. The trainer's page lists every class that trainer teaches, with a link back to each class.
6. Back on **Group classes**, the user chooses **All classes**: every group class is shown again.

**Outcome:** the user knows which classes are relaxing, how long and how intense each one is, and who teaches it.