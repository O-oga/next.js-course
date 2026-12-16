"use client";

import { useRouter } from "next/navigation";
import { authClient } from "../_lib/auth/client";

export default function SignOut() {
    const router = useRouter();

    const handleSignOut = async () => {
        await authClient.signOut();
        router.refresh();
    };

    return (
        <button onClick={handleSignOut} className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-muted hover:text-foreground">Sign out</button>
    );
}