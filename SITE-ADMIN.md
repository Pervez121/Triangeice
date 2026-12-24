# TriangeIce Tech website handbook

## Start here

Sign in at [the dashboard](https://triangeice.netlify.app/dashboard) with a site account. Your Netlify login is separate. On a local server use /dashboard on that server.

For a first edit, open **Pages → Home**, change the introduction and choose **Save changes**. Wait for “Changes saved.” Open the homepage in a new tab and verify the text on a phone and a desktop. Public settings take effect immediately in the connected database. There is no extra Publish button for settings.

Edit one panel at a time. Save before changing tabs. Refresh a stale tab before editing. Two people editing the same panel can overwrite each other’s work. Copy your current values and keep the original images before making a large change.

## Where to change things

| Goal | Dashboard location | What changes |
| --- | --- | --- |
| Change the horizontal logo | Appearance → Branding → Logo | Header and dashboard |
| Change the logo on navy | Appearance → Branding → Light logo | Footer and sign-in |
| Change the browser icon | Appearance → Branding → Favicon | Tab icon and Apple touch icon |
| Replace the hero background | Appearance → Branding → Hero image | Homepage photo |
| Adjust logo width | Appearance → Branding | Public header width in pixels, limited by screen size |
| Set fonts and sizing | Appearance → Typography | Heading and body families, text size in px, heading scale in percent |
| Set colors and corners | Appearance → Theme | Ink, links, accents, highlights, pale panels and corner radius in px |
| Change the social link | Website settings → General → LinkedIn | Full HTTPS LinkedIn company URL. Clear it to hide the link. |
| Change the site identity | Website settings → General | Site name, tagline, homepage search title and description |
| Rename navigation items | Website settings → Navigation | Link text. Existing URLs remain stable. |
| Rewrite the homepage | Pages → Home | Kicker, headline, highlighted line, description and both buttons |
| Hide or show homepage blocks | Pages → Home sections | Section visibility, titles, tools list and closing invitation. Hiding keeps the underlying content. |
| Edit About | Pages → About | Page title, introduction, shared About text and method |
| Change any other page introduction | Pages → the page name | Page title, introduction and associated search metadata |
| Change form wording | Pages → Contact or Collaborate | Message prompt and submit button |
| Update the map introduction | Pages → Data & Insights | Heading and introduction on both map views |
| Review messages | Inquiries | Contact and collaboration messages. Mark handled or reopen. No email goes out. |
| Change existing account access | Permissions | Super admin, content editor or disabled. Changes invalidate the affected account’s sessions. |

## Images and appearance

Use PNG, JPEG or WebP. Keep the total below 800 KB per save and each source at or below 16 megapixels. Save one image at a time if necessary. Export vector artwork as a transparent PNG before uploading. Use a wide logo around 810 × 138, a high-contrast square favicon around 512 × 512 and a landscape hero around 1600 × 900. The server checks the image format and resizes the artwork.

A selected file is a preview until saved. To go back to the bundled artwork, tick the individual restore checkbox and save. **Restore defaults** resets every field in the current panel after confirmation. It does not recover the previous custom version. If a favicon stays cached, reopen the site in a private window.

The theme and typography previews show sample content. Choose dark ink and link colors, bright accents and a light section background. The server rejects low contrast combinations. Test the photo overlay, logos and buttons visually as well. Public typography uses fonts available on the visitor’s device. The dashboard retains its own readable styling.

## Publish an entry

1. Choose Projects, Technical insights, Datasets, Contributors, Focus areas or Media assets.
2. Choose **New entry +**. Enter a unique URL slug with lowercase letters, numbers and single hyphens. Example slug — hunza-data-notes. Slugs stay fixed after creation.
3. Fill in the title, summary and relevant fields. Use HTTPS for external URLs. Include source links, dates, limits and attribution. A media entry describes an external asset. Branding uploads are separate.
4. Leave **Published on site** unchecked to save a draft. Check it and save to publish. For a project, the development status is independent of visibility. A visible proposal should still say Proposed.
5. Use **View** to check the published detail. Uncheck the publishing box to withdraw an entry while retaining the record. The first three non-archived published projects appear on Home.

Content editors manage the six entry types. Only super admins can edit Pages, Appearance, Website settings, Inquiries and Permissions.

## Maintenance and recovery

The dashboard uses fixed page templates. Section order, new routes, interactive map code and coordinates, form validation, account provisioning and new field types require code. No raw HTML, scripts, CSS or arbitrary font uploads are accepted by the settings editor.

- src/lib/customize.ts defines panel fields, choices and theme variables.
- src/app/dashboard/Customizer.tsx renders the editor. src/app/dashboard/customize.ts verifies permissions and validates and saves settings.
- src/lib/preferences.ts reads saved settings with defaults. src/lib/catalog.ts defines entry fields and initial content.
- src/app/(public) holds the page templates. src/components contains the navigation, hero, forms, map and footer. src/app/globals.css controls responsive styling.
- src/app/brand/[slot]/route.ts serves processed images at versioned URLs. PostgreSQL entries with section SETTINGS hold site preferences and private asset records. Back up the database along with the code. Changing Git commits alone does not undo saved database content.
- See README.md for local setup, migrations and account creation. Keep DATABASE_URL private and set SITE_URL to the full public HTTPS origin. Do not connect test sessions to the live database.
- If the site fails to save, confirm the role, connection and image limits first. Check the current page before retrying. Never send database credentials or an exported password file in a support request.


The built-in Passu Glacier banner displays its own location and license. Uploading a custom hero hides that caption and the decorative contours. Restore the original Hero image under Appearance to bring them back.
