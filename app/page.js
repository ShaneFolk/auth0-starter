// server side auth0 client
import { auth0 } from "@/lib/auth0";
import Link from "next/link";
// asynce because we have to wait for the session lookup
export default async function Home() {
    // reads and decrypts the session cookie. returns null if not logged in.
    const session = await auth0.getSession();

    //user logged out show login link
    if (!session) {
        return (
            <main>
                <h1>Auth0 Starter</h1>
                <p> ah ah ah you are not logged in</p>
                {/* use <a> not <link> request goes through proxy.js to auth0 so it needs a full page load */}
                <a href="/auth/login">Log in</a>
            </main>
        );
    }
    return (
        <main>
            <h1>Auth0 Starter</h1>
            <div>
                <h2>User info</h2>
                <p>Name: {session.user.nickname}</p>
                <p>Email: {session.user.email}</p>
                <img src={session.user.picture} alt="user picture" />
            </div>
            <nav>
                <p>
                    <a href="/auth/logout">Log out</a>
                </p>
                <p>
                    <Link href="/dashboard">Dashboard</Link>
                </p>
                <p>
                    <Link href="/tokens">Tokens</Link>
                </p>
                <p>
                    <Link href="/api-test">Api test page</Link>
                </p>
            </nav>
        </main>
    );
}
