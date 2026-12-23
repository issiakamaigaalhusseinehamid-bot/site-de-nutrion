# Security Specification — Nutrition & Bien-Être

## 1. Data Invariants
1. **Default-Deny Catch-All**: Every undefined collection/document denies read and write.
2. **PII Isolation**: `appointments` and `contactMessages` contain personal data (`email`, `phone`, `fullName`, `message`). Public visitors may ONLY `create` a validated record with an initial status (`pending` or `new`) and server timestamp (`request.time`). Only verified `isAdmin()` users may `get`, `list`, `update`, or `delete` them.
3. **Public Content Integrity**: `articles`, `services`, and `testimonials` expose only published/active items publicly (`resource.data.published == true` or `resource.data.active == true`). Only `isAdmin()` can create, edit, publish/unpublish, or delete them.
4. **Role & Email Spoofing Defense**: `isAdmin()` checks either existence of `/admins/{uid}` OR `request.auth.token.email == 'issiakamaigaalhusseinehamid@gmail.com' && request.auth.token.email_verified == true`. Never trusts unverified emails or client claims. The `/admins` collection is never writable via client SDK.
5. **Temporal Integrity**: `createdAt` and `updatedAt` MUST equal `request.time` on creation; `createdAt` is immutable on update, and `updatedAt == request.time`.
6. **Path & Field Bounds**: All document IDs satisfy `isValidId(id)` (`^[a-zA-Z0-9_-]+$`, `size() <= 128`). All strings have explicit `.size()` min/max bounds matching `firebase-blueprint.json`. All arrays (`objectives`) are strictly bounded (`<= 6`) and type-checked.
7. **Strict Key Allowlists**: Every `create` uses `hasAll([...]) && hasOnly([...])` to block shadow fields. Every `update` validates through `isValid[Entity]()` AND restricts mutable fields with `diff(existing()).affectedKeys().hasOnly(...)`.
8. **Terminal State Protection**: `appointments` cancelled or completed cannot be altered except by `isAdmin()` override.

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. **PII Scrape**: Unauthenticated `list` on `/appointments` or `/contactMessages`.
2. **Unverified Email Spoof**: Auth user with `email: 'issiakamaigaalhusseinehamid@gmail.com'` and `email_verified: false` attempting `delete` on `/articles/art-1`.
3. **Self-Privilege Escalation**: Authenticated non-admin attempting `setDoc` on `/admins/{uid}`.
4. **Shadow Field Injection**: Public `create` on `/appointments/rdv-1` adding `"isConfirmedByAdmin": true`.
5. **Status Forgery on Create**: Public `create` on `/appointments/rdv-2` setting `"status": "confirmed"` instead of `"pending"`.
6. **Client Timestamp Forgery**: Public `create` on `/contactMessages/msg-1` with past client timestamp instead of `request.time`.
7. **ID Poisoning**: Creating `/articles/invalid id with spaces and $$$` or ID > 128 chars.
8. **Value Poisoning**: Public `create` on `/contactMessages/msg-2` with 50,000-character `message` string.
9. **Draft Article Exfiltration**: Unauthenticated `get` or `list` on `/articles` where `published == false`.
10. **Array Overflow**: Admin `create` on `/services/svc-1` with `objectives` containing 25 items.
11. **Immutable Field Tampering**: Admin `update` on `/articles/art-1` modifying `createdAt` or `createdBy`.
12. **Public Settings Tampering**: Unauthenticated or non-admin `update` on `/siteSettings/general`.
