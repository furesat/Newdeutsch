# Cloud Sync

- Offline-first source of truth remains Dexie/IndexedDB.
- Supabase is optional backup/sync; the MVP has no full login/auth flow.
- Device identity uses a random local `device_id`; profile identity uses stable `profile.id`, never the display name.
- New cloud writes use `device_profile_state` with primary key `(device_id, profile_id)` so each local profile has a separate row; normal sync writes only the active profile row to avoid stale inactive-profile overwrites.
- Legacy `device_state` remains readable/writable as a fallback until the new migration is applied.
- Profile learning data includes progress, saved vocabulary, favorites, active course level, and SRS cards. Display/theme/profile metadata stays in global settings.
- Future auth hardening should replace temporary anon policies with `auth.uid()`-scoped policies; never add service-role keys to client code.
