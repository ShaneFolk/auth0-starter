// Server-side Auth0 client
import { auth0 } from "@/lib/auth0";
// Next.js helper that sends the browser to another address
import { redirect } from "next/navigation";

export default async function Dashboard() {
    const session = await auth0.getSession();

    // No session? Send them to log in.
    // returnTo tells the SDK where to go AFTER login succeeds.
    if (!session) {
        redirect("/auth/login?returnTo=/dashboard");
    }

    return (
        <main>
            <h1>Dashboard</h1>
            <p> Welcome {session.user.name}</p>
        </main>
    );
}
