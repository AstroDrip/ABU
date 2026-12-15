# Database migrations

The initial repository deliberately does **not** create the final application schema. The requirements still need a few policy decisions (for example, whether tentative events block a slot and how shared auditorium usage is segmented). Creating tables before those rules are settled would make later patches harder to reason about.

When schema work begins:

1. Add numbered, forward-only SQL migration files in this folder (for example, `0001_create_identity_and_roles.sql`).
2. Record the purpose and any data-impacting change in the migration header.
3. Apply migrations locally against a dedicated development database, never a personal or production database.
4. Test the migration from an empty database and, where relevant, against a copy of the previous schema.
5. Keep a migration-history table and never silently edit a migration that has already been applied in a shared environment.
6. Use a non-superuser application database role. Use a separate owner/migration role for schema changes.

Do not store passwords, connection strings or database dumps in Git.
