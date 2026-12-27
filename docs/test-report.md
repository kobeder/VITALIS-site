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
| 1 | She went straight to Group classes and booked the class without help, in less than two minutes. | The way from the home page to a booking is clear. | We watched one person, who uses websites often. |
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

Retest: planned before the final hand-in, with a second person outside the team, doing the same task.

## The release check

- **Device and browser:** Not run yet: the release check comes before the final hand-in.
- **What we found with the keyboard only, and at phone width:** Not run yet.
- **Our decision:** Not run yet.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Task 2, finding the group classes that help you relax | The relaxation filter is not built yet; users may not find a calm class. We test it before the final hand-in. |
| A screen reader, and booking with the keyboard only | A user who relies on a screen reader or a keyboard may not be able to choose a time slot or hear that a class is full. |
