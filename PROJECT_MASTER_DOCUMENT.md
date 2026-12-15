# Project Master Document — College Facility Management System

**Document purpose:** This is the single reference for the project's goals, agreed requirements, initial technical direction, boundaries and development work. It is intended to be reusable in future ChatGPT conversations so the project does not need to be explained from the beginning each time.

**Current document status:** Baseline requirements captured. Some policy details remain open and must be decided before the affected module is implemented.

---

## 1. Project overview

The college needs a central website through which approved college personnel can request and manage the use of physical spaces such as computer laboratories, a seminar hall and an auditorium. The wider college community should be able to see confirmed event schedules and relevant facility information without automatically receiving permission to book.

The system is more than a room calendar. It combines facility booking, approvals, event visibility, facility administration, room handover/overstay alerts, watchlists, notifications, and a location-based Lost & Found catalogue. It also includes an interactive 2.5D view so a person can inspect a facility before deciding whether to request it.

The platform is for **one college**, not a public multi-college SaaS product. Each initial facility's visual model and information will be prepared specifically for this college.

## 2. Main objectives

1. Replace informal/manual facility requests with a traceable booking process.
2. Make confirmed room usage and timings visible to the college community.
3. Give authorized staff a clear way to request facilities and track decisions.
4. Allow multiple individually identified overseers to review requests, with accountability for each action.
5. Reduce scheduling conflicts and help manage late room handovers.
6. Notify interested users when a watched time slot becomes available.
7. Maintain accurate information about facility capacity, equipment and maintenance.
8. Provide a college-wide Lost & Found catalogue organized by the facility where an item was found.
9. Let users inspect each facility through a lightweight, rotatable isometric 2.5D model.
10. Deliver the work in small, testable stages, with Vercel as the first deployment target.

## 3. Initial facility inventory

The first release starts with four facility records:

| Initial record | Meaning | Details still to be collected |
|---|---|---|
| Computer Lab 01 | First computer laboratory | Capacity, equipment counts, layout, sharing policy, photographs/model |
| Computer Lab 02 | Second computer laboratory | Capacity, equipment counts, layout, sharing policy, photographs/model |
| Seminar Hall | Seminar/presentation space | Capacity, equipment counts, layout, sharing policy, photographs/model |
| Auditorium (AVT) | AVT means Auditorium | Capacity, equipment counts, layout, sharing policy, photographs/model |

These four are the **initial facilities, not a permanent limit**. An authorized overseer should later be able to add a facility through the website without a code change.

The system should store facility information such as capacity; AC and fan availability/counts; TV, projector, display and audio equipment; computers and laptops; chairs, tables and other relevant furniture; descriptions; photographs; dimensions/layout information; and facility-specific booking rules. The actual values have not yet been supplied and must not be invented.

## 4. Days and time rules

- Standard booking days are Monday through Saturday.
- Sunday is not available for normal bookings.
- The calendar must show exact start and end times.
- Booking intervals and the minimum/maximum booking length are not yet defined.
- The system must handle back-to-back bookings and the time needed to clear or prepare a room. A buffer policy is not yet defined.
- The college's timezone must be set explicitly during configuration. Do not rely on the browser's timezone for authoritative booking comparisons.

## 5. Users, roles and account provisioning

### 5.1 User groups already identified

- Department heads.
- Club activity heads.
- Event coordinators.
- Teachers.
- Session managers.
- Overseers.
- General students / college community members who can view public information.

### 5.2 Booking access versus viewing access

Booking authority is restricted to designated users. Public schedule visibility is broader: everyone should be able to see confirmed booking information, facility and timing, subject to the college's privacy rules. Viewing a confirmed event does not grant the ability to create, edit, approve or cancel that booking.

### 5.3 Administrator-created accounts

The confirmed account-provisioning decision is that an administrator creates and assigns individual user accounts. Public self-registration is not part of the current agreed model. The administrator's exact relationship to the operational Overseer role is still to be defined. The system must not assume that a single shared account is used by multiple overseers.

### 5.4 Multiple overseers and accountability

There may be three, four or more overseers. "Overseer" is a role; each person assigned that role has an individual account and a personal activity record. The overseer management area should provide tabs or filters for each person so the college can inspect which requests that person approved, rejected or otherwise handled.

Every decision record should identify:
- The request and requesting user.
- The individual overseer who performed the action.
- The action (approve, reject, request changes, cancel/override, as later defined).
- The timestamp.
- A reason or note when required by policy.
- Previous and resulting booking states.

Whether all overseers can manage every facility or are assigned facility-specific responsibility remains open.

## 6. Booking types and lifecycle

The user described three distinct visible situations:

