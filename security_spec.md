# Insight Pakistan Security Specification

## 1. Data Invariants
1. Every document in `/users/{userId}` and its subcollections (`/quizAttempts`, `/speeches`, `/debateArgs`, `/bookmarks`, `/customArticles`, `/goals`, `/activities`) belongs strictly to `userId == request.auth.uid`.
2. Unauthenticated or unverified-email users cannot read or write any Firestore document.
3. No subcollection document can be created without a valid parent `/users/{userId}` document (`exists(...)` Master Gate).
4. Document IDs (`userId`, `attemptId`, `speechId`, `argId`, `bookmarkId`, `articleId`, `goalId`, `activityId`) must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
5. All string fields enforce explicit `minLength`/`maxLength` bounds; bounded arrays (`completedChallenges`, `vocabMastered`) enforce `size() <= 100`.
6. Immutable ownership (`uid`) and `createdAt` fields cannot be mutated on `update`; `createdAt` and `updatedAt` must equal `request.time`.
7. Shadow fields (extra undeclared keys) are rejected on both `create` (`hasAll` + `hasOnly`) and `update` (`affectedKeys().hasOnly(...)`).
8. List queries on subcollections evaluate `resource.data.uid == request.auth.uid` directly without `get()` or `exists()` lookups.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Read**: Read `/users/userA` with `auth == null`.
2. **Cross-User Profile Read (PII Leak)**: Read `/users/userA` authenticated as `userB`.
3. **Unverified Email Write**: Create `/users/userA` with `email_verified: false`.
4. **UID Spoofing on Create**: Create `/users/userA/speeches/s1` with `uid: "userB"` while signed in as `userA`.
5. **Shadow Field Injection**: Create `/users/userA` with extra field `isAdmin: true`.
6. **ID Poisoning**: Create `/users/userA/speeches/bad/../../id` or 200-char ID.
7. **Timestamp Forgery**: Create `/users/userA/quizAttempts/q1` with client-supplied past `createdAt`.
8. **Immutable Field Mutation**: Update `/users/userA/speeches/s1` attempting to change `uid` or `createdAt`.
9. **Value Poisoning**: Update `/users/userA` setting `displayName` to a 5,000-character string or `theme: "neon"`.
10. **Unbounded Array Exhaustion**: Update `/users/userA` with `vocabMastered` having 250 items.
11. **Orphan Subcollection Write**: Create `/users/userA/goals/g1` before `/users/userA` exists.
12. **Blanket Collection Scrape**: List `/users/userA/quizAttempts` as `userB`.
