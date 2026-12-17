import { auth } from "@/app/_lib/auth/server";

export default auth.middleware({loginUrl: "/auth/sign-in"});

export const config = {
    matcher: ["/watchlist"]
}