| State/type | Meaning |
|---|---|
| Pending request | A user formally requested the facility; the decision is awaiting review. |
| Tentative / planned event | An event is expected or being planned, but is not finally confirmed. It should be visible as a possible use of the space. |
| Confirmed booking | An authorized overseer accepted the request; it is an official reservation. |

The system must not make tentative and pending mean the same thing. A tentative event may be entered as a planning notice, whereas a pending request is a formal request awaiting a decision.

Open policy question: whether a tentative event merely appears as a warning, blocks the slot, soft-holds the slot for a limited time, or is treated differently by facility. This must be decided before implementing conflict validation.

A booking request is expected to identify the facility, date, start/end times, event/activity, responsible organizer and expected attendance. The exact mandatory fields, supporting documents and approval reasons still need confirmation.

Booking lifecycle should support request submission, review, approval/rejection, cancellation, schedule visibility and audit history. Modification/rescheduling rules, cancellation deadlines and no-show rules have not yet been specified.

## 7. Facility-specific sharing and capacity rules

A single universal "one booking per room" rule is incorrect for this project. The college has said that some areas may support more than one activity at a time while others may be exclusive.

The facility should have a configurable booking policy, such as:

1. **Exclusive use:** only one activity at a time (a likely possibility for a computer lab, but the final rule must be confirmed by the college).
2. **Shared use:** multiple activities may operate at the same time, subject to the room's physical arrangement and college rules.
3. **Capacity-limited shared use:** more than one event is allowed, but combined expected attendance must not exceed the facility's safe capacity.

The Seminar Hall and Auditorium may be candidates for shared use, but the precise zoning, simultaneous-event rules, capacity allocation, noise/compatibility rules and equipment allocation are not yet defined. In particular, the example of two people using the auditorium at once must be translated into a clear policy: two separate zones, separate events in the same space, or another arrangement.

A request should be checked against other confirmed uses, relevant tentative holds (once defined), facility closures, capacity and any equipment/resource conflicts. Database-level transaction safety is required so two simultaneous requests cannot both secure the same exclusive slot due to a race condition.

## 8. Shared schedule and public information

The college community should be able to see confirmed reservations and their timing. The shared timetable should identify the facility, date, time range and an approved public event label. It should not expose private contact details, personal phone numbers, internal notes or unnecessary information about the requester.

Pending requests may be visible to overseers and relevant coordinators. Whether pending requests are displayed publicly is not agreed. Tentative events should have an obvious visual label so people do not mistake them for approved reservations.

## 9. Cancellation and watchlists

Users should be able to add a facility and a date/time (or a defined range) to a watchlist. If a confirmed reservation is cancelled and the watched slot becomes genuinely available, the interested user should receive an alert.

The alert allows the person to consider moving an activity earlier (prepone) or later (postpone), or to submit a new request. The alert must **not** silently change an existing booking or reserve the newly available time for the watcher. The watcher still follows the normal approval process.

Availability should be recalculated using facility sharing rules. On a shared facility, cancellation of one activity does not necessarily make the entire facility free. Watchlist matching should be specific enough to avoid unrelated alerts. Rules for alert expiry, duplicate alerts and ordering users when multiple people watch the same slot remain open.

## 10. Overstay, occupancy and room handover

Example: Group A has the room from 3:00–4:00 PM; Group B has a confirmed reservation from 4:00–5:00 PM. If the first booking has not been cleared at 4:00 PM, the next booking holder and the overseer should be notified so they can make arrangements.

The system needs to distinguish:
- Scheduled booking interval.
- Actual arrival/check-in.
- Scheduled end.
- Actual departure/check-out.
- Room cleared and ready for the next use.

Important technical limitation: a booking record alone cannot prove that people are physically still in a room. The application can detect that a booking has passed its end time, but actual occupancy must come from a human check-out/check-clear action or an agreed future sensor/device integration. The initial approach should not assume cameras or sensors.

The exact grace period, escalation sequence, who confirms the room is clear, and whether coordinators or only overseers can update occupancy remain open.

## 11. Notifications

The system should notify the relevant coordinators and overseer when a new request arrives and notify the requester when a decision is made. Additional event triggers include:

- Booking accepted or rejected.
- Booking cancelled.
- A watched facility/time slot becoming available.
- An upcoming booking or approaching end time, if enabled.
- A previous booking passing its scheduled end while a next booking is waiting.
- Facility maintenance/closure affecting an existing or watched booking.
- Booking change or reschedule.

Potential channels are in-website notifications, email and browser push. The user asked for automatic notifications, but the final channel mix, provider, templates, opt-in controls and delivery retry rules are not yet chosen. Role-aware targeting is required: do not send every facility's events to every user.

A notification history should be retained for important actions, and delivery failure should not change the underlying booking decision.

## 12. Facility management and maintenance

