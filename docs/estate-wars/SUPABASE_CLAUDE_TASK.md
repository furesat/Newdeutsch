# Claude task: apply the Estate Wars multiplayer migration

Repository: furesat/Newdeutsch. Branch: feat/estate-wars-multiplayer-bot-ai.
Migration: `supabase/migrations/20261026235744_estate_multiplayer_bots.sql`.

Only handle the database. Codex handles application code, tests and merge. Furkan explicitly assigned the live database migration to Claude on 2026-10-27.

Verify the actual project using ESTATE_SUPABASE_URL, falling back to VITE_SUPABASE_URL. The GitHub Supabase integration references `lgdwdovhjdjloswrydvv`; confirm it against the environment before applying. The currently connected Supabase tool account only listed `meinhotel` (`kfyollhoxqgdbseptnjg`); do not modify that project unless the actual Estate Wars environment proves it is the target. The Estate Wars project returned permission denied to Codex's connected SQL tool.

Inspect the existing public estate_games, estate_players, estate_game_events, estate_game_commands, estate_server_keys tables and estate_join / estate_rotate_invite / estate_check_secret functions. Never print server secrets, token values or key hashes. Do not blindly reinstall 0006 if the base schema is missing.

Read and apply the migration through the proper migration mechanism. It only replaces the two lobby RPC functions, preserving signatures, server-secret checks, RLS and grants. It permits shared invitations until the configured human seats fill, retains single-use behavior on old two-player games, rejects bot seat token insertion and orders CAS/version checks correctly for simultaneous joins. Bot memory/scheduling remains in the existing CAS snapshot JSON; there is no new bot table.

Do not delete games/players, disable RLS, grant direct client table access or rotate existing keys. Validate function definitions, RLS/grants and secret guard. Run security advisors; report relevant new findings. Use staging or a transaction with rollback for synthetic SQL fixtures, leaving no fake production records. Once application code deploys, verify four-human joining through the API if available.

Return: verified project reference, migration name/version and applied status, verification results, remaining access/deployment blockers. If the correct project is inaccessible, stop without changing another project.
