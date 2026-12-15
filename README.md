# CineVerse AI — Project Scaffold

CineVerse AI is the proposed name for an independent cinema discovery project. The current repository snapshot is an **incomplete frontend scaffold**, not a production-ready streaming platform.

## Verified repository status

The current Git tree contains project configuration and an HTML shell, but does not contain the referenced `src/main.tsx`, frontend components, backend server, Supabase migrations, or automated test suites.

The earlier README described backend routes, authentication, database security, streaming features, demo accounts, and passing tests that are not present in the current tree. Those claims have been removed because they cannot be verified from the repository contents.

## Technology configuration

- React and Vite configuration
- TypeScript configuration
- HLS.js dependency declared for a possible future player
- Supabase client dependency declared for possible future integration

A dependency being installed does not mean its feature has been implemented.

## Local commands

```bash
npm ci
npm run dev
npm run build
npm run lint
npm run preview
```

The build is expected to remain blocked until the missing application source is restored. No backend or test command is currently provided.

## Media rights and safety

Only use films, trailers, artwork, subtitles, metadata, and streams when their licenses and redistribution permissions are documented. Do not embed scraped, pirated, or unauthorized stream URLs. Keep attribution and license records for every third-party asset.

## Security

- Never commit API keys, JWT secrets, database passwords, or service-role credentials.
- Values prefixed with `VITE_` are bundled into public browser assets; use them only for public configuration.
- A frontend-only Vite app cannot securely hold private provider credentials.
- Implement and deploy a separately secured backend before adding privileged APIs, accounts, admin tools, or protected playback.
- Configure authentication, authorization, rate limits, and database row-level security before handling real user data.

## Deployment status

This repository is not ready to be advertised as a streaming service or deployed as a production application. Restore the missing source, verify content rights, implement the backend if needed, and add real tests before release.
