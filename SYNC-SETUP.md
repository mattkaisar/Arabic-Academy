# Arabic Academy V1.1 — synchronization setup

The app remains offline-first and uses the same existing GitHub Pages address.
The verified Supabase project URL and its **browser-public publishable key**
are prefilled in the app. No administrative key, private password, personal
learning backup, or authentication token belongs in the repository.

## One-time setup on your Supabase Free project

1. Open the project's SQL Editor and paste and run the complete
   `sync-schema.sql`. It is transactional, repeatable, and never deletes
   existing learning records. The final result should show six true values.
   If the editor reports an error, stop and share the error, not any secrets.
2. In the project's Authentication settings, ensure the Email sign-in
   provider is enabled. Under Authentication > Users, create your own learning
   account with a strong unique password using Add user / Create new user,
   confirming the email as appropriate. The learning account is separate from
   your Supabase dashboard login. Do not share its password.
3. Disable public user sign-ups in Authentication settings if this is only
   for personal use. No public registration UI is included in the academy.
   The RLS policy isolates records for each authenticated account, even if
   other accounts are later created.
4. On the iPad first, retain the original backup JSON, open the existing app
   at https://mattkaisar.github.io/Arabic-Academy/ and refresh while online.
   Do not clear browser or Home Screen app data. Check the Progress page.
   If the original progress is missing, import the verified backup in Settings
   **before any new study** and verify the restored totals.
5. In Settings > Device synchronization, open the sign-in panel. Use the new
   learning-account email and password. Verify the project URL is prefilled.
   Select Connect & merge and wait for the status to say Synced.
6. Repeat on iPhone and PC with the **same learning account**. An empty local
   profile cannot replace your existing learning records or customized
   preferences. If sync is pending, keep the local backup and report the error.
7. Confirm on all devices that the existing lessons, counts, review schedule
   and study time match. Perform one exercise online on one device, then use
   Sync now on both devices and confirm the increment appears exactly once.
   Perform a different exercise offline, reconnect, and verify the increment
   is reflected once on each device. A device's actual offline experience and
   live database security still need those manual checks.

## Security and costs

The public project URL/publishable key do not grant access on their own.
The `academy_events` table has RLS enabled, no anonymous access, only a
per-user signed-in SELECT policy, and no direct client writes. The protected
submission function uses the caller's authenticated user ID, an account-level
transaction lock, unique event IDs, bounded event validation, and a check
against conflicting duplicate IDs. Never use the service-role or secret key
in a browser or public repo.

Local and simulated tests cover backup migration, concurrent offline edits,
retention of preferences, and idempotent syncing. Old backups without event
provenance cannot distinguish all overlapping offline histories exactly; use
the original verified JSON once, and export the new sync-aware backup later.
Live Supabase and real-device tests require the learning account and
the installed schema. Offline mode does not require Supabase to be available.
Supabase's Free plan has resource limits and may pause inactive projects; no
paid services are necessary and no paid plan has been activated.

See the release archive's V1.1-UPDATE.md for full curriculum and testing notes.
