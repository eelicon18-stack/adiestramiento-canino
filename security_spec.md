# Firebase Security Rules Specification & Audit

## Data Invariants
1. All documents stored under `/users/{userId}/...` belong strictly to `{userId}`.
2. Read and write operations to `/users/{userId}/...` require `request.auth.uid == userId`.
3. Unauthenticated requests are rejected for all collections.
4. Input validation mandates string size checks and string format checks on all document creations and updates.

## The Dirty Dozen Test Payloads
1. Unauthenticated write attempt to `/users/user1/plans/plan1` -> EXPECT PERMISSION_DENIED
2. Authenticated user `user2` reading `/users/user1/plans/plan1` -> EXPECT PERMISSION_DENIED
3. Authenticated user `user1` attempting to spoof `userId` field to `user2` on create -> EXPECT PERMISSION_DENIED
4. Payload with extra ghost/shadow fields on profile update -> EXPECT PERMISSION_DENIED
5. Payload exceeding string size limits (e.g. 500KB dog name) -> EXPECT PERMISSION_DENIED
6. Malformed document ID with injection characters -> EXPECT PERMISSION_DENIED
7. Unauthenticated list query on `/users/user1/journal` -> EXPECT PERMISSION_DENIED
8. Unverified email user write attempt when email verification is required -> EXPECT PERMISSION_DENIED
9. Deleting document owned by another user -> EXPECT PERMISSION_DENIED
10. Modifying immutable `createdAt` timestamp field during update -> EXPECT PERMISSION_DENIED
11. Blanket read request across all user collections -> EXPECT PERMISSION_DENIED
12. Attempting to bypass security rules by writing system fields -> EXPECT PERMISSION_DENIED
