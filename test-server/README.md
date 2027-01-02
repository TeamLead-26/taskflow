# Test server

A tiny server that follows `docs/api-contract-draft.md`. **It is not a real Backend**: data lives in memory and is lost
when the server stops. It uses only Node.js built-ins (no dependencies). Passwords are hashed (scrypt), never stored as text.

## Run

```bash
npm run test-server
```

Listens on port 3000 (change with `PORT`). Default session type is `token`. For `cookie` mode:

```powershell
# PowerShell
$env:AUTH_MODE="cookie"; npm run test-server
```
```cmd
:: CMD
set AUTH_MODE=cookie&& npm run test-server
```

## Connect the frontend

Put this in `.env.local`, then **restart** `npm run dev` (the proxy and env variables are read at startup):

```
VITE_USE_MOCK=false
VITE_AUTH_MODE=token
DEV_PROXY_TARGET=http://localhost:3000
```

Use `VITE_AUTH_MODE=cookie` when the server runs in cookie mode. To go back to simulated data, set `VITE_USE_MOCK=true`.

## How to tell it is the test server

- The terminal prints a "TEST SERVER (not a real Backend)" banner and one line per request.
- Every response has the header `X-Test-Server: true` (browser DevTools, Network tab).

## Accounts

| Email | Password | Result |
|---|---|---|
| lead@taskflow.test | Lead#12345 | signs in as Team Lead |
| member@taskflow.test | Member#12345 | signs in as Team Member |
| pending@taskflow.test | Pending#12345 | 403 ACCOUNT_PENDING |
| rejected@taskflow.test | Rejected#12345 | 403 ACCOUNT_REJECTED |

A new request-access account is stored as Pending, so signing in with it returns `ACCOUNT_PENDING`.

## What it does not do

No tasks, no approval screen for Team Leads, no CSRF protection, no HTTPS, no rate limiting.
It only exists so the frontend can be developed and checked against the agreed contract.
