# TriangeIce Tech

Technology for a Changing Planet.

A Next.js App Router site for an early-stage climate technology initiative. Public routes share src/app/(public)/layout.tsx. The catalog in src/lib/catalog.ts holds project proposals, focus pages, a GIS tutorial and a dataset. PostgreSQL overrides these defaults by section and slug. Unpublishing a record hides it, including a built-in record. Changing the title preserves the URL.

See [Website handbook](./SITE-ADMIN.md) for dashboard editing, branding, image limits and recovery.

## Development

1. Use Node 24 and run npm ci and npx prisma generate.
2. With no DATABASE_URL, npm run dev serves the initial catalog. For submissions and editing, put DATABASE_URL in an untracked .env file and use the migration procedure below.
3. Run npm run lint and npm run build, then npm start. Set SITE_URL to the actual origin before building a public release. Unconfigured previews discourage search indexing.
4. Use /login with an authorized account. Content editors manage projects, insights, datasets, contributors, focus areas and linked media. Super admins also handle inquiries, website settings and access changes. Changes to permissions revoke existing sessions. Media entries use HTTPS references. Appearance uploads are processed and stored in PostgreSQL. Messages stay in the database without email delivery.

## Database release checklist

- Use an empty development database for local testing. Run npx prisma migrate deploy. The first migration is unchanged. The second adds the entries table, a handled flag and enum values. The third sets new users to disabled. These migrations contain no data deletion.
- Before changing an existing instance, create a protected pg_dump -Fc backup and rehearse restoring it to a separate database. Check npx prisma migrate status. If tables already exist without matching Prisma history, compare and baseline the existing schema first. Never reset a populated database. Rehearse upgrades against the restored copy before applying to a live instance.
- Legacy tables and enum values remain for compatibility. Only super admins and content editors can sign in. Review access, rotate old bootstrap passwords and revoke old sessions before release. No production data was backed up or altered during development.
- For an empty database, run node --env-file=.env scripts/create-admin.mjs with ADMIN_EMAIL and ADMIN_PASSWORD supplied privately to that process. The script creates a new account only. Do not commit credentials. Remove those variables after use.
- Before public intake configure login and submission rate limits at the host, a retention policy, backups, an inbox owner and a verified public origin.

## Media

Karakoram scenes from NASA EOSDIS GIBS MODIS_Terra_CorrectedReflectance_TrueColor, 15 and 16 October 2024. EPSG 4326 bounds 73,35,76,37. JPEG coordinates describe the displayed extent. The scenes cannot measure glacier change or predict hazards. See https://worldview.earthdata.nasa.gov/ . The decorative mountain photograph comes from the previous site's Unsplash image at https://images.unsplash.com/photo-1464822759023-fed622ff2c3b . It is not identified as a specific study site.

The default homepage banner uses [Passu Glacier view](https://commons.wikimedia.org/wiki/File:Passu_Glacier_view.jpg) by Fbandhani. The original photograph and its responsive cropped, shaded presentation with decorative contours are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Coordinates indicate the approximate glacier location, not the camera position.
