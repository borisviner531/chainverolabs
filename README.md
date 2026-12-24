# Chainvero Labs website

React + Vite front end with a small Node.js (Express) server that emails job applications to the company.

## Run it

```bash
npm install
cp .env.example .env     # then fill in COMPANY_EMAIL and the SMTP_* values
npm run server           # terminal 1: API on http://localhost:5000
npm run dev              # terminal 2: site on http://localhost:5173 (proxies /api to the server)
```

Production: `npm start` builds the site and serves it together with the API on one port.

## How applications are emailed

`POST /api/apply` (multipart form) validates the fields and resume (PDF/DOC/DOCX, 5 MB max,
file-signature checked), then sends an email to `COMPANY_EMAIL` with the applicant's details and
the resume attached. The applicant gets an automatic confirmation (turn off with
`SEND_CONFIRMATION=false`). Replying to the email replies to the applicant.

Spam protection: hidden honeypot field and a limit of 5 applications per IP every 15 minutes.

## Connect your real company mailbox

1. `cp .env.example .env`
2. Set `COMPANY_EMAIL` (where applications arrive) and the `SMTP_*` login for the mailbox that sends them.
   Gmail/Outlook need an *app password*, not your normal password (see comments in `.env.example`).
3. `npm run test:mail` sends a test email, so you know it works before anyone applies.
4. `npm run server` and `npm run dev`, then apply to a role from the Careers page.

## Photos

Drop images into `public/images/` (see the README.txt files there): `team-photo.jpg`, `life-1.jpg` ... `life-8.jpg`,
and one portrait per person in `public/images/team/`. Missing images fall back to a styled placeholder.

## Contact form and company location

- Every "Contact us" button opens a pop-up with a contact form and the company location.
- Messages are sent by `POST /api/contact` to `COMPANY_EMAIL` (same SMTP settings as job applications).
- Replace the placeholder address, phone, email and hours in `COMPANY` at the bottom of `src/data.js`.
- The Technology page is now the Services page (`#services`). Old `#technology` links still work.

## Logo, About page and map

- The logo mark is in `public/logo.svg` and `public/favicon.svg`. The header and footer draw the same mark from the `Logo` component in `src/App.jsx`.
- Clients and Achievements are now sections of the About page (`#about/clients`, `#about/achievements`). Old `#clients` and `#achievements` links still work.
- The contact pop-up shows a Google Map for the address in `COMPANY` (`src/data.js`). Change the address there and the map follows.

## Project pages

Each service has its own page at `/project/<slug>`, for example `/project/blockchain-engineering`
(`smart-contracts-and-security`, `blockchain-infrastructure`, `ai-agents-and-automation`,
`llm-and-data-solutions`, `ai-and-blockchain-together`). The image comes from `public/images/services/0N.jpg`
and the text from `SERVICE_LIST` in `src/data.js`. In production the Node server returns the app for these
paths, so links can be opened or shared directly: `https://chainverolabs.com/project/blockchain-engineering`.
