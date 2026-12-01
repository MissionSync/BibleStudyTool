# Group Space MVP implementation plan

Opened by Fixer for Bot Task Tracker row
[BNJ: Group Space MVP (Teams, invites, synced plan, group prayers)](https://app.notion.com/p/3fd96df5ceb681619ed3cd9accb4c7f5).

This is a plan only. This pull request does not add Group Space product code, and it does not create or change Appwrite collections, permissions, or console settings. Cassidy would need to create any new collections in the Appwrite console before implementation can be completed.

## Why this is a plan instead of an implementation

The current app has no teams, group membership, or invite collections. The Appwrite client lists `notes`, `graph_nodes`, `graph_edges`, `themes`, `prayers`, and `feedback_responses` only (`src/lib/appwrite.ts`). Prayer documents have `userId`, `userName`, `title`, `prayer`, `date`, `isPublic`, and `prayerAnswered`. There is no `groupId`.

A working Group Space MVP needs new collections and document permissions. Creating those in the live project is a console change, which this work is not allowed to make.

There is a related Cassidy-owned row, [BNJ: check Appwrite per-document security; recruit 2–3 groups](https://app.notion.com/p/3fd96df5ceb6814bb617eeefe3ba8b20). Console security review should happen before or with collection setup.

## Proposed product scope

A first useful MVP would let a small group:

1. **Teams.** A signed-in user creates a group (name, optional description). The creator is the owner.
2. **Invites.** The owner (and later, other admins) invites members by email. The invited person joins after signing in, from an invite link or an in-app pending-invites list.
3. **Synced plan.** The group picks one study plan and a current week. Members see the same plan and week, and can mark their own reading complete without overwriting anyone else's personal progress.
4. **Group prayers.** Members can post a prayer to the group. Group prayers are visible to members only, not to a site-wide public feed.

Out of scope for the first pass: billed group plans, shared editing of another member's notes, and migrating existing public prayers into groups.

## Proposed Appwrite collections

These would be created by Cassidy in the console. Suggested IDs and fields:

### `groups`

- `name` (string)
- `description` (string, optional)
- `ownerId` (string, Appwrite user id)
- `planId` (string, for example `nt` or `psalms`)
- `currentWeek` (integer)

Permissions: no public read. Members can read the group document. Only the owner (or an admin role, if added later) can update it.

### `group_members`

- `groupId` (string)
- `userId` (string)
- `userName` (string)
- `role` (string: `owner` or `member`)
- `joinedAt` (datetime)

Permissions: readable by members of that group only. Writes limited to invite acceptance and owner-managed role changes.

### `group_invites`

- `groupId` (string)
- `email` (string)
- `invitedBy` (string)
- `token` (string, unguessable)
- `status` (string: `pending`, `accepted`, `revoked`, `expired`)
- `expiresAt` (datetime)

Permissions: no public list. The invite API can read a single invite by token with a server key, then add a membership for the signed-in user whose email matches.

### Prayers and personal progress

Preferred option, because it avoids rewriting existing prayer documents:

- Add an optional `groupId` attribute on `prayers` in the console. New group prayers set `groupId` and `isPublic: false`. Existing prayers without `groupId` stay as they are. No bulk migration.
- Keep personal study progress in its current local form. Store group plan/week on the `groups` document only. If shared completion tracking is wanted later, add a `group_progress` collection (`groupId`, `userId`, `week`, `completedAt`) rather than changing personal progress data.

If adding an attribute on `prayers` is not acceptable, use a separate `group_prayers` collection instead. That also leaves existing prayers untouched.

## App routes (after console setup)

- `/groups` - list groups the user belongs to, and a create-group form
- `/groups/[groupId]` - members, current plan and week, group prayer list
- `/groups/[groupId]/invite` - owner-only invite form
- `/invites/[token]` - accept invite after login

Navigation would get a Group Space link next to Prayer, visible only when the user is signed in.

## Security notes

- Do not rely on `isPublic` for group isolation. Group prayers should be private documents with member-only permissions.
- Invite tokens must be unguessable and single use.
- Server routes that accept invites should use the existing Appwrite Sites key pattern already used by `/share` and `/api/feedback/invite`. Do not commit a secret.
- Per-document permissions need a careful console pass (the Cassidy-owned security row) before a pilot group uses the feature.

## Suggested implementation order

1. Cassidy reviews this plan and creates the collections and attributes in the Appwrite console, including document permissions. No bot should create those resources.
2. Fixer implements the client models, server invite route, and `/groups` UI against those collections in a later draft PR.
3. Cassidy reviews that PR and invites 2-3 pilot groups only after the permission model is confirmed.

## Dependency on the private-prayers row

The prayers row can change the default for new personal prayers and the form checkbox without any console work. Limiting a public prayer feed to groups should wait until Group Space collections exist. Until then, the public feed should stay limited to prayers the author marked public, and existing documents should not be migrated.
