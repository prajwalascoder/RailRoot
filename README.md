# Railroot pre-launch website

The Railroot landing page uses Next.js App Router, strict TypeScript, Tailwind CSS, Framer Motion, next-themes and Lucide. The product dashboard uses Recharts and deterministic sample data. The waitlist uses React Hook Form, Zod and PostgreSQL.

## Run locally

Use Node.js 22 or 24 and npm.

```bash
npm ci
test -f .env.local || cp .env.example .env.local
npm run dev
```

Open [the local website](http://localhost:3000). The landing page and previews work with a blank environment file. Waitlist submissions return HTTP 503 until PostgreSQL and a rate-limit secret are configured. Set `SITE_URL=http://localhost:3000` to preview canonical metadata and a populated sitemap locally.

## Configure the waitlist

1. Create a PostgreSQL 14+ database for Railroot.
2. Apply the checked-in schema with the database owner or migration role.

   ```bash
   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f database/001_waitlist.sql
   ```

3. Set `DATABASE_URL` and `WAITLIST_RATE_LIMIT_SECRET` in `.env.local` or the hosting environment. Generate the secret with `openssl rand -hex 32`. With managed PostgreSQL, use the provider’s pooled TLS connection string and enable certificate verification using the provider’s documented options. Use a dedicated runtime account with `INSERT` and `SELECT` on `waitlist_registrations`, and `SELECT`, `INSERT`, `UPDATE` and `DELETE` on `waitlist_rate_limits`. Allow schema usage as needed.
4. Restart the app. A successful submission writes one row with the normalized email, optional fields and consent version and timestamp. The API returns 409 for repeat registrations and 429 with a `Retry-After` header after five valid requests per 15-minute window.

The API bounds JSON input, validates it server-side, checks browser origin and includes a hidden honeypot. Rate limits use an atomic PostgreSQL counter and a keyed hash of Vercel’s trusted IP header. Local and other Node hosts share a single fallback bucket. Expired buckets are removed during subsequent registration attempts.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Server-only PostgreSQL connection string. Required for waitlist writes. |
| `WAITLIST_RATE_LIMIT_SECRET` | Server-only secret of at least 32 characters. Required for waitlist writes. |
| `BREVO_API_KEY` | Server-only Brevo API key with permission to send transactional emails. Required for signup alerts. |
| `WAITLIST_NOTIFICATION_EMAIL` | Private address that receives each new signup alert. |
| `WAITLIST_NOTIFICATION_FROM` | Optional verified sender in Brevo. Defaults to the alert recipient address. |
| `SITE_URL` | HTTPS origin of the official site. Set before building canonical URLs, social metadata and the sitemap. |
| `GITHUB_URL`, `CONTRIBUTING_URL`, `LINKEDIN_URL`, `INSTAGRAM_URL` | Optional verified HTTPS destinations. Empty values hide the associated links. |
| `CONTACT_EMAIL` | Optional public contact address. Configure a monitored mailbox before collecting live registrations. |

## Enable waitlist email alerts

1. Create a Brevo Free account. The Free plan includes up to 300 email sends per day. [Brevo Free plan limits](https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan)
2. Verify the notification address as a Brevo sender, or set `WAITLIST_NOTIFICATION_FROM` to an existing verified sender. Brevo can rewrite a Gmail sender to a Brevo address. [Verify a sender](https://help.brevo.com/hc/en-us/articles/208836149-Create-a-new-sender-From-name-and-From-email) · [Free sender domains](https://help.brevo.com/hc/en-us/articles/14925263522578-Comply-with-Gmail-Yahoo-and-Microsoft-s-requirements-for-email-senders)
3. Create a Brevo API key with transactional email access and set `BREVO_API_KEY` in `.env.local` or your Vercel environment. Set `WAITLIST_NOTIFICATION_EMAIL` in each environment where alerts should be sent. [Create an API key](https://help.brevo.com/hc/en-us/articles/209467485-Create-and-manage-your-API-keys)
4. Restart locally or redeploy, then submit a test registration with a fresh email address. Confirm the database row and the alert in the destination inbox or Brevo’s transactional activity log.

The API attempts one alert after each new registration is saved. If Brevo rejects the request or times out, the signup stays in PostgreSQL and the app logs the email error. Existing registrations stay available in PostgreSQL. Alerts go to the configured owner inbox. Early-access updates to subscribers are handled separately.

## Checks and production build

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

For Playwright, install Chromium with `npx playwright install chromium`. Build with `SITE_URL=http://127.0.0.1:3100 npm run build`, then run `npm run test:e2e`. The tests start the production server, check both themes from 320 px to 1920 px, save screenshots and run axe at mobile and desktop widths.

To exercise real signup, apply the schema to a disposable PostgreSQL database and run `TEST_DATABASE_URL=... npm run test:e2e`. The production server for the storage tests runs on port 3101. The tests verify persisted fields, duplicate submissions, bot filtering and throttling. The storage test is skipped if the test database is absent.

## Deploy to Vercel

1. Import the source as a Vercel project with the Next.js preset and Node.js 22 or 24. Keep the default install and build commands. The waitlist needs the Node.js runtime.
2. Connect a PostgreSQL provider and apply the migration. Use separate databases and secrets for preview and production. See [Postgres on Vercel](https://vercel.com/docs/postgres).
3. Add the database settings and optional Brevo alert settings to the relevant environments. Add `SITE_URL` and any verified public URLs and contact details before the production build.
4. In **Settings → Domains**, add the owned domain and follow the environment-specific DNS values Vercel displays. Redeploy with the approved HTTPS origin configured. See [Vercel custom domains](https://vercel.com/docs/domains/set-up-custom-domain).
5. Verify the preview environment first. Submit a test signup, confirm the row in PostgreSQL, submit it again to check the duplicate response, and verify `/robots.txt`, `/sitemap.xml` and `/opengraph-image`.
6. If you choose to add analytics, enable Web Analytics in the Vercel dashboard, install `@vercel/analytics` and mount its Next.js component in `app/layout.tsx`. Keep waitlist data out of analytics events and update the privacy notice for the deployed configuration. See [Vercel Web Analytics](https://vercel.com/docs/analytics/quickstart).

Review the Privacy Policy and Terms against Railroot’s operator details, retention practices, providers and contact process before collecting public registrations.

## Content and structure

- `app/` holds the landing page, legal pages, SEO routes, social image and waitlist API.
- `components/` holds the responsive layout, sections, charts, diagrams and form.
- `config/` holds the roadmap, module catalogue, site links and deterministic demo data.
- `lib/` holds shared validation and server-side waitlist queries.
- `public/branding/` uses theme treatments derived from the supplied Railroot wordmark.
- `database/` and `tests/` contain the PostgreSQL migration and Playwright coverage.

The landing page labels the dashboard, module examples and incident investigation as previews. SDK snippets are proposed interfaces. Roadmap milestones express planned work without dates or progress claims. Lighthouse scores of 95+ are targets.
