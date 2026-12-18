// jose: checks JWT signatures and claims
import { createRemoteJWKSet, jwtVerify } from "jose";

// Auth0 publishes its PUBLIC keys at this address (the JWKS).
// jose downloads them once and caches them.
const JWKS = createRemoteJWKSet(
    new URL(`https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json`)
);

export async function GET(request) {
    // this is what arrives on server when postman or the api test page calls the route
    // GET /api/protected HTTP/1.1
    // Host: localhost:3000
    // Accept: application/json
    // Authorization: Bearer eyJhbGciOiJSUzI1NiIs...      ← the one we want
    // User-Agent: PostmanRuntime/7.39
    const header = request.headers.get("authorization");
    // No header, or it doesn't start with "Bearer " -> 401
    if (!header || !header.startsWith("Bearer ")) {
        return Response.json({ error: "Missing token" }, { status: 401 });
    }
    //  Cuts the header into pieces at the space and keeps the second piece
    const token = header.split(" ")[1];

    try {
        // Runs the whole checklist 6 parts. Throws an error if ANY check fails.
        // 1.Reads the header and checks that alg is in your algorithms list.
        // 2.Finds the public key in the JWKS whose kid matches the token's kid.
        // 3.Checks the signature over header.payload. A tampered token fails here.
        const { payload } = await jwtVerify(token, JWKS, {
            issuer: `https://${process.env.AUTH0_DOMAIN}/`, // 4. iss: from MY tenant (note the ending /)
            audience: process.env.AUTH0_AUDIENCE, // 5.aud: meant for MY API
            algorithms: ["RS256"] // 1. only accept RS256
        });
        // 6. exp is checked automatically; an expired token throws

        return Response.json({ message: "Token is good", sub: payload.sub, scope: payload.scope });
    } catch (error) {
        // Bad signature, wrong iss/aud, expired, garbage...
        return Response.json({ error: "Invalid token" }, { status: 401 });
    }
}
