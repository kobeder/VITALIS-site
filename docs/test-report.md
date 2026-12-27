# Test report

Written by: Jaro

## What was tested, and how

- **Task:** "Book a place in the Morning Yoga class on Monday 11 January. Use a made-up name and e-mail address."
- **Who took part:** a family member (23), who had never seen our site before.
- **Success:** she books a place in the Morning Yoga class on Monday 11 January without help, and sees the confirmation.
- **Version of the site:** the live site, https://vitalis-site-teal.vercel.app
- **Device and browser:** her own phone, with Chrome.
- **Place:** at home.
- **Date of the test:** 27 December 2026

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | She went straight to Group classes and booked the class without help, in less than two minutes. | The way from the home page to a booking is clear. | We watched only one person. |
| 2 | On the Group classes page she had to scroll a long way to reach Morning Yoga, which was the last class in the list. | The list showed the newest class first, not the class that comes first in the week, so the class on Monday was at the bottom. | Whether people looking for another class would scroll as far; the list holds six classes now and will grow. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** Not fixed: nothing to fix, the task worked.
- **What we changed:** Nothing.
- **Pull request:** None.

- **Finding:** 2
- **Fixed or not fixed:** Fixed: a long scroll on a phone slows down our primary task, and the order of the list was not useful to users.
- **What we changed:** The Group classes page now lists the classes by their next time slot, soonest first.
- **Pull request:** #9

Retest: on 27 December 2026 a second person outside the team (a family member, who had never seen the site) did the same task on the live site, on a laptop with Chrome. Morning Yoga was at the top of the list, so he did not need to scroll, and he booked without help in one to two minutes. This retest was on a laptop, not on a phone like the first test.

## The release check

- **Device and browser:** Chrome on a Windows laptop, on the live site, 27 December 2026. For phone width we opened the pages in a frame 360 and 390 pixels wide; this is not a real phone.
- **What we found with the keyboard only, and at phone width:** With the keyboard only, both tasks work. Tab reaches the filters "All classes" and "Relaxation", Enter applies the filter, and the page announces "Showing 2 relaxing classes." On a class page, Tab reaches the time slots, the arrow keys choose a time, and Tab reaches the name, the e-mail address, the note and "Book this slot". Every selected element has a visible outline. When we sent the form with an empty name and the e-mail address "lien@", nothing was saved, the focus moved to the list of errors, each wrong field said what to correct, and what we had typed stayed. The hidden anti-spam field is skipped by Tab. At 360 and 390 pixels no page scrolls sideways, and the filter buttons (47 pixels high), the time slots (82) and "Book this slot" (54) are easy to tap. The links in the top menu are 22 pixels high, a little under the 24 pixels WCAG asks for small targets, but they have space around them.
- **Our decision:** Release. Both user tasks, booking a class and finding a relaxing class, work with the keyboard only and at phone width. Requirements R6 to R9 are not built yet (see the requirements); they do not block the two tasks.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Task 2, finding a relaxing class, with a user outside the team | We checked that the filter works, but nobody outside the team has tried it. A user may not notice the filter or may not know what "Relaxation" holds. |
| Task 1 on a phone after the fix | The retest was on a laptop. On a phone the list is longer, but Morning Yoga now comes first; we have not seen a user book on a phone since the fix. |
| A screen reader | A user who relies on a screen reader may not hear which time slot is chosen or that a class is full. |
| A real phone for the release check | We used a narrow frame in Chrome on a laptop; a real phone may show the keyboard over the form or zoom differently. |
