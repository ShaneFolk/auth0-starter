# Auth0 Starter (Next.js)

A small, unstyled Next.js starter with login, logout, a protected page and a
protected API already working through Auth0. Use it as a template so any new
site starts with authentication done.

Built with Next.js 16 (App Router, JavaScript), the official Auth0 Next.js SDK
(`@auth0/nextjs-auth0` v4) and `jose` for checking access tokens.

## What's included

| Page or route | Who can use it | What it does |
| --- | --- | --- |
| `/` | Anyone | Log in link when logged out; name, email, picture and links when logged in |
| `/dashboard` | Logged-in users | Protected page. Logged-out visitors are sent to log in, then returned here |
| `/tokens` | Logged-in users | Shows the decoded access token and ID token (learning tool, remove before going live) |
| `/api/protected` | Callers with a valid access token | Checks the token's signature, issuer, audience and expiry, then returns JSON |
| `/api-test` | Anyone | Buttons that call `/api/protected` with a real, a changed and no token, and show the result |
| `/auth/*` | Added by the SDK | `login`, `logout`, `callback`, `profile`, `access-token` |

## What you need

- Node.js 20 or newer
- A free Auth0 account: https://auth0.com
- Git
- Postman (optional, for testing the API)

## 1. Set up Auth0

### Create the application
1. Auth0 dashboard → **Applications → Applications → + Create Application**
2. Name it, choose **Regular Web Applications**, click **Create**
3. On the **URLs** tab, set:
   - **Allowed Callback URLs:** `http://localhost:3000/auth/callback`
   - **Allowed Logout URLs:** `http://localhost:3000`
   - **Allowed Web Origins:** `http://localhost:3000`
4. Save. Keep the **Domain**, **Client ID** and **Client Secret** handy.

### Create the API
1. **Applications → APIs → + Create API**
2. **Name:** anything (e.g. `My App API`)
3. **Identifier:** a name in URL form, e.g. `https://my-app-api`
   (it is never called and **cannot be changed later**)
4. **Signing algorithm:** RS256 → **Create**
5. On the API's **Application Access** tab, set your application's
   **User Access** to **Authorized**
6. On the API's **Settings** tab, turn on **Allow Offline Access** → Save

## 2. Set up the project

```bash
npm install
```

Copy `.env.example` to a new file named `.env.local` and fill it in:

| Variable | Where it comes from |
| --- | --- |
| `AUTH0_DOMAIN` | Application → Settings → Domain (no `https://`) |
| `AUTH0_CLIENT_ID` | Application → Settings → Client ID |
| `AUTH0_CLIENT_SECRET` | Application → Settings → Client Secret |
| `AUTH0_SECRET` | Generate it with the command below |
| `APP_BASE_URL` | `http://localhost:3000` |
| `AUTH0_AUDIENCE` | Your API's Identifier, exactly as typed in Auth0 |

Generate `AUTH0_SECRET` (works on Windows, Mac and Linux):

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

`.env.local` is ignored by Git. **Never commit it.**

## 3. Run it

```bash
npm run dev
```

Open http://localhost:3000 and click **Log in**.

## 4. Test it

- **Login:** log in, then check that your name and email show on the home page
- **Protected page:** log out, type `localhost:3000/dashboard`, and confirm you are
  sent to log in and then returned to the dashboard
- **Protected API (browser):** open `localhost:3000/api-test` and click each button
- **Protected API (Postman):**
  1. While logged in, open `localhost:3000/auth/access-token` and copy the `token` value
  2. Postman: `GET http://localhost:3000/api/protected`, Authorization → Bearer Token
  3. Expected: real token → **200**, last few characters changed → **401 Invalid token**,
     no token → **401 Missing token**

## Screenshots

Token viewer (`/tokens`): the decoded access token and ID token for the logged-in user

![Token viewer page](docs/screenshots/token-viewer.png)

Protected API tested in Postman (token values blurred)

| Real token → 200 | Changed token → 401 | No token → 401 |
|---|---|---|
| ![200 response](docs/screenshots/api-200.png) | ![401 invalid token](docs/screenshots/api-401-invalid.png) | ![401 missing token](docs/screenshots/api-401-missing.png) |

## Using this for a new site

1. Click **Use this template** on GitHub to create the new repo
2. Create a **new** Auth0 application and API for that site (don't share one
   between projects)
3. Generate a **new** `AUTH0_SECRET`
4. Delete `app/tokens` (and `app/api-test` if you don't need it) before the site goes live
5. Delete the `docs/screenshots` folder and the Screenshots section of this README
6. Add your own theme and layout. The pages are unstyled on purpose.

## Going live (Vercel)

1. In Auth0, **add** the live URLs next to the localhost ones (don't replace them):
   - Callback: `https://your-site.vercel.app/auth/callback`
   - Logout and Web Origins: `https://your-site.vercel.app`
2. In Vercel → Project → Settings → Environment Variables, add all six
   variables, with `APP_BASE_URL` set to the live address

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `Service not found` after login | `AUTH0_AUDIENCE` doesn't match an API Identifier exactly (check for typos or a trailing `/`) |
| `Client ... is not authorized` | API → Application Access → set your app's User Access to Authorized |
| `The state parameter is invalid` | You refreshed an old callback page. Start again at `/auth/login` |
| `/auth/login` gives a 404 | `proxy.js` is missing or misnamed, or the dev server wasn't restarted |
| `JWEDecryptionFailed` | `AUTH0_SECRET` changed. Visit `/auth/logout` or clear localhost cookies |
| API returns 401 for a real token | Log out and back in for a fresh token; check the audience and issuer |
| Changes to `.env.local` ignored | Restart `npm run dev` |

## Project structure

```
app/
  page.js                  Home: logged-in and logged-out views
  dashboard/page.js        Protected page
  tokens/page.js           Token viewer (learning tool)
  api-test/page.js         Buttons that test the protected API
  api/protected/route.js   Protected API route
lib/
  auth0.js                 The shared Auth0 client
docs/screenshots/          Images for this README (delete in new projects)
proxy.js                   Runs the SDK on every request; adds the /auth/* routes
.env.example               The variables you need, with placeholders
```