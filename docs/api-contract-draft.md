# API contract draft (authentication)

**Status: draft.** Everything below is an assumption made by the Frontend. Confirm it with the Backend developer
before the real API is connected. Mock data is simulated and is never real server data.

## Decisions to confirm with the Backend developer

1. **Session type** (`VITE_AUTH_MODE`):
   - `token`: Bearer token in the `Authorization` header. The app keeps it in `sessionStorage`, which any script on
     the page can read, so an XSS bug would expose it.
   - `cookie`: httpOnly cookie session. JavaScript cannot read the cookie, which is safer against XSS, but the
     backend must also handle CSRF (SameSite cookies and/or a CSRF token) and CORS with credentials
     (or use the dev proxy). Axios sends `withCredentials` automatically in this mode.
   - The better choice depends on the backend design. Ask, do not guess.
2. **Error format**: `{ "code": "...", "message": "..." }` with the codes in `src/types/api.ts`.
3. **Role values**: `team_lead` / `team_member`.
4. **Prefix**: all endpoints under `/api` (set by `VITE_API_URL`).
5. **Password policy**: the form assumes 8 to 64 characters and no composition rules.


## Endpoints

| Method | Path | Body | Success | Errors |
|---|---|---|---|---|
| POST | `/auth/login` | `{ email, password }` | `200 { user, token? }` | `401 INVALID_CREDENTIALS`, `403 ACCOUNT_PENDING`, `403 ACCOUNT_REJECTED` |
| POST | `/auth/request-access` | `{ fullName, email, password }` | `201` (stored as Pending) | `409 EMAIL_ALREADY_EXISTS`, `400 VALIDATION_ERROR` |
| GET | `/auth/me` | none | `200 user` | `401 UNAUTHORIZED` |
| POST | `/auth/logout` | none | `204` | none |

`user` = `{ id, fullName, email, role }`. The request-access body never contains a role: the server assigns Team Member.
The backend must enforce roles and account status on every protected endpoint. Hiding a button or a route in the
frontend is not authorization.

## Switching from mock to the real API

No code change: set `VITE_USE_MOCK=false` (and `DEV_PROXY_TARGET` for local development), then restart the dev server.

## Mock accounts (development only)

| Email | Password | Behaviour |
|---|---|---|
| lead@taskflow.test | Lead#12345 | Team Lead, active |
| member@taskflow.test | Member#12345 | Team Member, active |
| pending@taskflow.test | Pending#12345 | blocked: waiting for approval |
| rejected@taskflow.test | Rejected#12345 | blocked: request rejected |
