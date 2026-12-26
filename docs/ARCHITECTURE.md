# Frontend architecture

## Layers (request path)

```
Page (src/pages)            composes UI, owns form state, shows errors
  -> hook (src/hooks)       useAuthState / useAuthActions
  -> context (src/context)  AuthProvider: session state and actions
  -> service (src/services) AuthService interface: mock or real API
  -> http client (src/lib)  Axios instances with interceptors: token header, 401 handling, typed errors
  -> Backend API
```

Session state always goes through the context. A one-off request that changes no global state (for example request-access) may call a service from the page. A page never calls Axios directly. A service never touches React. The http client knows nothing about pages.

## Folders

| Folder | Holds | Rule |
|---|---|---|
| `components/ui` | Button, TextField, PasswordField | No business logic, no API calls |
| `components/feedback` | Alert, FullPageSpinner | Same |
| `components/layout` | AuthLayout, SignedInLayout | Page frames |
| `pages` | One file per screen, default export | Lazy-loaded in `routes/AppRoutes.tsx` |
| `routes` | paths, ProtectedRoute, GuestRoute, AppRoutes | All URLs come from `paths.ts` |
| `context` + `hooks` | Provider, contexts, hooks | Provider file exports only the component |
| `services` | `AuthService` interface, API and mock implementations | One interface, two implementations |
| `lib` | env, Axios client, token storage, error helpers | No React |
| `schemas` | Zod schemas | Validation rules live here, not in components |
| `types` | Shared TypeScript types | |

## Before adding code, check

- Does a component, hook or service already do this?
- Does the state belong in this component, or is it derived from existing state (then do not store it)?
- Is a value passed through more than two components (prop drilling)? Use context or composition.
- Does a new context value change often? Split state from actions, memoize the value.
- Is an effect really needed? Data that can be computed during render should not be set in an effect.
- Every request has: loading, error and empty handling, and respects `AbortSignal` when the component can unmount.
- Does the new screen work at 320px wide and with the keyboard only?
- No secrets in `VITE_*` variables: they are public in the browser bundle.

## Security habits
- Pin dependency versions you have checked, commit `package-lock.json`, and install with `npm ci` in CI and on new machines.
- Install a new release only after it has been public for a while. 
- After installing, `npm ls plain-crypto-js` must print nothing.
- Never put secrets in `VITE_*` variables: everything with that prefix ends up in the public bundle.
- Never render user text with `dangerouslySetInnerHTML`.
