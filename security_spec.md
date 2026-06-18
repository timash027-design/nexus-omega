# Nexus Omega Security Specification

## Data Invariants
1. Documents in `users/{userId}` can only be accessed and modified by the owner.
2. Documents in `nexus_states/{userId}` can only be accessed and modified by the owner.
3. All write operations must include valid timestamps (`updatedAt`).
4. System-wide ledger entries in `v10_5_*` and `v11_*` collections are currently open for federated updates but should be restricted to authenticated nodes.

## The Dirty Dozen Payloads (Rejection Targets)

1. **Identity Spoofing**: Attempt to write to `users/target-uid` while authenticated as `victim-uid`.
2. **Path Poisoning**: Attempt to use `../poison/doc` as a document ID.
3. **State Corruption**: Attempt to write a `NexusState` with a 1MB string in `last_evolution`.
4. **Unauthorized Global Access**: Attempt to read `nexus_states/global_core` without being signed in.
5. **PII Leakage**: Attempt to list all documents in `users` collection.
6. **Orphaned Write**: Attempt to create a `Message` in a `Session` that doesn't exist.
7. **Timestamp Fraud**: Attempt to set `updatedAt` to a future date instead of `serverTimestamp()`.
8. **Field Injection**: Attempt to add `isAdmin: true` to a user profile.
9. **Resource Exhaustion**: Send an array with 10,000 items in `sessionHistory`.
10. **Cross-User Session Read**: Attempt to read `sessions/{victimSession}` without permission.
11. **Outcome Manipulation**: Attempt to change the `roi` of a `MissionRoiProof` after completion.
12. **Anonymous Write**: Attempt to write to any collection without an auth token.
