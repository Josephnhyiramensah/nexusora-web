# nexusoratech.com API

Receives enquiries from the Contact page. Each enquiry is saved in MongoDB first,
then emailed to `CONTACT_TO`; if the visitor gave an email address they receive
an acknowledgement with their reference number (for example `NX-261215-7K3Q`).

## Run locally

```
cd server
npm install
cp .env.example .env      # then fill in the values
npm run mail:test         # checks the SMTP login and sends one test email
npm run dev               # API on http://127.0.0.1:5001
npm run mail:resend       # resend emails for enquiries saved while mail was failing
```

In a second terminal, run the website (`npm run dev` in the project root).
Vite forwards `/api` to port 5001.

## Settings (`server/.env`)

| Setting | Value |
|---|---|
| `MONGODB_URI` | Connection string to the website database (e.g. `.../nexusora_website`) |
| `SMTP_HOST` / `SMTP_PORT` | `smtp-relay.brevo.com` / `2525` (DigitalOcean blocks 25, 465 and 587) |
| `SMTP_USER` / `SMTP_PASS` | Brevo SMTP login and SMTP key |
| `MAIL_FROM` | `info@nexusoratech.com`, a verified sender on the authenticated domain in Brevo |
| `CONTACT_TO` | Inbox that receives new enquiries |
| `ALLOWED_ORIGINS` | Sites allowed to call the API |

## Protection

- Five enquiries per hour per address; 300 API requests per 15 minutes overall.
- Hidden spam field and a minimum of 3 seconds on the form.
- All form values are escaped before they are placed in an email.
- Requests over 20 KB are refused.
- The enquiry is stored before any email is sent, so a mail fault never loses it;
  the failure is recorded on the enquiry (`mailError`).

## Production

Runs under PM2 as `nexusora-web-api` (`ecosystem.config.cjs`) on 127.0.0.1:5001,
behind nginx, which forwards `/api/` to it.