An authorized overseer should be able to:
- Add a facility and edit its name, description and profile.
- Enter and update capacity and equipment inventories.
- Add photographs and the facility's prepared 2.5D model.
- Configure exclusive/shared/capacity-limited booking rules.
- Mark a facility or defined part of it unavailable for cleaning, maintenance or another reason.
- Set the closure's start/end date and time and reason.
- Reopen the facility after work is complete.
- Review booking history and identify existing reservations affected by closure.

A maintenance closure must prevent incompatible new bookings and bring affected confirmed reservations to the overseer's attention. The system should not silently delete or ignore those reservations.

## 13. Lost & Found

Lost & Found is a separate public-facing section connected to the facility directory. Each found-item record should be associated with the facility where it was found.

Expected record information:
- Item name/title and description.
- Photograph(s), where available.
- Facility / area where it was found.
- Date found.
- Current status (for example, unclaimed, claim pending, returned).
- Authorized staff member who recorded/updated it.
- Claim/return history and date.

Students and staff should be able to browse and search the catalogue, including filtering by facility. Only authorized personnel should publish or edit records. A claim must be verified before the item is marked returned; private claimant details should not be public.

The exact ownership-verification process, storage period and disposal policy remain open.

## 14. 2.5D facility visualization

The preferred visual style is a fixed-angle isometric 2.5D view. Users should be able to rotate horizontally around the room to inspect other sides and zoom in/out. Clickable objects or areas can reveal details such as equipment, seating or capacity where the data is verified.

The models will be composed individually for the college during development. The project does **not** need a public 3D floor-plan editor or general-purpose room-design tool. The design team will prepare the four initial room models and revise them when the college provides accurate layout information.

Open-source GitHub assets/repositories may be used for reusable furniture, computer, projector, screen, chair, table, fan and similar models. Each model's licence must be checked individually; a repository being open source does not mean every asset inside has identical usage rights.

Performance is a core requirement:
- Load a model only when the relevant facility view is opened, not all models on every page.
- Prefer optimized, compressed assets and sensible polygon/texture budgets.
- Avoid unnecessarily large textures and excessive scene objects.
- Provide a lightweight 2D photo/layout fallback if 3D cannot load or is disabled.
- Test on ordinary student laptops and phones, not only a powerful development machine.
- Keep booking/calendar operations usable even if the 2.5D module is slow or unavailable.

A specific renderer/model format and asset repository have not yet been selected. Candidate technologies may be evaluated later; this document does not lock in a 3D framework.

## 15. Overseer dashboard and visual direction

The supplied reference screenshot is stored at `docs/reference/overseer-dashboard-reference.png`.

The user likes the reference's dark dashboard feel, sidebar, compact information cards, central visual representation of rooms, and the ability to click a room to inspect its details. The college dashboard should adapt these ideas without copying the reference product's complete layout or unrelated modules.

Expected dashboard concepts include:
- Summary cards for availability, utilization, bookings and issues where real data exists.
- Central clickable facility map/overview.
- A room/facility detail panel with profile, capacity, equipment, current/next bookings and available actions.
- Navigation for bookings, schedule, facilities, notifications, maintenance, Lost & Found and overseer management.
- Individual overseer tabs/filters and their approval/rejection history.

Metrics must be calculated from real records. Do not show invented utilization, attendance or booking statistics.

## 16. Initial technology and deployment decisions

These decisions are confirmed:

| Area | Decision |
|---|---|
| Frontend | React + Vite, using TypeScript |
| Initial database | Local PostgreSQL for development and testing |
| Backend | Server-side API endpoints; the starter uses Vercel Functions as the Vercel-aligned direction |
| Supabase | Deferred to a later stage; not an initial dependency |
| Account provisioning | Administrator creates and assigns individual accounts |
| Initial deployment | Vercel preview deployment |
| Project delivery | Downloadable ZIP repository |
| Patch workflow | Small feature patches, local testing and review before the next module |

### 16.1 Local database versus Vercel

A PostgreSQL instance bound to the developer's localhost is reachable by local processes only. A Vercel-hosted function cannot connect to a database that exists only on the developer's computer. Therefore:

- The local React/API development environment can use local PostgreSQL.
- The initial Vercel preview may demonstrate the frontend shell without live database-backed features.
- Before testing database-backed functionality on Vercel, choose a remotely reachable PostgreSQL host and configure its connection securely.
- This later hosted database decision is open. Supabase is not assumed.

The project starter uses a root `api/` folder for Vercel Functions and a server-only PostgreSQL helper. This follows Vercel's documented pattern for adding functions to a Vite application. Local API testing uses the Vercel CLI (`vercel dev` / `npm run dev:vercel`).

### 16.2 Database and backend separation

React in the browser must never connect directly to PostgreSQL. The browser calls a server-side API. Database credentials stay in server environment variables and must not use a `VITE_` prefix. Use parameterized SQL, transaction boundaries for booking decisions and a low-privilege database account.

