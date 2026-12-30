# Security Specification — Sistem Pakar Bibit Jagung

## 1. Data Invariants
1. Every `/users/{userId}` document can only be read, created, or updated by its matching authenticated owner (`request.auth.uid == userId`) with a verified email.
2. Users cannot list the `/users` collection to prevent PII harvesting.
3. Every `/diagnoses/{diagnosisId}` document must have `ownerId == request.auth.uid`, valid alphanumeric document ID (`<= 128`), bounded strings, `confidenceScore` in `[0, 100]`, bounded `selectedGejala` array (`1..12`, first element string), strictly typed `inputSummary` map keys, and server timestamps (`request.time`).
4. List queries on `/diagnoses` must enforce `resource.data.ownerId == request.auth.uid` on the server rule.
5. Updates on `/diagnoses` may only modify `lahanName`, `notes`, and `updatedAt`; `ownerId`, `createdAt`, `topVarietyId`, `topVarietyName`, `topCategory`, `confidenceScore`, `inputSummary`, and `selectedGejala` are immutable.
6. Unmatched paths are denied by default (`allow read, write: if false`).

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. Unauthenticated `get` on `/users/userA`.
2. User B `get` on `/users/userA` (PII cross-read).
3. User A `list` on `/users` (bulk email scraping).
4. Unverified email user `create` on `/diagnoses/diag1`.
5. Spoofed `ownerId` (`ownerId: "victim"`) on `create` at `/diagnoses/diag2`.
6. Ghost shadow field (`isAdmin: true`) injected on `create` at `/diagnoses/diag3`.
7. Invalid document ID containing spaces or > 128 chars on `create` at `/diagnoses/bad id!!`.
8. Unbounded `lahanName` (> 100 chars) or `notes` (> 500 chars) on `create`.
9. Forged client `createdAt` timestamp (not equal to `request.time`) on `create`.
10. Out-of-range `confidenceScore` (`150` or `-5`) or non-number string on `create`.
11. Unbounded `selectedGejala` array (> 12 elements) or non-string first element (`[123]`).
12. Cross-user `list` on `/diagnoses` without `where('ownerId', '==', uid)`, or mutating `ownerId` / `confidenceScore` during `update`.
