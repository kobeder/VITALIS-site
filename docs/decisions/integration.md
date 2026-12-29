# Decision: a map on the Contact page

Written by: Emiel

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

## The question

- **The question:** Do we show a map of the way to VITALIS on the Contact page, and from which service?
- **The need or requirement behind it:** R8: a user can find where VITALIS is, with its address as text that can be copied and its place on a map. Users need to know where to go before their first class.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration: only the address as text | It works today, and no other company receives anything. All 5 people we asked (December 2026) type an address into their GPS. | Nothing. But a user cannot see on our site where the club is, so R8 is only half met. |
| Only a link to OpenStreetMap | The map is one click away, and nothing is sent until the user clicks. | One line of code. But the user leaves our site to see the place. |
| OpenStreetMap's map on the Contact page | The user sees the club and the streets around it, next to the address, and can zoom. | No money, no account and no key. OpenStreetMap receives data from every user who sees the map, and it does not promise that the map is always available. |
| A confirmation e-mail after a booking (Resend) | The user keeps the class and the time in their mailbox. | An account and a secret key, and names and e-mail addresses that go to another company. It also breaks the promise on our booking form that no one will contact you. |

## The decision

- **We chose:** OpenStreetMap's map on the Contact page, with a link under it that opens the same map on openstreetmap.org.
- **What we installed, and where its settings are:** No package. The map is one `<iframe>` in `src/app/(site)/contact/page.tsx`. Its address holds the settings: `bbox` is the part of the map that is shown, and `marker` is the place of the pin (51.04089, 3.71753: Kortrijksesteenweg 98-100, 9000 Gent).
- **How we checked that it does what we expected:** On 29 December 2026, before the merge, on a copy of the site on a laptop: the map loads, the pin stands on Kortrijksesteenweg near the Citadelpark, and the page does not scroll sideways at 360, 390 and 1100 pixels wide.
- **Who took part in the decision:** Kobe and Emiel.

## Why

- **Why we chose it:** It meets R8 with the least work: OpenStreetMap's own page on sharing a map gives the code to paste and asks for no account or key. It needs no names or e-mail addresses, unlike the confirmation e-mail. And the page still works without it, because the address stays as text above the map.
- **What this evidence cannot tell us:** Whether users will look at the map. The 5 people we asked type the address into their GPS, so the text may help them more than the map. We have not watched anyone use the Contact page.

## Consequences

- **The accounts it needs, and its cost in money and in time:** No account and no money. It took less than an hour to add.
- **Who maintains it:** Releases and repository. When the club moves, the address changes in `/admin` under Site facts, but the pin does not follow: a developer must also change the numbers in the page's file.
- **What we give up:** Directions and opening hours on the map, which some other map services show. We also cannot choose how the map looks.
- **How we could leave the service later:** Delete the `<iframe>` and the link under it in a pull request, and take OpenStreetMap out of the Privacy page. Nothing is stored there that we would lose.
- **The personal data that leaves our site, and whether it needs a cookie banner:** When the map loads, OpenStreetMap receives the user's internet (IP) address, the browser and device type, and the page the user came from. It loads only when the user comes near it on the Contact page. The map's answer holds one technical cookie that lasts an hour and is marked for use on openstreetmap.org itself. We set no cookies for the map, so we show no cookie banner; we are not lawyers, so a real club should have this checked. The Privacy page must name OpenStreetMap.
- **What happens to our site when the service is down:** The map's frame stays empty. The address above it still shows, and the rest of the site, with the booking, does not use the map.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap wiki, sharing and embedding a map | https://wiki.openstreetmap.org/wiki/Export | 29 December 2026 |
| Tile usage policy: free within limits, no guarantee that it is available | https://operations.osmfoundation.org/policies/tiles/ | 29 December 2026 |
| Privacy policy of the OpenStreetMap Foundation | https://osmfoundation.org/wiki/Privacy_Policy | 29 December 2026 |
| Copyright and licence: the credit on the map must stay visible | https://www.openstreetmap.org/copyright | 29 December 2026 |

We did not read Resend's pages, because the promise on our booking form already ruled it out.

## Review when

We review it when VITALIS moves, when the map stops loading on the live site, or when users ask for directions.