## 17. Security and privacy objectives

Security is mandatory because overseers can make official booking decisions and change facility availability.

The full security baseline is in `SECURITY.md`. At a minimum:
- HTTPS/TLS for every deployed page and API call.
- Individual authenticated accounts; no shared overseer login.
- Role/permission checks on the server for every protected action.
- Password hashing with a modern password-hashing algorithm; never plaintext or reversible password storage.
- Secure, HTTP-only, SameSite cookies if cookie-based sessions are chosen; CSRF protection appropriate to the selected session design.
- Strict validation, parameterized SQL and safe output handling.
- Rate limiting and brute-force protection for authentication and sensitive endpoints.
- Least-privilege PostgreSQL roles and restricted credentials.
- Audit logs for approvals, rejections, account/role changes and facility changes.
- Secret management outside source control and frontend bundles.
- Database and backup encryption appropriate to the hosting provider.
- Backups, restore testing and an incident/revocation process.
- Optional/strongly considered multi-factor authentication for overseers.

The project is not allowed to treat hidden UI buttons as an access-control system. The API and database must enforce permissions even when a user calls an endpoint directly.

## 18. Development and testing principles

- Build one major module at a time.
- Keep the initial starter lightweight; avoid introducing a large UI/3D stack before it is needed.
- Write down a module's expected behaviour and acceptance checks before patching it.
- Test role boundaries, time overlaps, back-to-back bookings, concurrent requests, cancellations and maintenance conflicts.
- Test responsive layouts on mobile and desktop.
- Test 2.5D performance separately from the calendar and booking flows.
- Run type-check and production build after each patch.
- Use database migrations for schema changes and keep a migration history.
- Keep generated data separate from real college data.
- Never run experimental migrations against the real college database.

## 19. Patch-based collaboration workflow

The owner plans to develop with ChatGPT by applying patches and testing them locally. Each feature task should:

1. Read this document, the relevant feature requirements and current checklist.
2. Inspect the current repository state and relevant source files.
3. State the intended change and files affected before producing a patch.
4. Prefer focused patches over wholesale file replacement.
5. Include or update tests where feasible.
6. Give exact commands to apply/run/check the patch.
7. Wait for the owner to report test results before assuming success.
8. Update the changelog and checklist only after the change is verified.

ChatGPT must not claim a feature is complete merely because a patch was generated. Completion means it was applied and the defined checks passed.

## 20. Outstanding decisions

These are genuine open questions, not hidden assumptions:

1. Exact college name, branding, logo and domain.
2. Whether public schedule viewing needs login or is open to anyone with the link.
3. Exact admin-to-overseer hierarchy and who can create/disable overseer accounts.
4. Whether overseers are global or assigned to individual facilities.
5. Whether all overseers can approve every request and how simultaneous review is handled.
6. Required booking form fields, supporting documents and event categories.
7. Whether tentative events block, soft-hold or simply warn about a slot.
8. Exact shared-use model for Seminar Hall and Auditorium (AVT), including separate zones and capacity allocation.
9. Actual capacity, equipment counts, dimensions and layout of each facility.
10. Slot interval, maximum duration, buffer/cleaning time and booking lead-time rules.
11. Cancellation, modification, no-show and rescheduling rules.
12. Overstay grace period and who records actual room clearance.
13. Notification channels (in-app, email, browser push), provider and delivery preferences.
14. Whether users may watch a whole date range or only exact time slots; alert expiry and prioritization.
15. Lost-item claim verification, retention and disposal policy.
16. Whether overseers require mandatory MFA and the college's password/session policy.
17. Local PostgreSQL version/setup standard and future remotely hosted PostgreSQL provider for Vercel database testing.
18. Final 2.5D renderer, model format, asset repositories and per-asset licences.
19. Whether photos, dimensions and equipment information are maintained by overseers or another designated facilities team.

## 21. Initial repository boundary

The initial ZIP includes a React + Vite + TypeScript shell, the four named facility seed records, navigation placeholders, a Vercel API database health endpoint, a PostgreSQL connection helper and project documentation. It deliberately does not implement authentication, booking, notifications, facility administration, Lost & Found or 2.5D rendering.

The dashboard must visibly communicate that it is a foundation and not a live booking system. No invented capacity, equipment or booking statistics should appear.

## 22. Related project documents

- `REQUIREMENTS.md` — feature-by-feature behaviour.
- `SECURITY.md` — security safeguards and review checklist.
- `TECHNICAL_DECISIONS.md` — confirmed choices and technical constraints.
- `DEVELOPMENT_CHECKLIST.md` — grouped delivery checklist.
- `PATCH_WORKFLOW.md` — collaboration process.
- `CHANGELOG.md` — verified change history.
