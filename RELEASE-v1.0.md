# RE:UP SNAPS! v1.0 — Penang Edition

Release date: 2 December 2026 (MYT).
Event: 12–13 December 2026.

## Scope
Promote v0.27 to v1.0 by changing the version label only. Approved artwork, layout, photo processing and analytics are unchanged. Permanent visitor URL: https://ikhwanc1p4n.github.io/reup-snap/.

## QA evidence
- JavaScript syntax passed; 864/864 automated geometry cases passed across six slots.
- Organizer reported all seven physical QA areas passed, including all three layouts, original artwork, Polaroid halo check, reset, analytics and iPhone save/share.
- Organizer reported five of five iPhone save/share checks passed, including cancel and fallback.
- Test analytics visit/start independently observed in Sheet; completed sessions reported by organizer.
- Default FILL approved; FIT, zoom and reposition remain available; no irreversible or user-uncontrollable cropping.

## Known limitations
Extended device stress testing, independent orientation/EXIF verification, landscape editor testing, analytics delivery reliability, fabricated analytics events and CSV export remain incompletely verified. Save/share metrics count actions, not verified social posts. No guarantee of complete analytics delivery. Photos are processed locally in the inspected app source.

## Freeze
No features, artwork or UI changes until after the event. Critical bug fixes only with explicit organizer approval, narrow diff and regression testing. This is an operational freeze, not enforced branch protection.

## Rollback
Last physically approved candidate commit: 5a1fb15d8468a40e01bfac6e2d12bc189f310341.
Stable app commit: 2ca4148a58a07d21dbacc3ca6b158b1b5ac9b739.
Revert the version promotion or restore the known-good candidate through a reviewed commit if required. Do not force-push.

Deployment verification: pending at release documentation time.
