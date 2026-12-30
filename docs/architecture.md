# FindIt architecture

## High-level flow
React + Tailwind client → Express REST API → MongoDB Atlas.

Cloudinary will store item images. JWT-protected routes will handle private actions such as creating reports and submitting claims.

## Main domains
- Identity: users, password hashes, JWT sessions, role checks.
- Reports: lost/found item records, search, filters, and status.
- Claims: private ownership proof and reviewer decisions.
- Matching: compare report type, category, keywords, date, and general location.
- Notifications: updates for claim decisions and item status.
- Administration: moderation and aggregate platform metrics.

## Privacy boundaries
- Never return password hashes from API responses.
- Keep ownership proof private and exclude it from ordinary item responses.
- Do not publish private phone numbers or exact residential addresses.
- Validate and limit uploaded image types and sizes.
- Check that a user owns a report before allowing edits or deletion.
