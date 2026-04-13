# Project Scope
Build a cross-platform mobile app (iOS and Android) that transforms a smartphone into a family-focused device with adaptive experiences for different ages and roles.

Goals
- Provide a safe, simplified experience for children.
- Provide full-access, low-friction experience for parents.
- Automatically present age-appropriate apps and content without manual switching.
- Avoid blocking or confusing users; minimize required interaction.

Key Modes
- Child mode: simplified launcher, restricted apps/content.
- Parent mode: full access and parental controls.
- Age-based profiles: early years / primary / secondary experience variations.

## Purpose
Describe the authentication and authorization flow, screen structure, acceptance criteria, and privacy/security constraints for the initial implementation.

## Audience
Product, design, and engineering teams working on the MVP for the family phone experience.

## Authentication & Authorization Flow (recommended)
1. Authenticate: user unlocks device using device biometric (Face ID) or passcode.
2. Identify role: the system maps the authenticated identity to a profile (Parent, Child, or Guest).
3. Authorize: present the UI and app set corresponding to the identified profile.
4. Parent override: if a parent authenticates but intends to surface child content (for setup or supervision), provide an explicit switch/confirmation so the UI shows child-facing screens while preserving parent audit/controls.
5. Session handling: enforce session timeouts, re-authentication for sensitive actions, and an easy re-lock path.

Notes and edge cases
- Biometric failure fallback: allow a secure PIN or parent passcode.
- Multiple profiles per device: support creating and managing multiple child profiles.
- Remote unlock / emergency recovery: define policy (out-of-scope for MVP unless requested).

## Screens (MVP)
- Lock / Welcome screen (roles detected at unlock).
- Child Home (simplified launcher, curated apps).
- Parent Home (full launcher, settings, monitoring).
- Parental Controls (manage profiles, allowed apps, schedules).
- Age Setup / Onboarding (set age ranges and default experience).
- Profile Management (add/remove child profiles, face enrollment).

## User Stories (examples)
- As a parent, I want to unlock the phone and immediately access all apps so I can use the device normally.
- As a parent, I want the device to present a child-safe launcher when my child uses the phone so they only see appropriate content.
- As a parent, I want to create and configure age-based profiles so content is automatically tailored.
- As a child, I want a simple home screen with only my allowed apps so I don't get confused.

## Acceptance Criteria (testable)
- Unlocking as a parent yields the Parent Home with access to all installed apps.
- Unlocking as a child yields the Child Home limited to the approved app list.
- Enrolling or editing a child profile updates available apps immediately.
- Biometric failure allows PIN fallback and does not expose parent-only apps.
- Parent override requires explicit confirmation and is logged for audit.

## Non-functional Requirements
- Performance: Launcher switches within 500ms of role identification.
- Reliability: Face recognition and PIN failover must work offline.
- Battery: background checks must be efficient and not degrade battery life significantly.

## Privacy & Security
- Biometric templates must remain on-device and use OS-provided secure storage (Keychain / Keystore).
- Sensitive profile data must be encrypted at rest.
- Requests for extra permissions (location, contacts) must be explicit and justified.

## Open Questions
- Should parental activity be logged and viewable in-app or exported? (privacy tradeoffs)
- Do we require remote management of devices (MDM-style) or is local-only management sufficient for MVP?
- What analytics / telemetry (if any) are permitted for improving age-based recommendations?

## Next steps
1. Confirm scope for MVP (which parental controls and profile features to include).
2. Provide design sketches for Child Home and Parent Home.
3. Create initial API/DB model for profiles and allowed-app lists.

If you want, I can commit this rewrite to `instructions.md` and update the todo list. Apply now? 
