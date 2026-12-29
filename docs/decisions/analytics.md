# Decision: analytics

Written by: Emiel

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do?

## The question

- **The question:** Do we measure which pages and classes are visited, and with which tool?
- **The need or requirement behind it:** R9: VITALIS can see which pages and classes are visited most, to plan more of the popular ones. We also want to see whether the Relaxation filter is used (Task 2).

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | Nothing is collected about users. The bookings in `/admin` already show which classes are booked. | No money. But we cannot see which classes people look at and do not book, so R9 is not met. |
| Vercel Web Analytics | Page views for each address, so for each class, without cookies from other companies. The code is already in our site. | Free up to 50,000 events a month on our Hobby plan. We see only the last month, and only page views. |
| Matomo | More reports, and we decide how long the data is kept when we host it ourselves. | Matomo Cloud is a paid plan after a free trial. The free version needs a server of our own that someone keeps up to date. |

## The decision

- **We chose:** Vercel Web Analytics.
- **What we installed, and where its settings are:** Not installed yet. The package `@vercel/analytics` and its code are in the site (`src/app/(site)/layout.tsx` and `src/lib/analytics.ts`), but they are switched off. Two switches turn it on, both in the owner's Vercel project: the setting `NEXT_PUBLIC_ANALYTICS` with the value `vercel` for Production, followed by a new deployment, and **Enable** on the Analytics tab.
- **How we checked that it does what we expected:** Not installed yet. On 29 December 2026 the live site loaded no analytics script.
- **Who took part in the decision:** Kobe and Emiel.

## Why

- **Why we chose it:** It needs no second account, because our site already runs on Vercel. Its free plan includes 50,000 events a month, far more than a course project needs. Every class has its own address, so page views alone show which classes are looked at most, which is what R9 asks. The brief allows free plans only, which rules out Matomo Cloud, and our team has no server for the free Matomo.
- **What this evidence cannot tell us:** Why someone leaves a class without booking. Page views count visits, not reasons; for that we must watch users, as in our test report. Users with an ad blocker may not be counted.

## Consequences

- **Its cost in money and in time:** No money. Switching it on takes a few minutes, and reading the numbers a few minutes a month. Above 50,000 events, Vercel stops counting for a while; it does not send a bill on the Hobby plan.
- **Who maintains it:** Releases and repository switches it on and keeps it running. Only Kobe can open the numbers, because the Vercel project is in Kobe's account.
- **What we give up:** On the free plan we see only one month back, and our two own events (`filter_used` and `booking_saved`) are not recorded. The number of bookings is in `/admin`. A filtered list has its own address (`/clinics?category=relaxation`), but Vercel filters the part after the question mark, so once it is on we must check that the filter shows in the numbers.
- **How we could leave the tool later:** Remove the setting `NEXT_PUBLIC_ANALYTICS`, deploy again, and switch Analytics off in Vercel. The site itself does not change. The old numbers stay behind in Vercel.
- **The data it collects about our users, and whether it needs a cookie banner:** For each page view: the time, the page's address, the page the user came from, the country, region and city, and the type of device and browser. Vercel says that it uses no third-party cookies, that it recognises a visit by a code made from the request, and that it throws this code away after 24 hours. So we show no cookie banner; we are not lawyers, so a real club should have this checked. The address of our confirmation page holds a booking number, which may be recorded with the address; it never holds a name or an e-mail address. The Privacy page must name Vercel Web Analytics.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel Web Analytics, pricing and limits | https://vercel.com/docs/analytics/limits-and-pricing | 29 December 2026 |
| Vercel Web Analytics, privacy | https://vercel.com/docs/analytics/privacy-policy | 29 December 2026 |
| Vercel Web Analytics, how to switch it on and check it | https://vercel.com/docs/analytics/quickstart | 29 December 2026 |
| Matomo, pricing | https://matomo.org/pricing/ | 29 December 2026 |

## Review when

We review it when VITALIS wants to compare more than one month, or wants to know how many visits to a class end in a booking, because the free plan cannot answer that.
