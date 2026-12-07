# Environments

| | Database | Apps |
|---|---|---|
| Local | `pnpm db:start` (Docker) | `pnpm --filter sunland dev`, `pnpm --filter admin dev` |
| Staging | Supabase project `edumarketing-staging` | Cloudflare Pages (site + admin) |
| Production | Supabase project `edumarketing-prod` | Cloudflare Pages (site + admin) |

Staging mirrors production. Merge to `main` deploys staging (`deploy-staging.yml`). Production changes only through `promote-production.yml` (see `promotion.md`).

## GitHub secrets
| Name | Used for |
|---|---|
| `SUPABASE_ACCESS_TOKEN` | Supabase CLI login |
| `STAGING_PROJECT_REF` / `STAGING_DB_PASSWORD` | Link and push to staging |
| `PROD_PROJECT_REF` / `PROD_DB_PASSWORD` | Link and push to production |

## GitHub variables
`STAGING_WEB_URL`, `STAGING_ADMIN_URL`, `PROD_WEB_URL`, `PROD_ADMIN_URL`: the smoke step requests these.

## GitHub environments
| Name | Setting |
|---|---|
| `staging` | none |
| `production-plan` | none (the dry-run only reads) |
| `production` | **Required reviewers: the owner.** This is the approval gate. |

## Supabase function secrets (set per project)
`RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`, `CONTACT_IP_SALT`, `ALLOWED_ORIGINS`, `CF_DEPLOY_HOOK_URL`, `APP_URL`.

## Supabase auth settings (set per project)
Custom SMTP, `otp_expiry = 86400`, redirect URLs for the admin, sign-ups disabled.

## Cloudflare Pages variables (set per project)
| Project | Variables |
|---|---|
| Admin | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_FUNCTIONS_URL`, `VITE_WEB_URL`, `VITE_APP_URL` |
| Site | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL` |

The service-role key lives only in Supabase function environment and GitHub secrets. Never in a `VITE_` variable. CI fails if `service_role` appears under `apps/`.
