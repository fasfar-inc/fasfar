# fasfar

Prendre une ou des photo directement au lieu de choisir 
Vous utilisez plus les villes 
implémentation de like 

## Email verification setup

New accounts must confirm their email with a 6-digit code that is sent by
email. For that email to actually be delivered you must configure an email
provider via environment variables (in `.env` locally, and in your hosting
provider's env settings in production):

Using Resend (recommended):

```
RESEND_API_KEY=re_xxxxxxxx
EMAIL_FROM="Fasfar <no-reply@yourdomain.com>"
```

Or using SendGrid:

```
SENDGRID_API_KEY=SG.xxxxxxxx
EMAIL_FROM="Fasfar <no-reply@yourdomain.com>"
```

Notes:
- `EMAIL_FROM` must be an address/domain verified with your provider.
- If no provider key is set, in development the code is printed to the server
  console instead of being emailed; in production a missing provider raises an
  error so the misconfiguration is visible.
- After changing `prisma/schema.prisma`, apply the new columns to your
  database with `npx prisma migrate dev` (local) or `npx prisma migrate deploy`
  / `npx prisma db push` (production).
