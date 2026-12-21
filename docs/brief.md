# Project brief

Written by: Jaro

## What the site is for

- **The promise:** VITALIS helps people who want to train and unwind to book a place in a group class that suits them, so that VITALIS knows before each class how many people are coming.
- **Who runs it:** VITALIS Fitness & Wellness, a club with a small team of trainers and front-desk staff.
- **What it offers:** Fitness (strength, cardio and free weights), group classes (yoga, pilates, spinning, zumba, HIIT and body pump), wellness facilities (saunas, steam bath, jacuzzi, pool and a relaxation room), wellness treatments (massages and facial and body treatments) and memberships (Basic, Premium and All-in). Slogan: "Train. Recover. Recharge."
- **Real or made up:** Made up. VITALIS is a fictional club, created for this course.

## Its users

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| A member or a visitor who wants to take part in a group class, for example Lien, a student who wants a yoga class after her exams | Books a place in a group class on a chosen day and time | A saved booking for a class that still had a place, and a confirmation she can trust |
| A visitor who wants to relax rather than work hard, for example Marc, an office worker with a stiff back | Looks for the group classes that help him relax | Knows which classes are calm, when they take place and who teaches them |
| The front-desk staff of VITALIS | Open the bookings of a class | Know how many people are coming, so that they can prepare the room and the mats or bikes |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| Basic-Fit group classes, https://www.basic-fit.com/nl-be/groepslessen | 21 December 2026 | It sorts its classes into a few clear categories, such as "Body & Mind", "Cardio" and "Dance", so a visitor finds a calm class without reading every description. Our relaxation filter follows that idea. |
| Thermae Grimbergen, https://www.thermae.com/nl | 21 December 2026 | It groups its treatments by purpose ("Massage", "Beauty & Health", "Body & Soul") and puts the duration in the name of each treatment, such as "Body Relax Massage (25')". We show the duration of every class next to its name. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| Whether a visitor understands the booking form without help | The first usability test (D6), before hand-in 2 |
| Whether the classes that our five people called relaxing (yoga and pilates) are enough for the "Relaxation" filter, or whether other visitors expect more classes in it | We ask it in the first usability test (D6), and check which classes are opened most in the analytics after the final hand-in |

What we learned from five short conversations (December 2026) with people who go to a gym: 2 of 5 book a class on their phone and 3 on a laptop; 3 of 5 book on the day itself; all 5 once came to a class that was full or too busy; all 5 called yoga or pilates relaxing; all 5 want to know the duration, the price, the intensity and who a class is meant for before they book; none of them chooses a class because of the trainer; all 5 find a new place by typing its address into their GPS.

## The two tasks, ranked

1. **Task 1 (the primary task):** Book a place in a group class on a chosen day and time
   - **Type:** transactional
   - **Outcome:** The booking is saved for a class that still had a place, and the user sees an honest confirmation with the class, the day and the time.
   - **When it fails:** The user does not know whether they have a place and may come for nothing, and VITALIS does not know how many people are coming to each class.
2. **Task 2:** Find the group classes that help you relax
   - **Type:** informational
   - **Outcome:** The user sees only the relaxing classes, and knows for each one what it is, how long it takes, how intense it is and which trainer teaches it.
   - **When it fails:** The user has to read every class to find a calm one, but can still ask at the front desk.

**Why task 1 must work first:** Booking is the only way VITALIS learns how many people come to each class, and a class with too many people cannot go on. A visitor who cannot find a calm class can still read the class list or ask at the desk, but nobody can replace a booking that was not saved.

## Constraints

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- The site has at most nine pages. Only group classes can be booked online. VITALIS has a small team and no budget for paid software.

## Not in this version

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Booking a treatment (massage, facial) or a personal training online | A treatment needs a therapist's agenda and a room, which makes the booking much larger; one bookable kind of activity shows the task well | Group class booking works and is tested, and visitors ask to book treatments online |
| Buying a membership or paying online | The project allows no payments | The site is used after the course and VITALIS wants to take payments online |
| Boxing classes | VITALIS does not offer boxing; 1 of 5 people we asked would prefer it | More visitors ask for it, and VITALIS can find a trainer for it |
| Member accounts and log-in | A booking needs only a name and an e-mail address, and we found no need for accounts yet | Users ask to see or cancel their earlier bookings |
