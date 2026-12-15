// jose: checks JWT signatures and claims
import { createRemoteJWKSet, jwtVerify } from "jose";

// Auth0 publishes its PUBLIC keys at this address (the JWKS).
// jose downloads them once and caches them.
const JWKS = createRemoteJWKSet(
    new URL(`https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json`)
);

export async function GET(request) {
    //   - no header, or it doesn't start with "Bearer " -> 401
    const header = request.headers.get("authorization");

    if (!header || !header.startsWith("Bearer ")) {
        return Response.json({ error: "Missing token" }, { status: 401 });
    }

    const token = header.split(" ")[1];

    try {
        // Runs the whole checklist. Throws an error if ANY check fails.
        const { payload } = await jwtVerify(token, JWKS, {
            issuer: `https://${process.env.AUTH0_DOMAIN}/`, // iss: from MY tenant (note the ending /)
            audience: process.env.AUTH0_AUDIENCE, // aud: meant for MY API
            algorithms: ["RS256"] // only accept RS256
        });
        // exp is checked automatically; an expired token throws

        return Response.json({ message: "Token is good", sub: payload.sub, scope: payload.scope });
    } catch (error) {
        // Bad signature, wrong iss/aud, expired, garbage...
        return Response.json({ error: "Invalid token" }, { status: 401 });
    }
}
