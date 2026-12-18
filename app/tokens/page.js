import { auth0 } from "@/lib/auth0";
import { redirect } from "next/navigation";
// decodeJwt READS a JWT without checking it. Fine for DISPLAY only.
// decodeProtectedHeader reads just the header part (alg, kid).
import { decodeJwt, decodeProtectedHeader } from "jose";

export default async function Tokens() {
    const session = await auth0.getSession();

    if (!session) {
        redirect("/auth/login?returnTo=/tokens");
    }
    // The tokens the SDK saved in the session at login
    const accessToken = session.tokenSet.accessToken;

    // Split the token into readable pieces
    const accessHeader = decodeProtectedHeader(accessToken);
    const accessClaims = decodeJwt(accessToken);

    const idToken = session.tokenSet.idToken;

    const idHeader = decodeProtectedHeader(idToken);
    const idClaims = decodeJwt(idToken);

    return (
        <main>
            <h1>Token viewer</h1>

            <h2>Access token</h2>
            {/* exp is in SECONDS; JavaScript dates use MILLISECONDS, so x 1000 */}
            <p>Expires: {new Date(accessClaims.exp * 1000).toLocaleString()}</p>

            <h3>Header</h3>
            {/* <pre> keeps spacing; stringify(x, null, 2) = pretty print, 2-space indent */}
            <pre>{JSON.stringify(accessHeader, null, 2)}</pre>

            <h3>Payload</h3>
            <pre>{JSON.stringify(accessClaims, null, 2)}</pre>

            <h2>ID token</h2>
            <p>Expires: {new Date(idClaims.exp * 1000).toLocaleString()}</p>

            <h3>Header</h3>
            <pre>{JSON.stringify(idHeader, null, 2)}</pre>

            <h3>Payload</h3>
            <pre>{JSON.stringify(idClaims, null, 2)}</pre>
        </main>
    );
}
