# Security Specifications: CSS Learning Applet

This document details the security constraints, relational invariants, and threat vectors checked during auditing of the security configuration.

## 1. Core Data Invariants & Zero-Trust Policies

1. **User Profiling Isolation**: Any authenticated learner can register their own profile under `/users/{userId}`, but they are forbidden from reading, writing, or listing other users' profiles to maintain isolation.
2. **Nest-Isolated Progress Tracking**: A learner can write progress entries under `/users/{userId}/progress/{lessonId}`. They are strictly forbidden from modifying or accessing the `/progress` subcollection of *other* users.
3. **Admin Privilege Separation**: Only users with UIDs explicitly declared in `/admins/{userId}` can create, edit, or delete courses (`/courses/{courseId}`) or quizzes (`/quizzes/{courseId}`). 
4. **Self-Assigned Role Blocking**: Users cannot declare themselves as admins or change their role parameters in their profile. Admin lookup is strictly verified through the trusted `/admins` collection.
5. **Score and ID Validity Guards**: All lesson and quiz IDs must match formatting constraints (length ≤ 128 characters, alphanumeric characters only) to block Resource Poisoning. Quiz scores are strictly bounded between `0` and `5`.
6. **Temporal Immutability**: Timestamps like `validatedAt` or `updatedAt` are strictly bound to `request.time` (the server-side timestamp) and block client-forged times.

---

## 2. The "Dirty Dozen" Rogue Payloads

The following operations must return `PERMISSION_DENIED` under all circumstances:

1. **Privilege Escalation (Self-Admin)**: Attacker attempts to write a document under `/admins/attacker_uid` to declare himself an administrator.
2. **Global Admin Read Leak**: Attacker attempts to run a query to list all active admin UIDs under `/admins` to target administrative accounts.
3. **Course Contamination (Student Write)**: A standard student account attempts to call `setDoc` on `/courses/lesson-1` to insert arbitrary HTML or text.
4. **Quiz Tampering**: Student attempts to edit a question's correct answer or delete a quiz in `/quizzes/lesson-1`.
5. **Profile Hijacking**: Authenticated user `student_A` attempts to modify the email or registration data of user `student_B` in `/users/student_B`.
6. **Progress Forgery**: User `student_A` attempts to record or validate a quiz completion for user `student_B` under `/users/student_B/progress/lesson-1`.
7. **Score Over-injection**: User attempts to submit a quiz progress document with a score of `999` (violating boundary limits limit of 5).
8. **Malicious ID Injection (Resource Poisoning)**: User attempts to create a document with a 150-character string containing bad symbols `../../../attacker` as an ID.
9. **No-credential Modification**: An unauthenticated guest tries to submit a learning progress record.
10. **Time Forgery**: User tries to submit a progress document setting `validatedAt` to `2035-12-31T23:59:59Z` (future-forged timestamp instead of `request.time`).
11. **Metadata Invariant Violation**: Student tries to change the immutable `userId` on their own progress record during an update.
12. **Blanket Query Scrape**: User attempts to fetch all progress entries across the entire database without restricting query filters to their own `userId`.

---

## 3. Test Runner Execution (Verified Behavior)

Our test suite (structured in `DRAFT_firestore.rules` and compiled in `firestore.rules`) guarantees that all twelve malicious patterns are completely blocked prior to final deployment on Cloud Run.
