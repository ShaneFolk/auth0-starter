"use client"; // buttons + useState = client component
import { useState } from "react";

export default function ApiTest() {
    // What to show under the buttons
    const [result, setResult] = useState("");

    async function callWithToken() {
        // 1. Ask OUR app for the access token. The browser sends the
        //    login cookie automatically, so the SDK knows who we are.
        const tokenRes = await fetch("/auth/access-token");
        if (!tokenRes.ok) {
            setResult("Not logged in, so no token to send.");
            return;
        }
        const { token } = await tokenRes.json();

        // 2. Call the API with the token in the header, like Postman did
        const apiRes = await fetch("/api/protected", {
            headers: { Authorization: `Bearer ${token}` }
        });
        const data = await apiRes.json();

        // 3. Show the status code and the JSON reply
        setResult(apiRes.status + "\n" + JSON.stringify(data, null, 2));
    }
    async function callWithNoToken() {
        // No token on purpose: no Authorization header at all
        const apiRes = await fetch("/api/protected");
        const data = await apiRes.json();
        setResult(apiRes.status + "\n" + JSON.stringify(data, null, 2));
    }

    async function callWithChangeToken() {
        // 1. Ask for the access token
        const tokenRes = await fetch("/auth/access-token");
        if (!tokenRes.ok) {
            setResult("Not logged in, so no token to send.");
            return;
        }
        const { token } = await tokenRes.json();
        // 2. Make a broken copy: everything except the last 5 characters, plus "xxxxx"
        const badToken = token.slice(0, -5) + "xxxxx";
        // 3. Call the API with the token in the header, like Postman did
        const apiRes = await fetch("/api/protected", {
            headers: { Authorization: `Bearer ${badToken}` }
        });
        const data = await apiRes.json();

        // 4. Show the status code and the JSON reply
        setResult(apiRes.status + "\n" + JSON.stringify(data, null, 2));
    }

    return (
        <main>
            <h1>API test</h1>
            <p>
                <button onClick={callWithToken}>Call with my token</button>
            </p>
            <p>
                <button onClick={callWithNoToken}>Call without a token</button>
            </p>
            <p>
                <button onClick={callWithChangeToken}>Call with changed token</button>
            </p>
            <pre>{result}</pre>
        </main>
    );
}
