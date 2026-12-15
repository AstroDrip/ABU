# Functional Requirements

This document turns the project discussion into a feature-oriented reference. Requirements marked **Open** need a college decision before implementation.

## 1. Users and access

- The system shall support department heads, club activity heads, event coordinators, teachers, session managers, overseers and general viewers.
- Booking creation shall be limited to designated authorized users.
- General students/visitors shall be able to view confirmed booking information, subject to the college's privacy decision.
- An administrator shall create and assign individual user accounts; public self-registration is not currently required.
- Multiple people may hold the Overseer role. Each must have a unique account and individual action history.
- All authorization shall be checked by the backend, not only by the React interface.
- **Open:** exact permission matrix, public-view login requirement, overseer assignment scope and administrator/overseer hierarchy.

## 2. Facility directory

Initial records:
1. Computer Lab 01.
2. Computer Lab 02.
3. Seminar Hall.
4. Auditorium (AVT).

Each facility should support a name, type, description, capacity, equipment inventory, photographs, model asset, booking policy, status, calendar and history. Authorized overseers shall be able to add/edit facilities and temporarily close/reopen them.

Equipment examples include AC, fans, TVs, projectors, computers, laptops, microphones, speakers, tables and chairs. Actual counts and facility details must come from the college.

## 3. Calendar and operating days

- Display facility availability by date and time.
- Normal operating days are Monday–Saturday; Sunday is unavailable for booking.
- Show exact start/end times.
- Distinguish pending, tentative and confirmed items visually.
- Confirmed reservations shall be visible to the college community.
- Do not expose private requester details on public schedules.
- **Open:** timezone, slot interval, booking duration, buffer and calendar range.

## 4. Booking requests and approvals

- Authorized users can choose a facility, date, start/end time and submit an event request.
- A request remains pending until an authorized overseer decides it.
- An overseer can approve or reject and the decision is recorded against that individual's account.
- The requester is notified of the result.
- Confirmed reservations appear on the shared calendar.
- The system shall prevent conflicting requests according to that facility's policy.
- **Open:** mandatory form fields, approval delegation, rejection reason, editing/cancellation limits and no-show rules.

## 5. Tentative / planned events

- Authorized users or designated coordinators should be able to publish an event that may use a facility before final confirmation.
- Tentative events must be visually distinguished from pending requests and confirmed bookings.
- **Open:** who may create tentative events, whether they expire, and whether they block or soft-hold availability.

## 6. Shared and exclusive facility use

Each facility shall have an explicit concurrency policy:
- Exclusive: one activity at a time.
- Shared: multiple activities can take place at once.
- Capacity-limited shared: concurrent events are allowed within an overall capacity limit.

The initial computer labs may be exclusive, but the college must confirm. Seminar Hall and Auditorium (AVT) may allow shared activities, but zones, equipment sharing, compatibility and capacity allocation need definition. Database transactions must prevent race-condition double booking.

## 7. Cancellation, availability and watchlists

- A user may watch a particular facility and date/time.
- When a confirmed booking is cancelled, the system recalculates whether the watched slot is actually available.
- Relevant watchers are notified when it becomes available.
- The watcher can consider moving an activity earlier or later or submit a new request.
- The notification must not automatically move or reserve another booking.
- Shared-space rules and other remaining events must be taken into account.
- **Open:** watch range options, expiry, duplicate suppression and alert ordering.

## 8. Occupancy, overstay and handover

- The system compares the scheduled end time against the configured current time.
- If a previous booking passes its end and another confirmed booking is due, notify the next booking holder and overseer.
- Support recording check-in, check-out and room-cleared/ready state when that workflow is defined.
- A booking timer alone cannot verify physical occupancy.
- **Open:** manual check-out flow, grace period, escalation and who may mark a room clear.

## 9. Notifications

Triggers include new request, approval, rejection, cancellation, watched-slot availability, maintenance impact, booking reminders and overstay/next-booking warnings. The system should maintain an in-app notification history. Email and browser push are candidates; channels and provider are not yet selected. Target notifications by role and relevance.

## 10. Maintenance

- Overseers can close a facility for a time range and enter a reason (for example cleaning or maintenance).
- Closed time shall not accept conflicting new reservations.
- Existing affected bookings shall be surfaced for human resolution.
- The facility can be reopened after work is complete.

## 11. Lost & Found

- Provide a Lost & Found section with catalogue filters by facility.
- Records should support image, item name, description, found-at facility, date found and status.
- Authorized users publish and update records.
- Track claimant verification and return status without exposing private claimant details publicly.
- **Open:** verification, retention and disposal policy.

## 12. 2.5D visualization

- Use a prepared isometric model for each facility.
- Provide horizontal rotation and zoom.
- Allow inspection of room layout and selected equipment/areas.
- Do not build a general-purpose floor-plan editor.
- Evaluate suitable open-source object/model repositories and check each asset's licence.
- Load models on demand and optimize assets so the visualization does not slow the rest of the site.
- Provide a static fallback for devices that cannot render the model.
- **Open:** renderer, model format, exact interaction set and asset selection.

## 13. Overseer dashboard

- Adapt the supplied reference's dark layout, sidebar, summary cards and clickable facility panels.
- Show a central facility overview and a detail panel when a facility is selected.
- Include individual overseer filters/tabs and per-person approval/rejection records.
- Use real, calculated data only; no fabricated utilization/attendance statistics.

## 14. Quality attributes

- Responsive layout for desktop, tablet and mobile.
- Fast initial load; 2.5D assets must be loaded separately/on demand.
- Secure transport, authentication and server-side authorization.
- Accurate time-zone handling and transaction-safe booking validation.
- Auditable administrative actions.
- Database backup and restoration capability.
- Testable modules delivered incrementally.
