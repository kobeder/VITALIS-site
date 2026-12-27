# Hand-over

Written by: Kobe (releases and repository), with Eric (content model and data) and Jaro (research and testing).

Everything the next owner of this site needs. Never write a password, a secret or a connection string in this file.

## Who owns what

- **Live site:** https://vitalis-site-teal.vercel.app
- **Repository:** https://github.com/kobeder/VITALIS-site
- **Admin screen:** https://vitalis-site-teal.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code | The account `kobeder`, which belongs to one team member (Kobe). The other members and the teacher are collaborators. Gap: the repository must be transferred to VITALIS before Kobe leaves the project. |
| Vercel | the live site and its settings | The Vercel team `clinic-kobe` (Hobby plan), owned by the account `kobeder`. Only Kobe can change settings, environment variables and redeploy. Gap: no second person can log in. |
| Neon | the database (connected through Vercel) | The project `vitalis-db`, in the Neon organisation that Vercel created for `clinic-kobe`; only Kobe can open it. Gap: as for Vercel. |
| Vercel Blob | the images | The store `vitalis-blob`, in the same Vercel team `clinic-kobe`. Gap: as for Vercel. |

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content model and data | Every team member with an editor account in `/admin` on the live site | 27 December 2026, when the classes, time slots, trainers, facilities, treatments and memberships were added in `/admin` without help |
| Access | Releases and repository | Kobe, as admin in `/admin`, on GitHub (Settings, Collaborators) and in Vercel | 27 December 2026, when Kobe made an `/admin` account for a teammate on the preview and on the live site |
| Updates | Releases and repository | Every collaborator can open a pull request; Kobe redeploys in Vercel when needed | Never: no security update of the starter's packages has been applied yet |
| Monitoring | Research and testing | Every collaborator sees the CI checks on GitHub; Kobe sees the deployments and Web Analytics in Vercel | 27 December 2026, when the hand-in 2 checks confirmed that a booking is saved on the live site |
| Backup and restore | No role yet | Kobe, in Neon | Never. Gap: no copy of the database has been made or restored; Neon's free plan keeps only a short history |
| Ownership | Releases and repository | Kobe | Never. Gap: every account (GitHub, Vercel, Neon, Blob) belongs to a student, not to VITALIS |

- **Who edits which content in `/admin`:** The content model and data role edits the group classes, time slots, trainers and memberships; the informational task role keeps the treatments up to date; design and accessibility keeps the facilities, the About page and the photo credits; research and testing keeps the Privacy page; front-desk staff only read the bookings of a class.
- **How a new editor gets an account:** The releases and repository role makes it in `/admin` (Users, Create New) on the live site, and sends the password privately. The preview of a pull request has its own database, so an account there is made separately.
- **What needs a developer:** A new field or collection (with its migration, made only by the content-model pair), a new page or menu item, and any change to the booking form or the Relaxation filter.

## Left out, and in which order

1. **Seeing or cancelling your own bookings.** Today a user who cannot come has no way to free their place, so a full class may stay full while places are empty.
2. **Booking a wellness treatment online (massage, facial).** Today users read the treatments on the site but must book them at the front desk.
3. **Buying a membership or paying online.** Not allowed in this project; users still pay at the desk.
4. **Boxing classes.** 1 of the 5 people we asked would prefer them; VITALIS has no trainer for them yet.

- **What does not work yet, or could break:** The full booking and filter flows were tested with the keyboard and at phone width only once, by the team, not by an outside user. The Group classes page still uses the starter's picture until a VITALIS photo is uploaded. Neon's free plan allows only 10 database branches: when previews fail with "Branch limit reached", new pull requests cannot be tested.
- **What to do about it:** Repeat the keyboard and phone-width test with a person who has not seen the site before VITALIS announces it. Upload a VITALIS photo in `/admin`. When the branch limit is reached, Kobe deletes the `preview/…` branches of merged pull requests in Neon (never the main branch).

## How you will know it works

- Bookings per class, read in `/admin` under Bookings every week. With 0 bookings for a class 2 days before it starts, do the booking task yourself on the live site to check that it still works.
- Visits to the relaxing classes (`/clinics?category=relaxation`), read in Vercel Web Analytics every month. With fewer than 10 visits in a month, check that the Relaxation filter is still shown above the list of group classes.
- Failed production deployments, read in Vercel under Deployments after every merge. With 1 failed deployment, read its build log and go back with Revert before anything else is merged.

How to run, change and deploy the site safely:

- On your own computer: `docs/guides/local-setup.md`.
- Only the content-model pair creates migrations. Only the owner of the Vercel and Neon accounts (Kobe) changes settings, redeploys, or resets a preview's database.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request with its preview and its AI note. Its author waits for the starter's checks, reads what they say, and merges it into `main`. Documents go straight to `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its build runs. A revert leaves the database as it is: a migration that has already run stays.