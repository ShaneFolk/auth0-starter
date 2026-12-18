// One shared Auth0 client for the whole app.
// It reads AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET,
// AUTH0_SECRET and APP_BASE_URL from .env.local by itself.
import { Auth0Client } from "@auth0/nextjs-auth0/server";

export const auth0 = new Auth0Client({
  // Extra values added to the /authorize request at login
  authorizationParameters: {
    // "I want an access token for THIS API"
    audience: process.env.AUTH0_AUDIENCE,
        // openid = ID token, profile + email = user info,
        // offline_access = refresh token
    scope: "openid profile email offline_access",
  },
});