import Link from "next/link";
import { auth } from "../_lib/auth/server";
import SignOut from "./SignOut";

export default async function AuthStatus() {
    const { data: session } = await auth.getSession();

    return (
        session ? (
            <>
                <p className="text-sm font-medium text-muted">{session.user?.email}</p>
                <SignOut />
            </>
        ) : (
            <Link
                href="/auth/sign-in"
                title="sign in"
                className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-muted hover:text-foreground"
            >
                Sign in
            </Link>
        )
    );
}