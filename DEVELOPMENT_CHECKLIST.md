# Development Checklist

Use the boxes as the project progresses. Mark a task complete only after the implementation has been applied and checked. The current starter has only the foundation items partially in place.

## 1. Project foundation and Vercel

- [x] Create the React + Vite + TypeScript starter structure.
- [x] Add the first dashboard shell and initial facility directory.
- [x] Add the basic Vercel configuration and starter API route.
- [ ] Install dependencies locally and generate `package-lock.json`.
- [ ] Run type-check and production build on the owner's machine.
- [ ] Deploy the frontend shell to a Vercel Preview environment.

## 2. User accounts, roles and permissions

- [ ] Confirm the administrator and overseer hierarchy.
- [ ] Create individual accounts and admin-controlled account provisioning.
- [ ] Implement the roles: department head, club activity head, event coordinator, teacher, session manager, overseer and viewer.
- [ ] Add server-side permission checks and individual overseer activity records.
- [ ] Test that users cannot access actions outside their role.

## 3. Facilities and equipment

- [ ] Enter verified capacity, dimensions, photographs and equipment for the two labs, seminar hall and auditorium.
- [ ] Build facility profiles and the facility directory.
- [ ] Add overseer controls to create, edit and manage facilities.
- [ ] Add equipment counts and facility-specific booking/sharing policies.
- [ ] Add maintenance and cleaning closures, including handling affected bookings.

## 4. Booking requests and approval

- [ ] Finalize booking form fields, time rules, timezone and approval policy.
- [ ] Build the weekly calendar for Monday–Saturday and block Sunday.
- [ ] Implement request submission, pending status and overseer review.
- [ ] Implement accept/reject, requester feedback and public confirmed schedules.
- [ ] Implement tentative/planned events with their agreed availability effect.
- [ ] Add transaction-safe conflict checks for exclusive and shared facilities.

## 5. Sharing, cancellations, watchlists and overstay

- [ ] Configure exclusive, shared and capacity-limited shared facility rules.
- [ ] Implement cancellation and accurate availability recalculation.
- [ ] Allow users to watch a facility and date/time.
- [ ] Notify watchers when a genuinely available slot opens; do not auto-move bookings.
- [ ] Implement check-in/check-out or room-clear tracking.
- [ ] Notify the next booking holder and overseer when an overstay affects the next booking.

## 6. Notifications

- [ ] Build the in-website notification centre and history.
- [ ] Notify relevant overseers/coordinators about new requests.
- [ ] Notify requesters about approvals and rejections.
- [ ] Add cancellation, watchlist, maintenance and overstay alerts.
- [ ] Select and integrate email and/or browser push delivery.
- [ ] Add delivery-failure handling and role-aware targeting.

## 7. Overseer dashboard and administration

- [ ] Build the interactive facility overview inspired by the supplied reference.
- [ ] Add clickable facility panels with capacity, equipment and booking information.
- [ ] Add real summary metrics for bookings, utilization and active issues.
- [ ] Add individual overseer tabs/filters and approval/rejection history.
- [ ] Add account, facility and audit management views.

## 8. Lost & Found

- [ ] Build facility-based item catalogues.
- [ ] Add item photographs, descriptions, found date and location.
- [ ] Add search and facility filters.
- [ ] Add claim verification, return status and history.
- [ ] Confirm retention and disposal rules.

## 9. 2.5D facility visualization

- [ ] Collect accurate layouts, dimensions and room photographs.
- [ ] Evaluate lightweight rendering options and open-source model repositories.
- [ ] Verify licence and redistribution conditions for every reused asset.
- [ ] Design the four facility models individually.
- [ ] Add fixed-angle isometric presentation, horizontal rotation and zoom.
- [ ] Add selected equipment/area inspection and a static fallback.
- [ ] Test loading time, memory use and performance on ordinary devices.

## 10. Security, testing and release readiness

- [ ] Complete the role/permission matrix and threat review.
- [ ] Implement secure authentication, session handling, rate limiting and required MFA policy.
- [ ] Verify parameterized SQL, validation, transaction safety and protected API routes.
- [ ] Configure secrets, TLS, database roles, backups and restore testing.
- [ ] Test booking overlaps, concurrency, cancellation, tentative events and maintenance conflicts.
- [ ] Test notifications, watchlists and overstay scenarios.
- [ ] Test mobile/desktop responsive behaviour and accessibility.
- [ ] Select a remotely reachable PostgreSQL host before cloud database tests on Vercel.
- [ ] Complete preview testing, security review and production acceptance before launch.
